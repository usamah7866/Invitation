import { createHash } from "node:crypto";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { invitedEvents } from "./src/march-events.js";

const domain = "https://weddingdawat.online";
const target = new URL("./dist/", import.meta.url);
const assets = new URL("assets/", target);
const variants = ["barat", "walima", "both"];
const stylesheet = await readFile(new URL("./assets/invitation.css", import.meta.url));
const cssVersion = createHash("sha256").update(stylesheet).digest("hex").slice(0, 10);

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function page(kind) {
  const events = invitedEvents(kind);
  const title = escapeHtml(`${events.map((event) => event.title).join(" & ")} Invitation · Ammar & Khaula`);
  const description = escapeHtml(events.map(({ title, day, venue }) =>
    `${title} · ${day} March 2027 · ${venue}`).join(" | "));
  const url = `${domain}/${kind}`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#ffffff">
  <meta name="robots" content="noindex, nofollow">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${domain}/assets/cover.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="/assets/invitation.css?v=${cssVersion}">
</head>
<body>
  <div id="nikkah-card" data-invitation="${kind}"></div>
  <noscript>Please enable JavaScript to open the invitation.</noscript>
  <script type="module" src="/assets/invitation.js"></script>
</body>
</html>
`;
}

await mkdir(assets, { recursive: true });
await Promise.all([
  cp(new URL("./assets/", import.meta.url), assets, { recursive: true }),
  build({
    entryPoints: [fileURLToPath(new URL("./src/main.tsx", import.meta.url))],
    outfile: fileURLToPath(new URL("invitation.js", assets)),
    bundle: true,
    minify: true,
    jsx: "automatic",
    define: { "process.env.NODE_ENV": '"production"' },
    format: "esm",
  }),
  ...variants.map((kind) => writeFile(new URL(`${kind}.html`, target), page(kind))),
  writeFile(new URL("index.html", target), page("both")),
]);
