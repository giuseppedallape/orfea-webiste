// The wallpaper section: pick a song, a style and colours; roll the dice; keep the picture.
{
  const root = document.querySelector("[data-studio]");
  if (root) {
    const canvas = root.querySelector("canvas"), frame = root.querySelector(".studio-frame");
    const sizes = { iphone: [1320, 2868], ipad: [2064, 2752], mac: [3840, 2160], ultrawide: [3440, 1440], square: [2160, 2160] };
    const songs = Object.fromEntries(COVERS.map((cover, index) => [cover.id, composeSong(index * 7 + 3)]));
    const varies = new Set(["waves", "aura", "dots", "grooves"]);
    const dice = root.querySelector("[data-dice]"), size = root.querySelector("[data-size]");
    let seed = 0, visible = false, stale = true;

    const state = () => Object.fromEntries(new FormData(root.querySelector("form")));
    const scene = async () => {
      const { song, style, palette } = state(), cover = COVERS.find((c) => c.id === song);
      const { image, pixels } = await loadCover(song);
      return { style, palette, seed, ink: inkFor(palette, cover.pair), song: songs[song], cover: image, pixels, title: cover.title, subtitle: "A song that doesn’t exist" };
    };
    const draw = async () => {
      if (!visible) { stale = true; return; }
      stale = false;
      const { format, style, palette } = state(), [w, h] = sizes[format];
      frame.dataset.format = format;
      frame.dataset.light = palette === "paper";
      frame.style.setProperty("--ratio", w / h);
      dice.disabled = !varies.has(style);
      size.textContent = `${w} × ${h} pixels`;
      const drawn = await scene(), width = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 3));
      canvas.width = width; canvas.height = Math.round(width * h / w);
      paint(canvas, drawn);
    };

    root.addEventListener("change", () => { seed = 0; draw(); });
    dice.addEventListener("click", () => { seed += 1; draw(); });
    root.querySelector("[data-save]").addEventListener("click", async () => {
      const { format, style, song } = state(), big = document.createElement("canvas");
      [big.width, big.height] = sizes[format];
      paint(big, await scene());
      big.toBlob((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `orfea-${song}-${style}-${format}.png`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      }, "image/png");
    });
    onScreen(root, (now) => { visible = now; if (now && stale) draw(); });
    let width = 0;
    new ResizeObserver(() => { if (canvas.clientWidth !== width) { width = canvas.clientWidth; draw(); } }).observe(canvas);
  }

  // Small pictures elsewhere on the page, drawn once: <canvas data-art="ridges" data-cover="ferry">
  for (const canvas of document.querySelectorAll("canvas[data-art]")) {
    let done = false;
    onScreen(canvas, async (now) => {
      if (!now || done) return;
      done = true;
      const { art, cover: id, palette = "cover" } = canvas.dataset, index = COVERS.findIndex((c) => c.id === id);
      const { image, pixels } = await loadCover(id), scale = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * scale; canvas.height = canvas.clientHeight * scale;
      paint(canvas, { style: art, palette, seed: 2, ink: inkFor(palette, COVERS[index].pair), song: composeSong(index * 7 + 3), cover: image, pixels });
    });
  }

  // The great record behind the first screen: Grooves, without a sleeve.
  const record = document.querySelector("canvas.record");
  if (record) {
    const side = Math.min(1500, Math.round(record.clientWidth * Math.min(devicePixelRatio, 2)));
    record.width = record.height = side;
    paint(record, { style: "grooves", bare: true, seed: 0, grooves: 64, focus: [side / 2, side / 2], radius: side * 0.485, ink: inkFor("night", [[0.972, 0.86], [0.03, 0.72]]), song: composeSong(41) });
    onScreen(record, (now) => record.classList.toggle("is-still", !now));
  }
}
