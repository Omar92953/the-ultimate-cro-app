/**
 * Close-up pictures of the real widgets on the demo store, for the website's feature cards (home page
 * "What CRO Toolbox adds to your store"). Each card shows the widget exactly as the app draws it on a
 * store, never a drawing of it. Writes site/src/assets/cards/<feature>.png (2x, phone width).
 *
 *   npm --prefix site run build     (builds the demos into site/dist/demo)
 *   node demos/cards.mjs            (needs Google Chrome; serves site/dist itself)
 *
 * Retake them whenever a widget's look changes, then commit the pictures.
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { open } from "./cdp.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, "../site/dist");
const out = path.join(here, "../site/src/assets/cards");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".avif": "image/avif" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  let file = path.join(dist, p);
  if (!fs.existsSync(file) && fs.existsSync(file + ".html")) file += ".html";
  if (!file.startsWith(dist) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" }).end(fs.readFileSync(file));
});
await new Promise((r) => server.listen(4398, r));

// Fill a lookup form (Track page, Returns page) with a demo order.
const lookup = (order) => `(async()=>{const i=[...document.querySelectorAll('.ucs-op input')];const set=(el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))};set(i[0],'${order}');set(i[1],'demo@example.com');document.querySelector('.ucs-op form button').click();await new Promise(r=>setTimeout(r,2500))})()`;

/** One card each: the demo page, what to do first, the widget, and at most how tall (CSS px) to show. */
const CARDS = [
  { key: "bundles", url: "/demo/bundles/mixmatch/design-1.html", el: ".ucro-bundle", max: 520 },
  { key: "upsell", url: "/demo/upsell/design-1.html", el: ".ucro-upsell" },
  { key: "cross_sell", url: "/demo/cross-sell/design-1.html", el: ".ucro-cross", wait: 3000 },
  { key: "post_purchase", url: "/demo/post-purchase/design-1.html", el: ".pp__box", max: 640 },
  { key: "loyalty", url: "/demo/loyalty/design-1.html", before: "document.querySelector('.ucs-loy__launch').click(); new Promise(r=>setTimeout(r,2000))", el: ".ucs-loy__panel", max: 560 },
  { key: "track", url: "/demo/track/design-1.html", before: lookup("1042"), el: ".ucs-op > *", max: 560 },
  {
    key: "returns",
    url: "/demo/returns/design-1.html",
    before: lookup("1043") + `.then(()=>{const c=document.querySelector('.ucs-op input[type=checkbox]');c.click();const s=document.querySelector('.ucs-op select[name=reason]');s.value=s.options[1].value;s.dispatchEvent(new Event('change',{bubbles:true}));return new Promise(r=>setTimeout(r,400))})`,
    el: ".ucs-op > *",
  },
  { key: "reviews", url: "/demo/reviews/design-1.html", el: ".ucs-rv", max: 520, wait: 2500 },
  { key: "cart_offers", url: "/demo/cart-offers/design-1.html", el: ".ucro-drawer", wait: 2500 },
  // Bars and pop ups are thin: they show with the page around them (`above`/`below` CSS px, full width).
  { key: "countdown", url: "/demo/countdown/design-1.html", el: ".ucs-cdb", above: 0, below: 330 },
  { key: "shipping_bar", url: "/demo/shipping-bar/design-1.html", el: ".ucs-fsb", above: 200, below: 24 },
  // Pinned to the screen: shown as it is (hiding the page around it hides it too).
  { key: "sticky_atc", url: "/demo/sticky-atc/design-1.html", before: "window.scrollTo(0, 600); new Promise(r=>setTimeout(r,900))", el: ".ucs-sticky", alone: false, pad: 0 },
  { key: "sales_pop", url: "/demo/sales-pop/design-1.html", vh: 640, el: ".ucs-pop", wait: 3200, above: 300, below: 16 },
  { key: "faq", url: "/demo/faq/design-1.html", el: ".ucs-faq", max: 520 },
];

const only = process.argv.slice(2);
const b = await open({ width: 480, height: 1200, scale: 2 });
fs.mkdirSync(out, { recursive: true });
for (const c of CARDS.filter((c) => !only.length || only.includes(c.key))) {
  await b.size(480, c.vh ?? 1200);
  await b.go(`http://localhost:4398${c.url}`, c.wait ?? 2000);
  if (c.before) await b.eval(c.before);
  const box = await b.eval(`(()=>{const e=document.querySelector(${JSON.stringify(c.el)}); if(!e) return null; const r=e.getBoundingClientRect(); return {x:r.left+scrollX, y:r.top+scrollY, width:r.width, height:r.height}})()`);
  if (!box || box.width < 40) { console.log(`✗ ${c.key}: ${c.el} not found`); continue; }
  // A close-up: everything but the widget is hidden, so its borders, corners and shadow show in full on a
  // clean white margin, with nothing from the page around it.
  const pad = "above" in c ? 0 : c.pad ?? 18;
  if (!("above" in c) && c.alone !== false) {
    await b.eval(`(()=>{const t=document.querySelector(${JSON.stringify(c.el)});
      document.querySelectorAll('body *').forEach(e=>{ if(!e.contains(t) && !t.contains(e)) e.style.visibility='hidden'; });
      document.documentElement.style.background='#fff'; document.body.style.background='#fff';})()`);
  }
  const clip = "above" in c
    ? { x: 0, y: Math.max(0, box.y - c.above), width: 480, height: Math.min(box.y, c.above) + box.height + c.below }
    : (() => {
        // Never past the page's edges: a clip wider than the phone-width page makes Chrome lay it out again.
        const x = Math.max(0, box.x - pad), right = Math.min(480, box.x + box.width + pad);
        return { x, y: Math.max(0, box.y - pad), width: right - x, height: Math.min(box.height, c.max ?? box.height) + pad * 2 };
      })();
  fs.writeFileSync(path.join(out, `${c.key}.png`), await b.shot(clip));
  console.log(`✓ ${c.key} ${Math.round(clip.width)}×${Math.round(clip.height)}`);
}
b.close();
server.close();
process.exit(0);
