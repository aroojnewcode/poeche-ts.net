# Search Console workflow (poecheats.net)

1. Add the **domain** property for `poecheats.net` in [Google Search Console](https://search.google.com/search-console).
2. Under **Sitemaps**, submit: `https://poecheats.net/sitemap-index.xml`
3. After deploy, use **URL inspection** on:

| Intent | URL |
|--------|-----|
| Home / buy | `/` |
| Products hub | `/products/path-of-exile-cheats/` |
| Loader status | `/status/` |
| Safety guide | `/blog/are-path-of-exile-cheats-safe/` |
| ESP guide | `/blog/esp/` |
| HWID spoofer | `/products/path-of-exile-cheats/hwid-spoofer/` |

Legacy BF6-era URLs 301 to PoE routes via `public/_redirects`; no Marathon product URLs are published.