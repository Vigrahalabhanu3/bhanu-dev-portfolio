# Bhanu's Full Stack Portfolio

A React, TypeScript and Vite portfolio with project showcases and a resource library.

## Local development

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To verify the production build

```sh
npm run lint
npm run build
npm run preview
```

## Cloudflare Workers

Connect the GitHub repository to Workers Builds. Select `cloudflare-portfolio` as the production branch.

- Worker name: `bhanu-dev-portfolio`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: repository root

`wrangler.jsonc` configures the Worker entry point, Vite's `dist` assets and SPA fallback. The Worker handles `/api/contact` using the shared contact handler.

Set `MAKE_WEBHOOK_URL` as a runtime secret under the Worker's Settings → Variables and Secrets. Use a new Make webhook if the old one was exposed. Never commit the URL or use a `VITE_` variable for it. Configure rate limiting for the contact endpoint before production use.

For local frontend development, run `npm run dev`. To test the Worker locally, build first and run `npx wrangler dev`, with a local `.dev.vars` file for the secret.

Project showcase links may point to independently hosted Vercel apps. Update those links when the individual projects move.
