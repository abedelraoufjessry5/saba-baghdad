// GET /api/img?p=product.template/165/image_512
// GET /api/img?p=7791-efa132b4/128701.webp   (a website photo with its hash)
//
// Product and website photos, fetched from Odoo once and then kept on
// Vercel's CDN. Before this, every phone that opened the app asked Odoo for
// every photo (Odoo sends them "no-cache"), so a crowd from an ad landed on
// Odoo itself and the orders behind it timed out. Now Odoo sees each photo
// about once a day, and the CDN answers everyone else - even while Odoo is
// slow, because a stale copy is served while a fresh one is fetched.
//
// Only public photo paths are accepted and nothing is sent to Odoo but the
// path, so this can't be used to read anything else from Odoo.

const ALLOWED = [
  /^product\.(template|product)\/\d{1,9}\/image_(128|256|512|1024|1920)$/,
  /^\d{1,9}-[0-9a-f]{6,40}\/\w[\w.\-]{0,159}$/
];
const TIMEOUT_MS = 10000;
const MAX_BYTES = 8 * 1024 * 1024;

// a day fresh on the phone and on the CDN, then a week of serving the old
// copy while a new one is fetched (or while Odoo is down)
const CACHE_OK = "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=604800";
const CACHE_MISSING = "public, max-age=300, s-maxage=3600";

function odooBase() {
  return String(process.env.ODOO_URL || "https://saba-baghdad.odoo.com").replace(/\/+$/, "");
}

function fail(res, status, cache) {
  res.setHeader("Cache-Control", cache || "no-store");
  res.statusCode = status;
  res.end();
}

export default async function img(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") return fail(res, 405);
  const p = String((req.query && req.query.p) || "");
  if (!ALLOWED.some((re) => re.test(p))) return fail(res, 404, CACHE_MISSING);

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  let up;
  try {
    up = await fetch(odooBase() + "/web/image/" + p, { signal: ctrl.signal, redirect: "follow" });
  } catch (err) {
    clearTimeout(timer);
    console.error("img: Odoo unreachable for " + p + ": " + err.message);
    return fail(res, 502);
  }

  try {
    if (up.status === 404 || up.status === 403) return fail(res, 404, CACHE_MISSING);
    if (!up.ok) {
      console.error("img: Odoo HTTP " + up.status + " for " + p);
      return fail(res, 502);
    }
    const type = String(up.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    if (!type.startsWith("image/")) return fail(res, 404, CACHE_MISSING);
    const buf = Buffer.from(await up.arrayBuffer());
    if (buf.length > MAX_BYTES) return fail(res, 404, CACHE_MISSING);

    res.setHeader("Content-Type", type);
    res.setHeader("Content-Length", String(buf.length));
    res.setHeader("Cache-Control", CACHE_OK);
    // a photo can't run scripts if someone opens it on its own (SVG)
    res.setHeader("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; sandbox");
    res.statusCode = 200;
    res.end(req.method === "HEAD" ? undefined : buf);
  } catch (err) {
    console.error("img: failed reading " + p + ": " + err.message);
    return fail(res, 502);
  } finally {
    clearTimeout(timer);
  }
}
