import { build } from "vite";
import { readFileSync as read, writeFileSync, readdirSync } from "node:fs";
const bundle = await build({
  build: {
    write: false,
    assetsInlineLimit: 200000,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
const chunks = bundle.output,
  js = chunks.find((f) => f.type === "chunk").code,
  css = chunks.find((f) => f.fileName.endsWith(".css")).source;
const assets = {};
for (const url of [
  "/cap.svg",
  ...readdirSync("public/assets").map((f) => "/assets/" + f),
]) {
  const mime = {
    mp4: "video/mp4",
    jpg: "image/jpeg",
    webp: "image/webp",
    svg: "image/svg+xml",
  }[url.split(".").pop()];
  assets[url] =
    "data:" + mime + ";base64," + read("public" + url).toString("base64");
}
const head = read("index.html", "utf8").split('<link rel="icon"')[0];
writeFileSync(
  process.argv[2] || "SkillLenden.html",
  head +
    '<link rel="icon" href="' +
    assets["/cap.svg"] +
    '"><style>' +
    css +
    '</style></head><body style="margin:0"><div id="root"></div><script>window.skillAssets=' +
    JSON.stringify(assets) +
    '</script><script type="module">' +
    js.replaceAll("</script", "<\\/script") +
    "</script></body></html>",
);
