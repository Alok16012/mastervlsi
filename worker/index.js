// /api/place tells the page the city of the visitor, for the marketing report. Cloudflare gives it.
// No address of the visitor is read or saved. Every other address is a plain file of the website.
const worker = {
  fetch(request, env) {
    if (new URL(request.url).pathname !== "/api/place") return env.ASSETS.fetch(request);
    const p = request.cf || {};
    return Response.json(
      { city: p.city || "", state: p.region || "", country: p.country || "" },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  },
};

export default worker;
