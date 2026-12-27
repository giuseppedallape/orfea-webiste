// Orfea's Wallpaper Studio, redrawn for the browser: the same styles, ramps and
// proportions as StudioArt.swift and StudioOptions.swift in the app.

const calm = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (value, low = 0, high = 1) => Math.min(Math.max(value, low), high);

const hsb = (hue, saturation, brightness) => {
  const h = (hue - Math.floor(hue)) * 6, s = clamp(saturation), b = clamp(brightness);
  const channel = (n) => { const k = (n + h) % 6; return b - b * s * Math.max(0, Math.min(k, 4 - k, 1)); };
  return [channel(5), channel(3), channel(1)];
};
const mix = (a, b, amount) => a.map((value, i) => value + (b[i] - value) * amount);
const css = (rgb, alpha = 1) => `rgba(${rgb.map((v) => Math.round(clamp(v) * 255)).join(",")},${alpha})`;

/// A background and a ramp from quiet to loud, from a cover's two hues.
function inkFor(palette, [[h1, s1], [h2, s2]]) {
  const inks = {
    cover: () => {
      const background = hsb(h1, s1 * 0.85, 0.13);
      return { background, ramp: [background, hsb(h1, s1, 0.42), hsb(h1, s1 * 0.95, 0.85), hsb(h2, s2 * 0.85, 0.98), hsb(h2, s2 * 0.2, 1)], text: [1, 1, 1] };
    },
    night: () => ({ background: [0, 0, 0], ramp: [[0, 0, 0], hsb(h1, s1, 0.3), hsb(h1, s1, 0.75), hsb(h2, s2 * 0.9, 0.95), hsb(h2, s2 * 0.25, 1)], text: [1, 1, 1] }),
    paper: () => {
      const background = hsb(h1, Math.min(s1, 0.5) * 0.12, 0.96);
      return { background, ramp: [background, hsb(h2, s2 * 0.35, 0.92), hsb(h2, s2 * 0.8, 0.82), hsb(h1, s1, 0.55), hsb(h1, s1, 0.22)], text: hsb(h1, s1 * 0.7, 0.16), isLight: true };
    },
    mono: () => ({ background: [0.02, 0.02, 0.02], ramp: [[0.02, 0.02, 0.02], hsb(0, 0, 0.25), hsb(0, 0, 0.55), hsb(0, 0, 0.85), [1, 1, 1]], text: [1, 1, 1] }),
  };
  const ink = inks[palette]();
  ink.at = (value) => {
    const at = clamp(value) * (ink.ramp.length - 1), index = Math.min(Math.floor(at), ink.ramp.length - 2);
    return mix(ink.ramp[index], ink.ramp[index + 1], at - index);
  };
  return ink;
}

/// Random numbers that come out the same for the same seed.
function seeded(seed) {
  let state = (seed * 0x9e3779b9 + 0x12345678) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let z = state;
    z = Math.imul(z ^ (z >>> 15), z | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}

/// A made-up song: its loudness from start to end, and its spectrogram.
function composeSong(seed) {
  const random = seeded(seed), columns = 300, bands = 72;
  const parts = [], shape = [0.25, 0.5, 0.82, 0.55, 0.9, 0.35, 0.95, 0.3];
  for (const level of shape) parts.push(clamp(level + (random() - 0.5) * 0.25, 0.12, 1));
  const beat = 5 + Math.floor(random() * 4);
  const levels = Array.from({ length: 400 }, (_, i) => {
    const at = i / 400 * parts.length, index = Math.min(Math.floor(at), parts.length - 1);
    const from = parts[Math.max(index - (at - index < 0.12 ? 1 : 0), 0)], to = parts[index];
    const base = from + (to - from) * clamp((at - index) / 0.12);
    const fade = Math.min(1, i / 14, (400 - i) / 24);
    return clamp(base * fade * (0.62 + 0.38 * Math.abs(Math.sin(i * Math.PI / beat))) + (random() - 0.5) * 0.12, 0.03, 1);
  });
  const notes = Array.from({ length: 7 }, () => 6 + random() * 40);
  const print = new Float32Array(columns * bands);
  for (let column = 0; column < columns; column++) {
    const level = levels[Math.floor(column / columns * 400)];
    const chord = Math.floor(column / (columns / 16));
    for (let band = 0; band < bands; band++) {
      const slope = Math.pow(1 - band / bands, 1.5);
      let value = slope * (0.35 + 0.65 * Math.abs(Math.sin(column * Math.PI / beat))) * (band < 10 ? 1 : 0.55);
      for (let k = 0; k < 3; k++) {
        const note = notes[(chord * (k + 2) + k) % notes.length] * (1 + k * 0.42);
        value += 0.75 * Math.exp(-Math.pow((band - note) / 1.5, 2)) * (0.6 + 0.4 * random());
      }
      print[column * bands + band] = clamp((value + (random() - 0.4) * 0.16) * level);
    }
  }
  return { levels, print, columns, bands };
}

const resample = (values, count) => Array.from({ length: count }, (_, index) => {
  if (values.length >= count) {
    const start = Math.floor(index * values.length / count), end = Math.max(Math.floor((index + 1) * values.length / count), start + 1);
    let sum = 0;
    for (let i = start; i < end; i++) sum += values[i];
    return sum / (end - start);
  }
  const at = index / (count - 1) * (values.length - 1), low = Math.min(Math.floor(at), values.length - 2);
  return values[low] + (values[low + 1] - values[low]) * (at - low);
});

function smoothPath(points, close) {
  const path = new Path2D();
  path.moveTo(...points[0]);
  for (let i = 0; i < points.length - 1; i++) {
    const before = points[Math.max(i - 1, 0)], a = points[i], b = points[i + 1], after = points[Math.min(i + 2, points.length - 1)];
    path.bezierCurveTo(a[0] + (b[0] - before[0]) / 6, a[1] + (b[1] - before[1]) / 6, b[0] - (after[0] - a[0]) / 6, b[1] - (after[1] - a[1]) / 6, b[0], b[1]);
  }
  if (close) path.closePath();
  return path;
}

const circlePath = (x, y, r) => { const path = new Path2D(); path.arc(x, y, r, 0, Math.PI * 2); return path; };

/// Draws one picture. `scene`: { style, ink, song, seed, cover, pixels, title, subtitle, focus }
function paint(canvas, scene) {
  const context = canvas.getContext("2d"), { width, height } = canvas;
  const { ink, song, seed = 0 } = scene;
  const u = Math.min(width, height) / 100, isTall = height > width * 1.6, isWide = width > height * 1.2;
  const focus = scene.focus ?? [width / 2, height * (isTall ? 0.55 : 0.5)];
  const random = seeded(seed + 11);

  const glow = (x, y, radius, tone, opacity) => {
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
    for (let step = 0; step <= 10; step++) gradient.addColorStop(step / 10, css(ink.at(tone), opacity * Math.pow(Math.cos(step / 10 * Math.PI / 2), 2)));
    context.fillStyle = gradient;
    context.fill(circlePath(x, y, radius));
  };

  const styles = {
    spectrum() {
      const { print, columns, bands } = song, across = bands * 2;
      const image = new ImageData(across, columns);
      for (let column = 0; column < columns; column++) for (let band = 0; band < bands; band++) {
        const rgb = ink.at(Math.pow(clamp(print[column * bands + band] * 1.25), 1.35));
        // Bass on the axis, treble towards both edges; the song climbs.
        for (const x of [bands + band, bands - 1 - band]) {
          const at = ((columns - 1 - column) * across + x) * 4;
          for (let i = 0; i < 3; i++) image.data[at + i] = rgb[i] * 255;
          image.data[at + 3] = 255;
        }
      }
      const small = document.createElement("canvas");
      small.width = across; small.height = columns;
      small.getContext("2d").putImageData(image, 0, 0);
      context.imageSmoothingQuality = "high";
      context.save();
      if (isWide) { context.translate(width, 0); context.rotate(Math.PI / 2); context.drawImage(small, 0, 0, height, width); }
      else context.drawImage(small, 0, 0, width, height);
      context.restore();
    },

    ridges() {
      const { print, columns, bands } = song, lines = isTall ? 46 : 34, points = 110;
      const top = height * (isTall ? 0.36 : 0.22), bottom = height * (isTall ? 0.8 : 0.86), gap = (bottom - top) / (lines - 1);
      const inset = width * (isWide ? 0.16 : 0.07), room = width - inset * 2, kernel = [0.1, 0.22, 0.36, 0.22, 0.1];
      for (let line = 0; line < lines; line++) {
        const first = Math.floor(line * columns / lines), last = Math.max(Math.floor((line + 1) * columns / lines), first + 1);
        const heights = Array.from({ length: points }, (_, index) => {
          const across = Math.abs(index / (points - 1) * 2 - 1), band = across * (bands - 1) * 0.92;
          const low = Math.min(Math.floor(band), bands - 2), part = band - low;
          let sum = 0;
          for (let column = first; column < last; column++) {
            const a = print[column * bands + low], b = print[column * bands + low + 1];
            sum += a + (b - a) * part;
          }
          return Math.pow(clamp(sum / (last - first) * 1.25), 1.5) * (1 - Math.pow(across, 3));
        });
        const y = top + line * gap;
        const spots = heights.map((_, index) => {
          const soft = kernel.reduce((sum, weight, k) => sum + weight * heights[clamp(index + k - 2, 0, points - 1)], 0);
          return [inset + room * index / (points - 1), y - soft * gap * 6.5];
        });
        const path = smoothPath(spots), solid = new Path2D(path);
        solid.lineTo(inset + room, y + gap * 1.2);
        solid.lineTo(inset, y + gap * 1.2);
        solid.closePath();
        context.fillStyle = css(ink.background);
        context.fill(solid);
        context.strokeStyle = css(ink.at(0.5 + 0.45 * line / (lines - 1)));
        context.lineWidth = Math.max(u * 0.42, 0.5);
        context.lineCap = context.lineJoin = "round";
        context.stroke(path);
      }
    },

    grooves() {
      const [x, y] = focus, turn = seed === 0 ? -Math.PI / 2 : random() * Math.PI * 2;
      const outer = scene.radius ?? (isWide ? height * 0.47 : width * 0.47), label = outer * 0.36;
      const grooves = scene.grooves ?? 58, gap = (outer - label * 1.12) / grooves, steps = 360;
      if (!scene.bare) {
        glow(x, y, outer * 1.5, 0.45, 0.5);
        context.fillStyle = css(mix(ink.background, ink.isLight ? [1, 1, 1] : [0, 0, 0], 0.45));
        context.fill(circlePath(x, y, outer + gap * 1.5));
      }
      for (let groove = 0; groove < grooves; groove++) {
        const part = groove / grooves, radius = outer - groove * gap, points = [];
        let loud = 0;
        for (let step = 0; step <= steps; step++) {
          const round = step / steps, level = song.levels[Math.min(Math.floor(clamp(part + round / grooves) * 399), 399)];
          const edge = Math.min(round, 1 - round), ease = edge < 0.02 ? edge / 0.02 : 1;
          loud += level;
          const r = radius + Math.sin(step * 1.05 + groove) * level * level * ease * gap * 0.75, angle = turn + round * 2 * Math.PI;
          points.push([x + Math.cos(angle) * r, y + Math.sin(angle) * r]);
        }
        context.strokeStyle = css(ink.at(0.3 + 0.65 * loud / steps), 0.9);
        context.lineWidth = Math.max(gap * 0.34, 0.3);
        context.stroke(smoothPath(points, true));
      }
      if (scene.cover && !scene.bare) {
        context.save();
        context.clip(circlePath(x, y, label));
        context.drawImage(scene.cover, x - label, y - label, label * 2, label * 2);
        context.restore();
      }
      if (scene.bare) return;
      context.strokeStyle = css(ink.background, 0.6);
      context.lineWidth = u * 0.5;
      context.stroke(circlePath(x, y, label));
      context.fillStyle = css(ink.background);
      context.fill(circlePath(x, y, label * 0.07));
    },

    bars() {
      const count = isWide ? 110 : 84, levels = resample(song.levels, count);
      const length = isWide ? width * 0.86 : height * (isTall ? 0.52 : 0.76);
      const start = isWide ? width * 0.07 : height * (isTall ? 0.3 : 0.1);
      const reach = isWide ? height * 0.34 : width * 0.38, step = length / count, thickness = step * 0.62;
      glow(focus[0], focus[1], Math.max(reach * 1.9, length * 0.45), 0.4, 0.55);
      levels.forEach((level, index) => {
        const half = Math.max(reach * Math.pow(level, 1.25), thickness / 2), along = start + index * step, path = new Path2D();
        if (isWide) path.roundRect(along, height / 2 - half, thickness, half * 2, thickness / 2);
        else path.roundRect(width / 2 - half, along, half * 2, thickness, thickness / 2);
        context.fillStyle = css(ink.at(0.42 + 0.3 * (index + 0.5) / count + 0.28 * level));
        context.fill(path);
      });
    },

    waves() {
      glow(width * (0.2 + random() * 0.6), height * 0.3, Math.max(width, height) * 0.6, 0.5, 0.6);
      const layers = 9, points = 14, all = resample(song.levels, points * layers);
      for (let layer = 0; layer < layers; layer++) {
        const part = layer / (layers - 1), stretch = all.slice(layer * points, (layer + 1) * points);
        const low = Math.min(...stretch), high = Math.max(...stretch), phase = random() * Math.PI * 2;
        const base = height * (isTall ? 0.36 + 0.5 * part : 0.22 + 0.6 * part), swing = height * (isTall ? 0.1 : 0.17);
        const path = smoothPath(stretch.map((value, index) => {
          const tall = 0.25 + 0.75 * (value - low) / Math.max(high - low, 0.12), drift = Math.sin(index * 0.75 + phase) * 0.45;
          return [width * (index / (points - 1) * 1.1 - 0.05), base - swing * (tall * 0.75 + drift)];
        }));
        path.lineTo(width * 1.05, height);
        path.lineTo(-width * 0.05, height);
        path.closePath();
        const tone = 0.95 - 0.8 * part, gradient = context.createLinearGradient(0, base - swing, width * 0.3, base + swing * 2.4);
        gradient.addColorStop(0, css(ink.at(tone), 0.85));
        gradient.addColorStop(1, css(ink.at(Math.max(tone - 0.28, 0)), 0.95));
        context.fillStyle = gradient;
        context.fill(path);
      }
    },

    aura() {
      const long = Math.max(width, height);
      for (const tone of [0.3, 0.55, 0.75, 0.45, 0.68, 0.25, 0.6, 0.82, 0.5]) {
        glow(width * (random() * 1.2 - 0.1), height * (random() * 1.1 - 0.05), long * (0.28 + random() * 0.27), tone, 0.85);
      }
    },

    dots() {
      if (!scene.pixels) return;
      const kind = seed % 3, across = isWide ? 92 : 46, cell = width / across, down = Math.ceil(height / cell), side = Math.max(width, height);
      for (let row = 0; row <= down; row++) for (let column = 0; column <= across; column++) {
        const x = (column + 0.5) * cell + (kind === 0 && row % 2 ? cell / 2 : 0) - cell / 2, y = (row + 0.5) * cell;
        const pixel = scene.pixels((x - width / 2) / side + 0.5, (y - height / 2) / side + 0.5);
        const light = Math.pow(0.2126 * pixel[0] + 0.7152 * pixel[1] + 0.0722 * pixel[2], 0.75);
        const amount = ink.isLight ? 1 - light : light, radius = cell * (0.1 + 0.42 * amount);
        context.fillStyle = css(scene.palette === "cover" ? mix(pixel, [1, 1, 1], 0.08) : ink.at(0.25 + 0.75 * amount));
        if (kind === 0) context.fill(circlePath(x, y, radius));
        else if (kind === 1) { const path = new Path2D(); path.roundRect(x - radius, y - radius, radius * 2, radius * 2, radius * 0.28); context.fill(path); }
        else { const r = radius * 1.25; context.beginPath(); context.moveTo(x, y - r); context.lineTo(x + r, y); context.lineTo(x, y + r); context.lineTo(x - r, y); context.fill(); }
      }
    },
  };

  context.clearRect(0, 0, width, height);
  if (!scene.bare) { context.fillStyle = css(ink.background); context.fillRect(0, 0, width, height); }
  styles[scene.style]();
  if (scene.bare) return;
  grain(context, width, height, ink.isLight ? 0.1 : 0.16);
  if (scene.title) {
    const shaded = scene.style !== "aura" && scene.style !== "grooves";
    if (shaded) {
      const tall = height * 0.34, fade = context.createLinearGradient(0, height - tall, 0, height * 0.95);
      fade.addColorStop(0, css(ink.background, 0));
      fade.addColorStop(1, css(ink.background, 0.85));
      context.fillStyle = fade;
      context.fillRect(0, height - tall, width, tall);
    }
    const bottom = height * (isTall ? 0.885 : 0.94), left = width * (isWide ? 0.05 : 0.1);
    const small = u * (isTall ? 3.7 : 2.6), large = u * (isTall ? 5.4 : 4);
    const face = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif';
    context.fillStyle = css(ink.text);
    context.font = `700 ${large}px ${face}`;
    context.fillText(scene.title, left, bottom - small * 1.75);
    context.fillStyle = css(ink.text, 0.72);
    context.font = `500 ${small}px ${face}`;
    context.fillText(scene.subtitle, left, bottom - small * 0.3);
  }
}

/// A breath of film grain: it keeps the gradients from showing bands.
let noise;
function grain(context, width, height, opacity) {
  if (!noise) {
    const random = seeded(99);
    noise = document.createElement("canvas");
    noise.width = noise.height = 256;
    const image = new ImageData(256, 256);
    for (let i = 0; i < 65536; i++) { const v = random() * 255; image.data.set([v, v, v, 255], i * 4); }
    noise.getContext("2d").putImageData(image, 0, 0);
  }
  context.save();
  context.globalCompositeOperation = "overlay";
  context.globalAlpha = opacity;
  context.fillStyle = context.createPattern(noise, "repeat");
  context.fillRect(0, 0, width, height);
  context.restore();
}

/// The sleeve as a picture, and as a small grid of colours. Data addresses, so that the
/// canvas can always be saved.
const loaded = {};
function loadCover(id) {
  return loaded[id] ??= new Promise((resolve) => {
    const { svg } = COVERS.find((cover) => cover.id === id), image = new Image();
    image.onload = () => {
      const side = 72, grid = document.createElement("canvas");
      grid.width = grid.height = side;
      const context = grid.getContext("2d", { willReadFrequently: true });
      context.drawImage(image, 0, 0, side, side);
      const { data } = context.getImageData(0, 0, side, side);
      const pixels = (x, y) => {
        const at = (clamp(Math.floor(y * side), 0, side - 1) * side + clamp(Math.floor(x * side), 0, side - 1)) * 4;
        return [data[at] / 255, data[at + 1] / 255, data[at + 2] / 255];
      };
      resolve({ image, pixels });
    };
    image.src = "data:image/svg+xml," + encodeURIComponent(svg);
  });
}

/// Tells when an element comes on screen and leaves it: nothing is drawn unseen.
function onScreen(element, change) {
  new IntersectionObserver((entries) => change(entries.at(-1).isIntersecting), { rootMargin: "120px" }).observe(element);
}
