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

## Cloudflare Pages

Connect the GitHub repository in Cloudflare Workers & Pages and create a Pages project.

- Framework preset: React (Vite)
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: repository root

Cloudflare Pages provides SPA fallback when there is no root `404.html`. React Router handles resource routes and the in-app not-found page.

The contact form uses an existing Make webhook. Test delivery after deployment. Its URL is currently included in the client bundle. For production abuse protection, move the webhook behind a server-side endpoint with validation and rate limiting.

Project showcase links may point to independently hosted Vercel apps. Update those links when the individual projects move.

Cloudflare documentation

- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/configuration/serving-pages/

### Contact form configuration

Set `MAKE_WEBHOOK_URL` as an encrypted secret in the Cloudflare Pages project settings. The Pages Function at `/api/contact` forwards validated requests to Make. Configure Cloudflare rate limiting for this endpoint before production use. For local contact testing, use the Cloudflare Pages development server with a local secret in `.dev.vars` (never commit this file).
