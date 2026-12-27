// The equalizer: ten bands to drag over the spectrum, and a sound of its own for each
// device. The curve is the one the filters really make, not a line through the points.
{
  const root = document.querySelector("[data-equalizer]");
  if (root) {
    const frequencies = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000], reach = 12;
    const presets = JSON.parse(root.querySelector("script").textContent);
    const canvas = root.querySelector("canvas"), context = canvas.getContext("2d");
    const handles = [...root.querySelectorAll("[role=slider]")];
    const level = root.querySelector("[data-level]"), chips = root.querySelector("[data-presets]");
    // What each device remembers.
    const devices = {};
    for (const input of root.querySelectorAll("[name=device]")) devices[input.value] = { name: input.dataset.preset, gains: [...presets[input.dataset.preset]] };
    let current = devices[root.querySelector("[name=device]:checked").value];
    let shown = [...current.gains], width = 0, height = 0, visible = false, frame = 0;

    // One octave wide, as an audio EQ cookbook peaking filter.
    const response = (gains, frequency) => {
      const rate = 48000, w = 2 * Math.PI * frequency / rate;
      return gains.reduce((sum, gain, index) => {
        if (!gain) return sum;
        const w0 = 2 * Math.PI * frequencies[index] / rate, A = Math.pow(10, gain / 40), alpha = Math.sin(w0) / (2 * 1.414);
        const magnitude = (b0, b1, b2) => {
          const re = b0 + b1 * Math.cos(w) + b2 * Math.cos(2 * w), im = b1 * Math.sin(w) + b2 * Math.sin(2 * w);
          return re * re + im * im;
        };
        const cos = -2 * Math.cos(w0);
        return sum + 10 * Math.log10(magnitude(1 + alpha * A, cos, 1 - alpha * A) / magnitude(1 + alpha / A, cos, 1 - alpha / A));
      }, 0);
    };
    const inset = () => width / 20;
    const xOf = (index) => inset() + index * (width - 2 * inset()) / 9;
    const yOf = (gain) => height / 2 - gain / (reach + 2) * (height / 2);
    const frequencyAt = (x) => 32 * Math.pow(2, (x - inset()) / (width - 2 * inset()) * 9);

    const draw = (time) => {
      const scale = Math.min(devicePixelRatio, 3);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, width, height);
      const style = getComputedStyle(root), bright = style.getPropertyValue("--curve").trim();
      // Grid
      context.strokeStyle = "rgba(255,255,255,.09)";
      context.lineWidth = 1;
      for (const gain of [-12, -6, 0, 6, 12]) { context.beginPath(); context.moveTo(0, yOf(gain)); context.lineTo(width, yOf(gain)); context.stroke(); }
      // The music, already shaped by the curve
      const count = Math.floor(width / 9), t = time / 1000;
      const peak = Math.max(0, ...frequencies.map((f) => response(shown, f)));
      for (let i = 0; i < count; i++) {
        const x = (i + 0.5) * width / count, frequency = frequencyAt(x), part = i / count;
        const beat = Math.pow(Math.abs(Math.sin(t * 3.1)), 6) * Math.exp(-part * 7);
        const body = 0.5 + 0.22 * Math.sin(t * 1.7 + i * 0.55) + 0.16 * Math.sin(t * 4.3 + i * 1.7) + 0.1 * Math.sin(t * 7.9 + i * 2.9);
        const loud = clamp((body * (1 - part * 0.62) + beat * 0.55) * Math.pow(10, (response(shown, frequency) - peak) / 30), 0.02, 1);
        const tall = loud * height * 0.82;
        context.fillStyle = `rgba(255,255,255,${0.1 + 0.12 * loud})`;
        context.beginPath();
        context.roundRect(x - width / count * 0.32, height - tall, width / count * 0.64, tall + 6, 3);
        context.fill();
      }
      // The curve
      context.beginPath();
      for (let x = 0; x <= width; x += 3) context.lineTo(x, yOf(clamp(response(shown, Math.max(frequencyAt(x), 20)), -14, 14)));
      context.strokeStyle = bright;
      context.lineWidth = 3;
      context.lineJoin = "round";
      context.stroke();
      context.lineTo(width, yOf(0)); context.lineTo(0, yOf(0)); context.closePath();
      context.globalAlpha = 0.16; context.fillStyle = bright; context.fill(); context.globalAlpha = 1;
    };

    const loop = (time) => {
      let moving = false;
      shown = shown.map((value, i) => {
        const left = current.gains[i] - value;
        if (Math.abs(left) < 0.02) return current.gains[i];
        moving = true;
        return value + left * (calm.matches ? 1 : 0.2);
      });
      place();
      draw(calm.matches ? 900 : time);
      frame = visible && (moving || !calm.matches) ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => { if (visible && !frame) frame = requestAnimationFrame(loop); };

    const place = () => handles.forEach((handle, i) => {
      handle.style.transform = `translate(${xOf(i)}px, ${yOf(shown[i])}px)`;
    });
    const format = (gain) => (gain > 0 ? "+" : gain < 0 ? "−" : "") + Math.abs(gain).toFixed(1) + " dB";
    const tell = () => {
      handles.forEach((handle, i) => { handle.setAttribute("aria-valuenow", current.gains[i]); handle.setAttribute("aria-valuetext", format(current.gains[i])); });
      for (const input of chips.querySelectorAll("input")) input.checked = input.value === current.name;
      const over = Math.max(0, ...Array.from({ length: 60 }, (_, i) => response(current.gains, 28 * Math.pow(2, i / 6.2))));
      level.textContent = over < 0.05 ? "Level untouched" : `Level lowered by ${over.toFixed(1)} dB, so nothing clips`;
    };
    const set = (index, gain) => {
      current.gains[index] = Math.round(clamp(gain, -reach, reach) * 2) / 2;
      current.name = "";
      tell(); wake();
    };

    handles.forEach((handle, index) => {
      let start = null;
      handle.addEventListener("pointerdown", (event) => {
        handle.setPointerCapture(event.pointerId);
        start = { y: event.clientY, gain: current.gains[index] };
        handle.classList.add("is-held");
      });
      handle.addEventListener("pointermove", (event) => {
        if (!start) return;
        set(index, start.gain - (event.clientY - start.y) / (height / 2) * (reach + 2));
        shown[index] = current.gains[index];
      });
      const end = () => { start = null; handle.classList.remove("is-held"); };
      handle.addEventListener("pointerup", end);
      handle.addEventListener("pointercancel", end);
      handle.addEventListener("dblclick", () => set(index, 0));
      handle.addEventListener("keydown", (event) => {
        const step = { ArrowUp: 0.5, ArrowRight: 0.5, ArrowDown: -0.5, ArrowLeft: -0.5, PageUp: 3, PageDown: -3 }[event.key];
        if (event.key === "Home") set(index, -reach); else if (event.key === "End") set(index, reach);
        else if (step) set(index, current.gains[index] + step); else return;
        event.preventDefault();
      });
    });
    root.addEventListener("change", (event) => {
      if (event.target.name === "preset") { current.name = event.target.value; current.gains = [...presets[current.name]]; }
      if (event.target.name === "device") current = devices[event.target.value];
      tell(); wake();
    });

    new ResizeObserver(() => {
      if (canvas.clientWidth === width) return;
      width = canvas.clientWidth; height = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio, 3);
      canvas.width = width * scale; canvas.height = height * scale;
      place(); draw(900); wake();
    }).observe(canvas);
    onScreen(root, (now) => { visible = now; if (now) wake(); else { cancelAnimationFrame(frame); frame = 0; } });
    tell();
  }
}
