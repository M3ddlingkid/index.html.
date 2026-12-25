# Empire AI — Kingdom Command

A single-file, local-first planning workspace for organising a simulated AI workforce. The pixel-art station and animated kingdom map are visual simulations; agents do not perform real work, and simulated earnings are not income.

## Use it

Open `index.html` in a modern browser, or serve the repository root with any static web server. The app works without a build step or package installation.

- **Station** shows the animated pixel-art workspace. Pause or adjust its simulated clock with the controls.
- **Live map** shows agents moving between departments; **Classic map** is a pannable, zoomable overview where you can inspect cities and roles.
- **People, Work, Requests, and Performance** organise role templates, assignments, proposals, and review notes.
- **Sell** groups the Trend Radar, Etsy studio, supplier comparisons, product checks, Fiverr drafts, and thumbnail designer.
- **Money** separates the real-income ledger from simulated station earnings.
- **Plan** provides the next-step checklist and workspace backup/export tools. Export a JSON backup regularly; browser storage is not a backup.

Workspace records and assistant notes are stored in the current browser's local storage. They are not shared across devices, and clearing browser data can erase them. Use the workspace JSON export and import to move or restore records. Never put passwords, payment details, or confidential customer information in this local workspace.

The Chancellor answers a limited set of questions locally. Open-ended AI is disabled unless you deliberately configure a trusted server in **Real ledger**. The server URL is saved in this browser; the admin token is kept in memory only for the current session. Use HTTPS and a server you control. No marketplace, supplier, payment, or other live integration is enabled by default.

Research scores, supplier details, and product calculations are decision aids, not live market data, legal advice, tax advice, or a guarantee of profit. Verify current platform policies, intellectual-property rights, product safety, supplier quotes, fees, taxes, and fulfilment costs before acting. Publishing, contacting customers, committing funds, and making payments require your own review and approval.

## Publish with GitHub Pages

This is a static site, so no build or deployment workflow is required. In the repository's **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then save. GitHub Pages publishes the root `index.html`; allow a few minutes for changes merged to `main` to appear. If Pages is already configured, merge the updated `index.html` to `main` to publish it.
