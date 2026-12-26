import test from "node:test";
import assert from "node:assert/strict";
import worker, { buildImagePrompt, reserveMonthlyBudget } from "../src/index.js";

test("image prompt adds original anime art direction and no-IP instruction", () => {
  const prompt = buildImagePrompt("A moonlit fox-spirit courier with a red scarf", "fantasy");
  assert.match(prompt, /luminous original anime fantasy illustration/);
  assert.match(prompt, /Do not reproduce, imitate, or closely resemble/);
  assert.match(prompt, /Transparent background/);
});

test("invalid style and short prompts are rejected", () => {
  assert.throws(() => buildImagePrompt("cat", "cel"), /between 8/);
  assert.throws(() => buildImagePrompt("An original hero", "copied-show"), /supported illustration style/);
});

test("monthly budget reservation stops at the cap", async () => {
  let reserved = 0;
  const db = {
    prepare(sql) {
      return {
        bind(...args) {
          return {
            async run() { return {}; },
            async first() {
              if (sql.startsWith("UPDATE")) {
                const [amount, , , conditionAmount, limit] = args;
                if (reserved + conditionAmount > limit) return null;
                reserved += amount;
                return { reserved_cents: reserved, requests: reserved / amount };
              }
              return null;
            }
          };
        }
      };
    }
  };
  const date = new Date("2026-12-26T00:00:00.000Z");
  for (let i = 0; i < 16; i++) assert.ok(await reserveMonthlyBudget(db, date));
  assert.equal(await reserveMonthlyBudget(db, date), null);
  assert.equal(reserved, 8000);
});

test("foreign browser origins are rejected", async () => {
  const response = await worker.fetch(new Request("https://worker.test/api/ai-status", {
    headers: { Origin: "https://not-the-shop.example" }
  }), { ALLOWED_ORIGIN: "https://m3ddlingkid.github.io", ADMIN_TOKEN: "test-token" });
  assert.equal(response.status, 403);
});

test("authorized request calls only one image generation and returns a PNG", async () => {
  let reserved = 0;
  const db = {
    prepare(sql) {
      return {
        bind(...args) {
          return {
            async run() { return {}; },
            async first() {
              if (!sql.startsWith("UPDATE")) return null;
              reserved += args[0];
              return { reserved_cents: reserved, requests: reserved / 500 };
            }
          };
        }
      };
    }
  };
  const originalFetch = globalThis.fetch;
  let apiCalls = 0;
  globalThis.fetch = async (url, options) => {
    apiCalls++;
    assert.equal(String(url), "https://api.openai.com/v1/images/generations");
    assert.equal(options.headers.Authorization, "Bearer test-key");
    const body = JSON.parse(options.body);
    assert.equal(body.n, 1);
    assert.equal(body.size, "1024x1536");
    assert.equal(body.background, "transparent");
    assert.match(body.prompt, /original anime-inspired illustration/);
    return new Response(JSON.stringify({ data: [{ b64_json: "aGVsbG8=" }] }), { status: 200 });
  };
  try {
    const response = await worker.fetch(new Request("https://worker.test/api/images/generate", {
      method: "POST",
      headers: {
        Origin: "https://m3ddlingkid.github.io",
        "Content-Type": "application/json",
        "X-Admin-Token": "test-token"
      },
      body: JSON.stringify({
        prompt: "A moonlit fox spirit courier",
        product: "T-Shirt",
        style: "cel"
      })
    }), {
      ALLOWED_ORIGIN: "https://m3ddlingkid.github.io",
      ADMIN_TOKEN: "test-token",
      OPENAI_API_KEY: "test-key",
      DB: db
    });
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(apiCalls, 1);
    assert.equal(body.imageData, "data:image/png;base64,aGVsbG8=");
    assert.equal(body.remainingBudgetCents, 7500);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

