// Tells Bing, Yandex and other IndexNow engines that pages changed, so they recrawl within minutes.
// Bing's index feeds ChatGPT search and Copilot. Run after a deploy: `npm run indexnow`
// Submits every URL in the live sitemap. The key file is public/cbc42e7940d20658268f98f2b65b89f7.txt.
const KEY = "cbc42e7940d20658268f98f2b65b89f7";
const HOST = "nugrowthglobal.com";
const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("No URLs found in the live sitemap.");
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs, HTTP ${res.status}`);
if (res.status >= 400) console.log(await res.text());
