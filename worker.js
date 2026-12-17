// Minimal Steam lookup relay for Steam Bundle Asset Maker.
// Deploy as a Cloudflare Worker (free tier is plenty), then paste its URL
// into "Lookup service" in the tool's sidebar.
//
//   ?term=portal   -> Steam store search  ({ items: [{ id, name, tiny_image, type }] })
//   ?appid=620     -> Steam store item    ({ response: { store_items: [{ name, assets, ... }] } })

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
    const q = new URL(request.url).searchParams;
    let upstream;
    if (q.get("term")) {
      upstream = "https://store.steampowered.com/api/storesearch/?l=english&cc=US&term=" +
        encodeURIComponent(q.get("term").slice(0, 100));
    } else if (/^\d+$/.test(q.get("appid") || "")) {
      const input = {
        ids: [{ appid: Number(q.get("appid")) }],
        context: { language: "english", country_code: "US" },
        data_request: { include_assets: true, include_basic_info: true },
      };
      upstream = "https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=" +
        encodeURIComponent(JSON.stringify(input));
    } else {
      return new Response('{"error":"pass ?term= or ?appid="}', { status: 400, headers: { ...CORS, "Content-Type": "application/json" } });
    }
    const r = await fetch(upstream, { cf: { cacheTtl: 3600, cacheEverything: true } });
    return new Response(r.body, {
      status: r.status,
      headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "public, max-age=3600" },
    });
  },
};
