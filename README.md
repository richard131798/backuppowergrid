# BackupPowerGrid

Calculate real outage watts, surge draw, and LiFePO4 runtime across 16 portable power stations from Anker SOLIX, EcoFlow, Jackery, Bluetti, and Pecron.

**Live Web App:** [https://backuppowergrid.com/](https://backuppowergrid.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://backuppowergrid.com/mcp` (server card: `https://backuppowergrid.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://backuppowergrid.com/
