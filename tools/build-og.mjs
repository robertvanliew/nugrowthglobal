// Generates one 1200x630 share image per page into public/og/<slug>.png with headless Chrome.
// Run after editing page names: `npm run og` (needs Node 22.6+ for .ts imports, and Chrome).
// Base.astro picks /og/<slug>.png automatically and falls back to /og.png.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { categories } from "../src/data/supplies.ts";
import { items } from "../src/data/items.ts";

const root = path.resolve(".");
const outDir = path.join(root, "public", "og");
fs.mkdirSync(outDir, { recursive: true });

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean).find((p) => fs.existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH.");

const slugFor = (p) => (p === "/" ? "home" : p.replace(/^\//, "").replace(/\//g, "-"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** kicker: small line above the title; title: big serif; meta: [label, value] pairs along the bottom */
const pages = [
  { path: "/", kicker: "Virginia small business · Government supplier", title: "Maintenance and facility supplies for government", meta: [["Primary NAICS", "423840"], ["Quote", "1 business day"], ["Web", "nugrowthglobal.com"]] },
  { path: "/supplies", kicker: "Supplies", title: "Hardware, safety gear, workwear and janitorial supplies", meta: [["Sourcing", "Authorized distributors"], ["Quote", "1 business day"]] },
  ...categories.map((c) => ({
    path: `/supplies/${c.slug}`,
    kicker: "Supplies",
    title: c.name,
    meta: [["NAICS", c.naics.join(" · ")], ["Quote", "1 business day"]],
  })),
  ...items.map((i) => {
    const cat = categories.find((c) => c.slug === i.category);
    const std = i.standards?.[0]?.[0];
    return {
      path: `/supplies/${i.category}/${i.slug}`,
      kicker: cat ? cat.name : "Supplies",
      title: i.name,
      meta: [...(std ? [["Standard", std]] : []), ["Unit", i.unit.split(";")[0]], ["Quote", "1 business day"]],
    };
  }),
  { path: "/government-buyers", kicker: "Government buyers", title: "Vendor data: identifiers, codes and contact", meta: [["Primary NAICS", "423840"], ["Formed", "2026, Virginia"]] },
  { path: "/about", kicker: "About", title: "A new firm, deliberately narrow", meta: [["Formed", "2026"], ["Based in", "Virginia"]] },
  { path: "/request-a-quote", kicker: "Request a quote", title: "Send the requirement. Get a written quote.", meta: [["Response", "Within 1 business day"], ["Attach", "RFQ as PDF"]] },
];

const fontUrl = (f) => "file:///" + path.join(root, "public", "fonts", f).replace(/\\/g, "/");
const markUrl = "file:///" + path.join(root, "public", "brand", "nugrowth-mark-on-navy.svg").replace(/\\/g, "/");

function html(p) {
  const long = p.title.length > 34;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:N;src:url("${fontUrl("newsreader-latin-opsz-normal.woff2")}")}
@font-face{font-family:G;src:url("${fontUrl("geist-latin-wght-normal.woff2")}")}
@font-face{font-family:M;src:url("${fontUrl("geist-mono-latin-wght-normal.woff2")}")}
html,body{margin:0;width:1200px;height:630px;background:#1A2D4D;color:#F7F6F2;overflow:hidden}
.p{position:absolute;inset:60px 72px 56px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center;padding-bottom:20px;border-bottom:1px solid #304468}
.brand{display:flex;align-items:center;gap:16px;font:500 22px/1 N;letter-spacing:.11em;text-transform:uppercase}
.brand img{height:46px}
.kicker{font:500 18px/1.2 G;color:#CFAC57}
h1{font:400 ${long ? 66 : 80}px/1.04 N;letter-spacing:-.025em;margin:auto 0 0;max-width:${long ? 17 : 15}ch;font-variation-settings:"opsz" 72}
.row{display:flex;gap:44px;margin-top:36px;padding-top:18px;border-top:2px solid #C6A24E;font:16px/1.3 G;color:#B8C2D4}
.row b{font:500 18px M;color:#F7F6F2;margin-left:10px}
</style></head><body><div class="p">
<div class="top"><div class="brand"><img src="${markUrl}" alt="">Nugrowth Global</div><div class="kicker">${esc(p.kicker)}</div></div>
<h1>${esc(p.title)}</h1>
<div class="row">${p.meta.map(([k, v]) => `<div>${esc(k)}<b>${esc(v)}</b></div>`).join("")}</div>
</div></body></html>`;
}

const tmp = path.join(root, ".og-tmp");
fs.mkdirSync(tmp, { recursive: true });
let n = 0;
for (const p of pages) {
  const slug = slugFor(p.path);
  const src = path.join(tmp, `${slug}.html`);
  fs.writeFileSync(src, html(p));
  const out = path.join(outDir, `${slug}.png`);
  spawnSync(chrome, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--allow-file-access-from-files", "--virtual-time-budget=2000", "--window-size=1200,630",
    `--screenshot=${out}`, "file:///" + src.replace(/\\/g, "/"),
  ], { stdio: "ignore" });
  if (fs.existsSync(out)) n++;
  else console.error("failed:", slug);
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Wrote ${n} of ${pages.length} share images to public/og/`);
