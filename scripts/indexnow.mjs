/**
 * Tells Bing and the other IndexNow engines which pages to recrawl. Google does not use IndexNow.
 * Usage: node scripts/indexnow.mjs https://sandybuns.netlify.app
 */
const site = (process.argv[2] || "https://sandybuns.netlify.app").replace(/\/$/, "");
const key = "68d3f968ceec3df7d4d982462fdf2563"; // Public by design: it must match the file in /public.

const sitemap = await (await fetch(`${site}/sitemap-0.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("No URLs found in the sitemap");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(`IndexNow ${res.status} for ${urlList.length} URLs`, await res.text());
if (!res.ok) process.exit(1);
