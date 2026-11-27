// Prints dist/print/capability-statement.html to a text-based PDF with headless Chrome.
// Usage: npm run pdf               -> public/nugrowth-global-capability-statement.pdf
//        npm run pdf -- --out drafts/capability-statement-draft.pdf
// Requires a prior `astro build` (npm run pdf does both). Set CHROME_PATH if Chrome is not found.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const root = path.resolve("dist");
const outArg = process.argv.indexOf("--out");
const out = path.resolve(outArg > -1 ? process.argv[outArg + 1] : "public/nugrowth-global-capability-statement.pdf");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);
const chrome = candidates.find((p) => fs.existsSync(p));
if (!chrome) {
  console.error("Chrome not found. Set CHROME_PATH.");
  process.exit(1);
}

const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file = path.join(root, p);
  if (!path.extname(file)) file += ".html";
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

server.listen(0, "127.0.0.1", () => {
  const { port } = server.address();
  fs.mkdirSync(path.dirname(out), { recursive: true });
  // Async spawn: the server in this process must keep answering Chrome's requests.
  const child = spawn(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=3000",
    `--user-data-dir=${path.resolve(".pdf-chrome-profile")}`,
    `--print-to-pdf=${out}`,
    `http://127.0.0.1:${port}/print/capability-statement`,
  ], { stdio: "ignore" });
  const timer = setTimeout(() => { child.kill(); }, 60000);
  child.on("exit", () => {
    clearTimeout(timer);
    server.close();
    fs.rmSync(path.resolve(".pdf-chrome-profile"), { recursive: true, force: true });
    if (!fs.existsSync(out)) {
      console.error("PDF was not written.");
      process.exit(1);
    }
    console.log(`Wrote ${path.relative(process.cwd(), out)} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
  });
});
