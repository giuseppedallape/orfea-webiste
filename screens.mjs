// Prepares the pictures the site serves. The originals sit in screens/, which stays out of the
// repository; what comes out of here goes to images/, which is committed. So the site can be
// built anywhere, in a container too, without the originals, sharp or ffmpeg.
import { createHash } from "node:crypto";
import { cp, mkdir, mkdtemp, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { shots } from "./src/shots.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, "src"), inbox = path.join(root, "screens"), store = path.join(root, "images");
const ledger = path.join(store, "manifest.json");

const files = existsSync(inbox) ? await readdir(inbox) : [];
const find = (id, kinds) => files.find((f) => new RegExp(`^${id}(?!\\d).*\\.(${kinds})$`, "i").test(f));
const picture = (id) => find(id, "png|jpe?g|webp|heic|tiff?");
const movie = (id) => find(id, "mp4|mov");

/// What images/ holds: for each entry, the files and a stamp of all they were made from.
export const done = existsSync(ledger) ? JSON.parse(await readFile(ledger, "utf8")) : {};
export const ids = Object.keys(shots).sort();

export function report() {
  const missing = ids.filter((id) => !done[id] && !picture(id));
  console.log(`Screenshots: ${ids.length - missing.length} of ${ids.length} delivered.`);
  if (missing.length) console.log("Missing: " + missing.map((id) => `${id} ${shots[id].device} · ${shots[id].name}`).join("\n         "));
}

/// The widths worth making for each device, from how large the page shows it: 640 fills the
/// paired phones at three pixels per point, 820 the phones in a rail.
const widths = {
  iphone: [360, 640, 820, 1080], "iphone-landscape": [720, 1200, 1800], ipad: [720, 1160, 1700, 2400],
  mac: [720, 1160, 1700, 2360], mini: [360, 600], watch: [240, 416],
};
const formats = { avif: { quality: 62, effort: 4 }, webp: { quality: 82, smartSubsample: true } };

/// Changes when the original, its retouch or the settings above do.
export async function stampOf(id) {
  const shot = shots[id], hash = createHash("sha1");
  hash.update(JSON.stringify([widths[shot.device], formats, shot.retouch]));
  for (const file of [picture(id), movie(id)]) if (file) hash.update(await readFile(path.join(inbox, file)));
  if (shot.retouch?.overlay) hash.update(await readFile(path.join(src, "retouch", shot.retouch.overlay)));
  return hash.digest("hex").slice(0, 8);
}

/// Hides bits of the system that crept into a delivered picture: clean background copied over
/// them, then a transparent picture from src/retouch laid on top, if any. It only touches the
/// exact file it was written for: a new one is left alone.
async function clean(sharp, input, size, retouch) {
  if (retouch?.bytes !== size) return input;
  const patches = await Promise.all(retouch.copies.map(async ({ from: [left, top, width, height], to, stretch }) => ({
    input: await sharp(input).extract({ left, top, width, height }).resize(...(stretch ?? [width, height]), { fit: "fill" }).png().toBuffer(),
    left: to[0], top: to[1],
  })));
  if (retouch.overlay) patches.push({ input: path.join(src, "retouch", retouch.overlay), left: 0, top: 0 });
  return sharp(input).composite(patches).keepIccProfile().png({ compressionLevel: 1 }).toBuffer();
}

async function make(id, stamp, temporary) {
  const { default: sharp } = await import("sharp");
  const { device, retouch } = shots[id], file = picture(id);
  let input = await readFile(path.join(inbox, file));
  const size = input.length;
  if (/\.(heic|tiff?)$/i.test(file)) {
    const png = path.join(temporary, `${id}.png`);
    execFileSync("sips", ["-s", "format", "png", path.join(inbox, file), "--out", png], { stdio: "ignore" });
    input = await readFile(png);
  }
  const { width, height } = await sharp(input).metadata();
  const entry = { stamp, width, height, sources: [] };
  const source = await clean(sharp, input, size, retouch);
  for (const w of [...new Set(widths[device].map((w) => Math.min(w, width)))]) {
    const urls = { width: w };
    for (const [format, options] of Object.entries(formats)) {
      // The stamp in the name lets browsers keep a picture for good.
      urls[format] = `${id}-${w}-${stamp}.${format}`;
      // Mac windows are Display P3: converted to sRGB so that they look right everywhere.
      await sharp(source).rotate().resize({ width: w }).toColourspace("srgb").toFormat(format, options).toFile(path.join(temporary, urls[format]));
    }
    entry.sources.push(urls);
  }
  if (movie(id)) {
    entry.movie = `${id}-${stamp}.mp4`;
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(inbox, movie(id)), "-an", "-vf", "scale='min(1080,iw)':-2,fps=30",
      "-c:v", "libx264", "-crf", "24", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(temporary, entry.movie)]);
  }
  return entry;
}

const filesOf = (entry) => [...entry.sources.flatMap(({ avif, webp }) => [avif, webp]), entry.movie].filter(Boolean);

/// Brings images/ up to date with the originals, redoing only what changed.
export async function prepare() {
  await mkdir(store, { recursive: true });
  const temporary = await mkdtemp(path.join(os.tmpdir(), "orfea-"));
  const queue = ids.filter(picture);
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const id = queue.shift(), stamp = await stampOf(id);
      if (done[id]?.stamp === stamp) continue;
      const entry = await make(id, stamp, temporary);
      const fresh = filesOf(entry), old = done[id] ? filesOf(done[id]).filter((name) => !fresh.includes(name)) : [];
      for (const name of fresh) await cp(path.join(temporary, name), path.join(store, name));
      for (const name of old) await rm(path.join(store, name), { force: true });
      done[id] = entry;
    }
  }));
  await rm(temporary, { recursive: true, force: true });
  await save();
}

export async function save() {
  const sorted = Object.fromEntries(Object.keys(done).sort().map((id) => [id, done[id]]));
  await writeFile(`${ledger}.part`, JSON.stringify(sorted, null, 1) + "\n");
  await rename(`${ledger}.part`, ledger);
}

/// Puts the pictures in the built site and tells each shot where its own are.
export async function place(out) {
  await mkdir(path.join(out, "screens"), { recursive: true });
  for (const id of ids) {
    if (!done[id]) continue;
    for (const name of filesOf(done[id])) await cp(path.join(store, name), path.join(out, "screens", name));
    const { width, height, sources, movie } = done[id];
    Object.assign(shots[id], { width, height, movie: movie && `screens/${movie}`,
      sources: sources.map(({ width, avif, webp }) => ({ width, avif: `screens/${avif}`, webp: `screens/${webp}` })) });
  }
}
