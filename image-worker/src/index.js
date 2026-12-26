const MODEL = "gpt-image-1";
const MONTHLY_BUDGET_CENTS = 8000;
const RESERVATION_CENTS = 500;
const MAX_PROMPT_LENGTH = 1000;
const STYLES = {
  cel: "cinematic anime cel shading, confident clean linework, expressive original character, dramatic rim lighting, rich layered colors",
  retro: "original 1990s anime-inspired hand-painted cel aesthetic, expressive character design, textured highlights, nostalgic color palette",
  manga: "high-contrast original manga illustration, dynamic ink contours, detailed hatching, bold graphic shadows, polished print composition",
  fantasy: "luminous original anime fantasy illustration, intricate costume details, atmospheric magic particles, painterly light and depth",
  chibi: "original chibi anime character with expressive face, polished sculpted shading, crisp outlines, detailed miniature costume"
};

const json = (value, status = 200, headers = {}) =>
  new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers }
  });

export function buildImagePrompt(prompt, style) {
  if (typeof prompt !== "string" || prompt.trim().length < 8 || prompt.length > MAX_PROMPT_LENGTH) {
    throw new Error(`Prompt must be between 8 and ${MAX_PROMPT_LENGTH} characters.`);
  }
  if (!Object.hasOwn(STYLES, style)) throw new Error("Choose a supported illustration style.");
  return [
    "Create one premium, original anime-inspired illustration for a print-on-demand T-shirt or hoodie.",
    `Subject and scene requested by the user: ${prompt.trim()}`,
    `Art direction: ${STYLES[style]}.`,
    "Use a strong readable silhouette, finely finished details, deliberate composition, tasteful dramatic lighting, and a limited coordinated palette suitable for screen printing.",
    "Show the complete subject centered with generous transparent space around it. Transparent background, PNG. No mock-up, garment, border, badge, lettering, typography, watermark, or signature.",
    "The design must be original. Do not reproduce, imitate, or closely resemble any existing anime character, show, franchise, logo, costume, or specific artist."
  ].join("\n");
}

export async function reserveMonthlyBudget(db, date = new Date()) {
  const month = date.toISOString().slice(0, 7);
  const now = date.toISOString();
  await db.prepare(
    "INSERT OR IGNORE INTO image_usage (month, reserved_cents, requests, updated_at) VALUES (?, 0, 0, ?)"
  ).bind(month, now).run();
  const row = await db.prepare(
    "UPDATE image_usage SET reserved_cents = reserved_cents + ?, requests = requests + 1, updated_at = ? WHERE month = ? AND reserved_cents + ? <= ? RETURNING reserved_cents, requests"
  ).bind(RESERVATION_CENTS, now, month, RESERVATION_CENTS, MONTHLY_BUDGET_CENTS).first();
  if (!row) return null;
  return {
    reservedCents: row.reserved_cents,
    remainingBudgetCents: MONTHLY_BUDGET_CENTS - row.reserved_cents,
    requests: row.requests
  };
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const left = new TextEncoder().encode(a);
  const right = new TextEncoder().encode(b);
  if (left.length !== right.length) return false;
  let diff = 0;
  for (let i = 0; i < left.length; i++) diff |= left[i] ^ right[i];
  return diff === 0;
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Admin-Token",
    "Vary": "Origin"
  };
  if (origin && origin === env.ALLOWED_ORIGIN) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function authorized(request, env) {
  return !!env.ADMIN_TOKEN && safeEqual(request.headers.get("x-admin-token"), env.ADMIN_TOKEN);
}

async function generateImage(prompt, size, env) {
  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: MODEL,
      prompt,
      n: 1,
      size,
      quality: "high",
      background: "transparent",
      output_format: "png"
    }),
    signal: AbortSignal.timeout(120000)
  });
  const text = await response.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Image provider returned invalid JSON (HTTP ${response.status}).`);
  }
  if (!response.ok) {
    const message = String(data?.error?.message || "Image generation provider rejected the request.").slice(0, 240);
    throw new Error(message);
  }
  const encoded = data?.data?.[0]?.b64_json;
  if (typeof encoded !== "string" || encoded.length > 28 * 1024 * 1024) {
    throw new Error("Image provider returned no PNG or an image that is too large.");
  }
  return `data:image/png;base64,${encoded}`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = corsHeaders(request, env);

    if (request.method === "OPTIONS") {
      if (request.headers.get("Origin") !== env.ALLOWED_ORIGIN) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.headers.has("Origin") && request.headers.get("Origin") !== env.ALLOWED_ORIGIN) {
      return json({ error: "Origin is not allowed." }, 403, cors);
    }
    if (url.pathname === "/api/ai-status" && request.method === "GET") {
      if (!authorized(request, env)) return json({ error: "Unauthorized." }, 401, cors);
      return json({ imageGeneration: true }, 200, cors);
    }
    if (url.pathname !== "/api/images/generate" || request.method !== "POST") {
      return json({ error: "Not found." }, 404, cors);
    }
    if (!authorized(request, env)) return json({ error: "Unauthorized." }, 401, cors);
    if (!env.OPENAI_API_KEY || !env.DB || !env.ADMIN_TOKEN) {
      return json({ error: "Image worker is not fully configured." }, 503, cors);
    }

    let input;
    try {
      input = await request.json();
    } catch {
      return json({ error: "Request body must be JSON." }, 400, cors);
    }
    let prompt;
    try {
      prompt = buildImagePrompt(input.prompt, input.style);
    } catch (error) {
      return json({ error: error.message }, 400, cors);
    }
    const product = String(input.product || "");
    if (!["T-Shirt", "Sweatshirt", "Mug", "Tote Bag"].includes(product)) {
      return json({ error: "Choose a supported product." }, 400, cors);
    }

    const reservation = await reserveMonthlyBudget(env.DB);
    if (!reservation) {
      return json({ error: "Monthly image generation budget reached. Try again next month." }, 429, cors);
    }

    try {
      const size = product === "Mug" ? "1536x1024" : "1024x1536";
      const imageData = await generateImage(prompt, size, env);
      return json({
        imageData,
        reservedBudgetCents: reservation.reservedCents,
        remainingBudgetCents: reservation.remainingBudgetCents
      }, 200, cors);
    } catch (error) {
      return json({
        error: `Image generation failed; a $5 budget reservation was used. ${String(error.message || error).slice(0, 240)}`
      }, 502, cors);
    }
  }
};
