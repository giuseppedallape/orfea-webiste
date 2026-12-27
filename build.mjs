// Builds the site into dist/. No framework: pages are functions that return HTML.
//
//   node build.mjs          build everything
//   node build.mjs --list   only say which screenshots are still missing
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "./src/config.mjs";
import { place, prepare, report } from "./screens.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, "src"), out = path.join(root, "dist");

if (process.argv.includes("--list")) { report(); process.exit(); }

await prepare();
await rm(out, { recursive: true, force: true });
await place(out);

await cp(path.join(src, "fonts"), path.join(out, "fonts"), { recursive: true });
await cp(path.join(src, "img"), path.join(out, "img"), { recursive: true });

const { covers } = await import("./src/covers.mjs");
for (const cover of covers) await writeFile(path.join(out, "img", `cover-${cover.id}.svg`), cover.svg);

await cp(path.join(src, "style.css"), path.join(out, "style.css"));
// One plain script, so that the site also works opened from the Finder.
const parts = ["art.js", "studio.js", "equalizer.js", "signal.js", "page.js"];
const code = await Promise.all(parts.map((name) => readFile(path.join(src, "js", name), "utf8")));
await writeFile(path.join(out, "site.js"), `(() => {\n"use strict";\nconst COVERS = ${JSON.stringify(covers)};\n${code.join("\n")}\n})();\n`);

// The privacy policy and support have a folder each, for the short addresses the App Store asks for.
for (const [page, file] of [["index", "index.html"], ["features", "features.html"], ["privacy", "privacy/index.html"], ["support", "support/index.html"]]) {
  const { default: render } = await import(`./src/pages/${page}.mjs`);
  await mkdir(path.dirname(path.join(out, file)), { recursive: true });
  await writeFile(path.join(out, file), render());
}
await writeFile(path.join(out, ".nojekyll"), "");
if (site.url) {
  await writeFile(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
  await writeFile(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["", "features.html", "support/", "privacy/"].map((page) => `<url><loc>${site.url}/${page}</loc></url>`).join("")}</urlset>\n`);
}
console.log("Built dist/.");
report();
