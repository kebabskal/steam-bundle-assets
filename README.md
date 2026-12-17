# Steam Bundle Asset Maker

A single-page tool that builds Steam bundle capsule images from a list of apps.
It runs entirely in the browser.

1. Paste Steam app IDs or store URLs, then click **Load apps**.
2. Pick a layout: auto grid (least cropping), a single row or column, or "first app as hero". You can also add a gap colour and a title banner.
3. Drag a tile to reposition its art, scroll to zoom, and double-click to reset it. Crops are stored per output size.
4. Download one PNG/JPG at a time or all sizes as a ZIP.

The default output sizes are Steam's current capsule sizes (920×430, 462×174, 1232×706, 748×896). You can edit them, or add your own in the sidebar. Check them against Steamworks before you upload.

Art comes from Steam's public CDN (`capsule_616x353`/`header` for horizontal tiles, `library_600x900` for vertical ones). If your browser blocks a cross-origin load, set a CORS proxy in the sidebar or upload the art for each app (↑H / ↑V, or drop an image on the app's row).

Hosted with GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
