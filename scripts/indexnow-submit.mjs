const host = process.env.INDEXNOW_HOST?.trim() || "abilenerigging.com";
const key = process.env.INDEXNOW_KEY?.trim() || "db7b9008a62f4fa7f195258abb84b424";
const sitemapUrl = process.env.INDEXNOW_SITEMAP?.trim() || `https://${host}/sitemap.xml`;
const endpoint = process.env.INDEXNOW_ENDPOINT?.trim() || "https://api.indexnow.org/indexnow";
const keyLocation = process.env.INDEXNOW_KEY_LOCATION?.trim() || `https://${host}/${key}.txt`;

const sitemapResponse = await fetch(sitemapUrl);
if (!sitemapResponse.ok) {
  console.error(`indexnow: sitemap fetch failed ${sitemapResponse.status} ${sitemapUrl}`);
  process.exit(1);
}

const sitemapXml = await sitemapResponse.text();
const urlList = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1].trim());
if (urlList.length === 0) {
  console.error("indexnow: sitemap contained no URLs");
  process.exit(1);
}

const payload = {
  host,
  key,
  keyLocation,
  urlList,
};

const response = await fetch(endpoint, {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

const body = await response.text();
console.log(`indexnow: submitted ${urlList.length} URLs`);
console.log(`indexnow: endpoint ${endpoint}`);
console.log(`indexnow: status ${response.status}`);
if (body) console.log(`indexnow: body ${body}`);

if (response.status !== 200 && response.status !== 202) {
  process.exit(1);
}
