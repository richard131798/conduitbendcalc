# ConduitBendCalc

Calculate EMT, IMC, and Rigid conduit offsets, 90° stubs, 3-pt/4-pt saddles, and rolling offsets with 1/16-in tape marks and SVG blueprints.

**Live Web App:** [https://conduitbendcalc.com/](https://conduitbendcalc.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://conduitbendcalc.com/mcp` (server card: `https://conduitbendcalc.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://conduitbendcalc.com/
