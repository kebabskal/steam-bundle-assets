# Steam Bundle Asset Maker

A single-page tool that builds Steam bundle capsule images from a list of apps.
It runs entirely in the browser.

1. Search for games and click a result to add it. You can also paste app IDs or store URLs and click **Load apps**.
2. Pick a layout: auto grid (least cropping), a single row or column, or "first app as hero". You can also add a gap colour and a title banner.
3. Drag a tile to reposition its art, scroll to zoom, and double-click to reset it. Crops are stored per output size.
4. Download one PNG/JPG at a time or all sizes as a ZIP.

The default output sizes are the ones [Steamworks lists for bundles](https://partner.steamgames.com/doc/store/assets/standard#bundle_assets):

| Asset | Size | Where it shows |
|---|---|---|
| Header capsule | 920×430 | Top of store pages, recommendations, Daily Deals |
| Small capsule | 462×174 | Search results and lists (logo must stay readable) |
| Main capsule | 1232×706 | Front-page carousel |
| Vertical capsule | 748×896 | Seasonal sale and sale pages |
| Bundle header | 1414×464 | Top of the bundle's own page (bundles only). The docs still say 707×232, but the Steamworks uploader asks for 1414×464. |

Bundle images are optional, but a bundle only shows up in Steam search once they are uploaded. You can edit the sizes or add your own in the sidebar.

Art comes from Steam's public CDN, which allows cross-origin loads. Horizontal tiles use the main capsule or header, and vertical tiles use the library capsule. 2× versions are used where they exist. You can always upload your own art instead (↑H / ↑V, or drop an image on the app's row).

## Lookup service

Steam's store API refuses requests from other websites. Search, app names and the hashed art paths that newer games use therefore go through a small relay. By default this is SteamPoacher's public relay (`steam-asset-proxy.steampoacher.workers.dev`). This project doesn't run it, so it may change or go away.

To run your own relay, deploy [`worker.js`](worker.js) as a Cloudflare Worker (the free tier is enough) and paste its URL into **Lookup service** in the sidebar:

1. Go to Cloudflare dashboard → Workers & Pages → Create → Worker. Replace the code with `worker.js` and deploy.
2. Paste the `https://<name>.<you>.workers.dev` URL into the tool.

Without a lookup service, search is off. Older apps still load by ID from the CDN's plain paths.

Hosted with GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
