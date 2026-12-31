import assert from "node:assert/strict";
import { request } from "node:http";
import { readdirSync } from "node:fs";
import sharp from "sharp";

const { BIND_ADDRESS, ALLOWED_HOSTS, PORT } = process.env;
const hosts = ALLOWED_HOSTS.split(",").map((h) => h.trim());
function get(path, expected = 200, host = hosts[0]) {
  return new Promise((resolve, reject) => {
    request(
      { hostname: BIND_ADDRESS, port: PORT, path, headers: { Host: host } },
      (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () =>
          res.statusCode === expected
            ? resolve(body)
            : reject(Error(host + path + " returned " + res.statusCode)),
        );
      },
    )
      .on("error", reject)
      .end();
  });
}
for (const host of hosts) await get("/", 200, host);
await get("/", 403, "unlisted.invalid");
for (const path of ["/index.html", "/toppers.html", "/toppers1.html", "/about-us.html"])
  await get(path, 308);
await get("/missing-page", 404);
const sitemap = await get("/sitemap.xml");
assert.match(await get("/robots.txt"), /sitemap\.xml/);
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
const descriptions = new Set(),
  links = new Set(),
  images = new Set();
async function pool(values, fn) {
  let next = 0;
  await Promise.all(
    Array.from({ length: 5 }, async () => {
      while (next < values.length) await fn(values[next++]);
    }),
  );
}
await pool(paths, async (path) => {
  const html = await get(path);
  assert.match(html, /<title>.+?<\/title>/);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  assert.ok(html.includes('property="og:image"'), path);
  const canonical = html.match(/rel="canonical" href="(.+?)"/)?.[1];
  assert.equal(new URL(canonical).pathname, path);
  const desc = html.match(/name="description" content="(.+?)"/)?.[1];
  assert(desc && !descriptions.has(desc), path + " needs a unique description");
  descriptions.add(desc);
  for (const [, p] of html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)) links.add(p);
  for (const [, id] of html.matchAll(/(?:%2F|\/)media(?:%2F|\/)(\d+\.webp)/gi))
    images.add(id);
});
for (const path of links)
  assert(paths.includes(path) || path.startsWith("/media/"), path);
const files = readdirSync("public/media");
for (const img of images) assert(files.includes(img), img);
await pool(files, async (file) => {
  const meta = await sharp("public/media/" + file).metadata();
  assert(meta.width && meta.height, file);
});
console.log(
  paths.length,
  "canonical pages verified with unique descriptions,",
  files.length,
  "valid images. Navigation, redirects and host checks passed.",
);
