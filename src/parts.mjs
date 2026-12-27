// What the pages share: frame, menu, icons, device frames.
import { existsSync } from "node:fs";
import { shots } from "./shots.mjs";
import { site } from "./config.mjs";

export const esc = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
export const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;

const line = (name, body) => `<symbol id="i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${body}</symbol>`;
const sprite = `<svg width="0" height="0" class="sprite" aria-hidden="true">
<symbol id="i-github" viewBox="0 0 16 16"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></symbol>
${line("note", '<path d="M9 18V6l11-3v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="15" r="3"/>')}
${line("branch", '<circle cx="6" cy="5" r="2.4"/><circle cx="6" cy="19" r="2.4"/><circle cx="18" cy="8" r="2.4"/><path d="M6 7.400v9.200M18 10.400c0 4-6 3.600-11 6"/>')}
${line("check", '<circle cx="12" cy="12" r="9"/><path d="M8 12.300l2.800 2.700L16 9.500"/>')}
${line("tick", '<path d="M5 12.500l4.500 4.500L19 7.500"/>')}
${line("info", '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.600v.1"/>')}
${line("speaker", '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4 4 0 0 1 0 6M18.300 6.500a8 8 0 0 1 0 11"/>')}
${line("sliders", '<path d="M6 4v7M6 15v5M12 4v3M12 11v9M18 4v9M18 17v3"/><circle cx="6" cy="13" r="2"/><circle cx="12" cy="9" r="2"/><circle cx="18" cy="15" r="2"/>')}
${line("wave", '<path d="M3 12h2.500l2.500-7 4 14 3.500-10 1.700 3H21"/>')}
${line("headphones", '<path d="M4 16v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.500" height="6.500" rx="2"/><rect x="16.500" y="14" width="4.500" height="6.500" rx="2"/>')}
${line("cable", '<path d="M9 3v4M15 3v4M6.500 7h11v4a5.500 5.500 0 0 1-11 0zM12 16.500V21"/>')}
${line("menu", '<path d="M4 8h16M4 16h16"/>')}
${line("close", '<path d="M6 6l12 12M18 6L6 18"/>')}
${line("dice", '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9v.1M15 9v.1M12 12v.1M9 15v.1M15 15v.1" stroke-width="2.600"/>')}
${line("save", '<path d="M12 4v11M7.500 11l4.500 4.500L16.500 11M5 20h14"/>')}
${line("arrow", '<path d="M5 12h14M13 6l6 6-6 6"/>')}
${line("search", '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4 4"/>')}
</svg>`;

/// A screenshot in its device, or a labelled space for it until it's delivered.
export function shot(id, { sizes = "300px", eager = false, caption = "", className = "" } = {}) {
  const { device, name, alt, width, height, sources, movie } = shots[id];
  let screen;
  if (sources) {
    const load = eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
    const set = (format) => `srcset="${sources.map((s) => `${s[format]} ${s.width}w`).join(", ")}" sizes="${sizes}"`;
    const image = `<picture><source type="image/avif" ${set("avif")}><img src="${sources.at(-2)?.webp ?? sources[0].webp}" ${set("webp")} width="${width}" height="${height}" alt="${esc(alt)}" ${load}></picture>`;
    screen = movie ? `<video src="${movie}" poster="${sources.at(-1).webp}" autoplay muted loop playsinline aria-label="${esc(alt)}"></video>` : image;
  } else {
    screen = `<span class="empty" role="img" aria-label="${esc(alt)}"><b>${id}</b><span>${esc(name)}</span></span>`;
  }
  const frame = `<span class="device ${device}"><span class="screen">${screen}</span></span>`;
  return `<figure class="shot ${className}">${frame}${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
}

export const cover = (id, size = 120) => `<img class="cover" src="img/cover-${id}.svg" width="${size}" height="${size}" alt="" loading="lazy">`;

const sections = [["why", "Why"], ["sound", "Sound"], ["equalizer", "Equalizer"], ["player", "Player"], ["home", "Home and library"], ["studio", "Wallpapers"], ["devices", "Devices"], ["servers", "Servers"], ["privacy", "Privacy"], ["questions", "Questions"]];

/// `up` is "../" for a page in a folder of its own, such as privacy/.
export function page({ title, description, file, body, home = "", up = "" }) {
  const links = sections.map(([id, name]) => `<a href="${home}#${id}">${name}</a>`).join("");
  const address = site.url ? `<link rel="canonical" href="${site.url}/${file === "index.html" ? "" : file}">
<meta property="og:url" content="${site.url}/${file === "index.html" ? "" : file}">${existsSync(new URL("./img/share.png", import.meta.url)) ? `
<meta property="og:image" content="${site.url}/img/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Orfea on iPhone and Mac: a native music player for Plex, Jellyfin and Navidrome">
<meta name="twitter:card" content="summary_large_image">` : ""}` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Orfea">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
${address}
<meta name="theme-color" content="#0e0a0b">
<meta name="color-scheme" content="dark">
<link rel="icon" href="${up}img/icon.svg" type="image/svg+xml">
<link rel="icon" href="${up}img/apple-touch-icon.png" sizes="180x180" type="image/png">
<link rel="apple-touch-icon" href="${up}img/apple-touch-icon.png">
<link rel="preload" href="${up}fonts/mona-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}style.css">
<script src="${up}site.js" defer></script>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
${sprite}
<header class="top">
  <a class="brand" href="${home || "#top"}"><img src="${up}img/icon.svg" width="34" height="34" alt="">Orfea</a>
  <nav aria-label="Sections">${links}</nav>
  <a class="button small quiet top-github" href="${site.github}">${icon("github")}GitHub</a>
  <button class="menu-button" popovertarget="menu" aria-label="Open the menu">${icon("menu")}</button>
</header>
<div id="menu" popover>
  <button class="menu-button" popovertarget="menu" popovertargetaction="hide" aria-label="Close the menu">${icon("close")}</button>
  <nav aria-label="Menu">${links}<a href="${up}features.html">Every feature</a><a href="${up}support/">Support</a><a href="${site.github}">GitHub</a></nav>
</div>
${body}
<footer class="wrap">
  <a class="brand" href="${home || "#top"}"><img src="${up}img/icon.svg" width="34" height="34" alt="">Orfea</a>
  <nav aria-label="Footer"><a href="${up}features.html">Every feature</a><a href="${up}support/">Support</a><a href="${up}privacy/">Privacy policy</a><a href="${site.github}">Source code</a><a href="${site.github}/blob/main/LICENSE">License (GPLv3)</a></nav>
  <p>Orfea is an independent project. It isn’t affiliated with or endorsed by Apple Inc., Plex Inc., Jellyfin or Navidrome; their names are trademarks of their owners and only say what Orfea works with. Orfea contains no music and sells none.</p>
  <p>© 2026 Giuseppe Dallapé. Free software under the GNU General Public License, version 3.</p>
</footer>
</body>
</html>
`;
}
