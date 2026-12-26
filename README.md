# Empire AI — Kingdom Command

A single-file, local-first planning workspace for organising a simulated AI workforce. The pixel-art station and animated kingdom map are visual simulations; agents do not perform real work, and simulated earnings are not income.

## Use it

Open `index.html` in a modern browser, or serve the repository root with any static web server. The app works without a build step or package installation.

- **Station** shows the animated pixel-art workspace. Pause or adjust its simulated clock with the controls.
- **Live map** shows agents moving between departments; **Classic map** is a pannable, zoomable overview where you can inspect cities and roles.
- **People, Work, Requests, and Performance** organise role templates, assignments, proposals, and review notes.
- **Sell** groups the Trend Radar, Etsy studio, supplier comparisons, product checks, Fiverr drafts, and thumbnail designer. Etsy Studio supports server-generated original anime-inspired artwork, editable text and placement, PNG/JPEG/WebP uploads, product-colour mockups, resolution warnings, and transparent print PNG exports.
- **Money** separates the real-income ledger from simulated station earnings.
- **Plan** provides the next-step checklist and workspace backup/export tools. Export a JSON backup regularly; browser storage is not a backup.

Workspace records and assistant notes are stored in the current browser's local storage. They are not shared across devices, and clearing browser data can erase them. Use the workspace JSON export and import to move or restore records. Never put passwords, payment details, or confidential customer information in this local workspace.

The Chancellor answers a limited set of questions locally. Open-ended AI is disabled unless you deliberately configure a trusted server in **Real ledger**. The server URL is saved in this browser; the admin token is kept in memory only for the current session. Use HTTPS and a server you control. No marketplace, supplier, payment, or other live integration is enabled by default.

### Etsy AI artwork

Prompt-based illustration uses the optional Cloudflare Worker in `image-worker/`. The OpenAI key stays in a Cloudflare secret; the browser sends the prompt and selected product/style to the Worker and receives a transparent PNG. The Worker reserves $5 per generation attempt against an $80 monthly application cap, allowing at most 16 attempts per calendar month. Failed provider calls still consume a reservation. This is a conservative request reservation, not a guarantee of OpenAI invoice cost: use a dedicated OpenAI project/key, check current model pricing, and configure the provider's own spending controls. Prompts must describe original characters and scenes, not existing anime characters, shows, logos, or specific artists.

To deploy (install Wrangler with `npm install -g wrangler` and sign in with `npx wrangler login` first):

1. Create an OpenAI API key in a dedicated project and set its own usage/spending controls.
2. In `image-worker/`, create the D1 database with `npx wrangler d1 create empire-image-usage`.
3. Replace `database_id` in `image-worker/wrangler.toml` with the created database ID, then apply the schema using `npx wrangler d1 migrations apply empire-image-usage --remote`.
4. Set `OPENAI_API_KEY` and a long random `ADMIN_TOKEN` using `npx wrangler secret put OPENAI_API_KEY` and `npx wrangler secret put ADMIN_TOKEN`.
5. Deploy using `npx wrangler deploy` and enter the printed Worker URL and the admin token in **Sell → Etsy studio**. The token stays in memory in the browser; the Worker URL is stored locally.

Before deploying, verify current OpenAI API pricing, account access, and output rules. The Worker is not live until deployed and configured. Generated and uploaded artwork remains in memory in the browser session and is not stored in workspace backups.

Print exports are sized for nominal 300 dpi on common print areas, but the PNG has no physical-size metadata. Use transparent PNG/WebP art for clean placement on coloured products; JPEG backgrounds are included as part of the image. The preview is a simple mock-up—not a supplier's exact blank or print template. Current supplier costs and Etsy fees are not fetched live; compare current product-specific quotes, check source-image resolution, inspect the downloaded file, and order a sample before listing.

Research scores, supplier details, and product calculations are decision aids, not live market data, legal advice, tax advice, or a guarantee of profit. Verify current platform policies, intellectual-property rights, product safety, supplier quotes, fees, taxes, and fulfilment costs before acting. Publishing, contacting customers, committing funds, and making payments require your own review and approval.

## Publish with GitHub Pages

This is a static site, so no build or deployment workflow is required. In the repository's **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then save. GitHub Pages publishes the root `index.html`; allow a few minutes for changes merged to `main` to appear. If Pages is already configured, merge the updated `index.html` to `main` to publish it.
