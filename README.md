# Empire AI — Kingdom Command

A single-file, local-first planning workspace for organising a simulated AI workforce. The pixel-art station and animated kingdom map are visual simulations; agents do not perform real work, and simulated earnings are not income.

## Use it

Open `index.html` in a modern browser, or serve the repository root with any static web server. The app works without a build step or package installation.

- **Station** shows the animated pixel-art workspace. Pause or adjust its simulated clock with the controls.
- **Live map** shows agents moving between departments; **Classic map** is a pannable, zoomable overview where you can inspect cities and roles.
- **People, Work, Requests, and Performance** organise role templates, assignments, proposals, and review notes.
- **Sell** groups the Trend Radar, Etsy studio, supplier comparisons, product checks, Fiverr drafts, and thumbnail designer. Etsy Studio supports local text layouts, PNG/JPEG/WebP uploads, editable placement, product-colour mockups, resolution warnings, and transparent print PNG exports.
- **Money** separates the real-income ledger from simulated station earnings.
- **Plan** provides the next-step checklist and workspace backup/export tools. Export a JSON backup regularly; browser storage is not a backup.

Workspace records and assistant notes are stored in the current browser's local storage. They are not shared across devices, and clearing browser data can erase them. Use the workspace JSON export and import to move or restore records. Never put passwords, payment details, or confidential customer information in this local workspace.

The Chancellor answers a limited set of questions locally. Open-ended AI is disabled unless you deliberately configure a trusted server in **Real ledger**. The server URL is saved in this browser; the admin token is kept in memory only for the current session. Use HTTPS and a server you control. No marketplace, supplier, payment, or other live integration is enabled by default.

### Optional Etsy image generation server

Prompt-to-image requires a server you control; GitHub Pages cannot securely hold an image-provider key. The studio sends a `POST /api/images/generate` request to the configured server with `Content-Type: application/json` and, when entered, the `X-Admin-Token` header. The JSON body contains `prompt`, `product`, `output` (`format`, requested pixel dimensions, and `transparentBackground`), and generation guidance. Return JSON such as:

```json
{
  "imageData": "data:image/png;base64,...",
  "revisedPrompt": "Optional description of the generated result"
}
```

The returned image must be a PNG, JPEG, or WebP data URL under 28 MB. Configure CORS for your GitHub Pages origin, allow `POST`, `Content-Type`, and `X-Admin-Token`, and implement `/api/ai-status` for the existing server-connection test. Keep provider credentials, billing limits, authentication, and rate limits server-side. Generation may incur charges. Uploaded and generated images remain in memory in the browser and are not saved to workspace storage.

Print exports are sized for nominal 300 dpi on common print areas, but the PNG has no physical-size metadata. Use transparent PNG/WebP art for clean placement on coloured products; JPEG backgrounds are included as part of the image. The preview is a simple mock-up—not a supplier's exact blank or print template. Current supplier costs and Etsy fees are not fetched live; compare current product-specific quotes, check source-image resolution, inspect the downloaded file, and order a sample before listing.

Research scores, supplier details, and product calculations are decision aids, not live market data, legal advice, tax advice, or a guarantee of profit. Verify current platform policies, intellectual-property rights, product safety, supplier quotes, fees, taxes, and fulfilment costs before acting. Publishing, contacting customers, committing funds, and making payments require your own review and approval.

## Publish with GitHub Pages

This is a static site, so no build or deployment workflow is required. In the repository's **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then save. GitHub Pages publishes the root `index.html`; allow a few minutes for changes merged to `main` to appear. If Pages is already configured, merge the updated `index.html` to `main` to publish it.
