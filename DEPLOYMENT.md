# Deployment

The site is a static Vite build (`dist/`) plus a one-line Worker that serves it through the
platform's asset binding. All routes are client-side paths, so the host must fall back to
`index.html` for deep links.

## Freebuff Sites (current public host)

Config in the repository:

- `worker/index.js` — `return env.ASSETS.fetch(request)`
- `deploy.json` — ESM module, `assetsDirectory: "./dist"`, `spa: true`

Steps:

1. `npm run build` (type-check, then writes `dist/`).
2. Deploy with `deploy.json` as the manifest to the `preview` environment.
3. Verify the preview URL, including a direct load of `/about` and `/portfolio`.
4. Deploy the same manifest to `production` and publish that environment.
5. Rebuild and redeploy after content changes; a new deployment does not republish an
   environment that was unpublished.

Only `dist/` is uploaded. `node_modules`, source maps, the source asset library and the
`.incoming/` folder are never part of the upload.

## Netlify

```bash
npm run build
npx netlify deploy --prod --dir=dist
```

`netlify.toml` declares the build, `dist` as the publish directory and a `/* → /index.html`
rewrite (status 200) for deep links. Do not add a `_redirects` file to the uploaded assets:
the Sites asset uploader rejects that path, so the SPA fallback there comes from `spa: true` in
`deploy.json`.

## Vercel

Framework preset: **Vite**. Build command `npm run build`, output directory `dist`. Add a
rewrite of all paths to `/index.html` for client-side routes.

## Availability notes

- Static free tiers have bandwidth and request limits and may pause a site if quotas are
  exceeded; uptime is not guaranteed by the platform.
- No server runtime, database or secrets are required. There is no contact form, so nothing can
  silently fail to send.
- Media (ten films, posters and the score, about 7 MB) is self-hosted inside the deployment, so
  the site does not depend on an external CDN or on the author's machine.
- The build contains no phone number, no developer credit and no third-party tracking.
