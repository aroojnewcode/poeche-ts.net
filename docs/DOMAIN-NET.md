# poecheats.net — go-live checklist

Canonical site URL is **https://poecheats.net**. The previous hostname **poecheats.org** is listed in `src/worker.ts` `LEGACY_HOSTS` and 301-redirects to `.net`.

## Cloudflare

1. Workers & Pages → worker **poecheats** → **Custom domains**: attach `poecheats.net` (and `www` if you use it).
2. Keep **poecheats.org** on the same worker so legacy URLs redirect instead of 404.
3. Speed → Optimization: Brotli, auto minify, Polish (see `wrangler.toml` comments).
4. Worker variable `INDEXNOW_HOST` = `poecheats.net` (default in `wrangler.toml`). Set secret `INDEXNOW_KEY` for IndexNow on build.

## GitHub Actions (optional)

Repository secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `INDEXNOW_KEY`, `PAGESPEED_API_KEY`. Workflows use `INDEXNOW_HOST: poecheats.net`.

## Search & email

- **Google Search Console**: add `poecheats.net`, submit `https://poecheats.net/sitemap-index.xml`; use change-of-address from `.org` if the property exists.
- **IndexNow**: after first deploy, run a build with `INDEXNOW_KEY` set so `{key}.txt` is served on `.net`.
- **support@poecheats.net** requires MX/DNS on `.net` if you use live mail.

## Verify after deploy

Cloudflare **Deploy command** must produce `dist/` first: use `npm run deploy`, or `npx wrangler deploy` with `[build]` in `wrangler.toml` (included in this repo).

```bash
npm run verify:live
# or: node scripts/verify-live.mjs https://poecheats.net
```

Expect `https://poecheats.org/` to return **301** to the same path on `.net`.