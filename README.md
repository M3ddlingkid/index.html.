# Empire AI — Kingdom Command

A single-file, local-first planning workspace for organising a simulated AI workforce. The pixel-art station and animated kingdom map are visual simulations; agents do not perform real work, and simulated earnings are not income.

## Use it

Open `index.html` in a modern browser, or serve the repository root with any static web server. The app works without a build step or package installation.

- **Station** shows the animated pixel-art workspace. Pause or adjust its simulated clock with the controls.
- **Live map** shows agents moving between departments; **Classic map** is a pannable, zoomable overview where you can inspect cities and roles.
- **People, Work, Requests, and Performance** organise role templates, assignments, proposals, and review notes.
- **Sell** groups the Trend Radar, Etsy studio, supplier comparisons, product checks, Fiverr drafts, thumbnail designer, and Marketing & blog. The local marketing desk drafts social posts and product-update blogs for manual review, links to openly licensed image references, and tracks a planned ad budget without spending money. Etsy Studio supports original prompt-guided vintage artwork drawn locally in the browser, editable text and placement, PNG/JPEG/WebP uploads, product-colour mockups, resolution warnings, and transparent print PNG exports.
- **Money** separates the real-income ledger from simulated station earnings.
- **Plan** provides the next-step checklist and workspace backup/export tools. Export a JSON backup regularly; browser storage is not a backup.

Workspace records and assistant notes are stored in the current browser's local storage. They are not shared across devices, and clearing browser data can erase them. Use the workspace JSON export and import to move or restore records. Never put passwords, payment details, or confidential customer information in this local workspace.

The Chancellor answers a limited set of questions locally. Open-ended AI is disabled unless you deliberately configure a trusted server in **Real ledger**. The server URL is saved in this browser; the admin token is kept in memory only for the current session. Use HTTPS and a server you control. No marketplace, supplier, payment, or other live integration is enabled by default.

### Etsy artwork

The free vintage-artwork generator uses drawing templates in the browser. It recognizes common subjects (pets, coffee, plants, flowers, cycling, fitness, gaming, and outdoors) and applies a selectable retro palette and badge style; it does not call an AI service or upload prompts. It creates original vector-like illustrations, not photorealistic AI images. Custom uploads remain available. Artwork is held in memory for the browser session and is not saved to workspace storage.

### Marketing drafts

The Marketing & blog desk creates editable social and blog drafts only; it does not connect to or publish through social accounts. Drafts and the planned monthly advertising budget (initially £0) are saved in this browser only. The budget field is a planning note, not a payment or reserved-funds balance. Image search links are for inspiration; verify each work's exact licence and permissions before reuse. Do not copy reference images, existing characters, logos, or other creators' designs onto products.

Print exports are sized for nominal 300 dpi on common print areas, but the PNG has no physical-size metadata. Use transparent PNG/WebP art for clean placement on coloured products; JPEG backgrounds are included as part of the image. The preview is a simple mock-up—not a supplier's exact blank or print template. Current supplier costs and Etsy fees are not fetched live; compare current product-specific quotes, check source-image resolution, inspect the downloaded file, and order a sample before listing.

Research scores, supplier details, and product calculations are decision aids, not live market data, legal advice, tax advice, or a guarantee of profit. Verify current platform policies, intellectual-property rights, product safety, supplier quotes, fees, taxes, and fulfilment costs before acting. Publishing, contacting customers, committing funds, and making payments require your own review and approval.

## Publish with GitHub Pages

This is a static site, so no build or deployment workflow is required. In the repository's **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then save. GitHub Pages publishes the root `index.html`; allow a few minutes for changes merged to `main` to appear. If Pages is already configured, merge the updated `index.html` to `main` to publish it.
