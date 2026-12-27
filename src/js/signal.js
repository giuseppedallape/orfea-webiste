// The Signal Path, with the app's own rules and words (SignalPathView.swift).
{
  const root = document.querySelector("[data-signal]");
  if (root) {
    const form = root.querySelector("form"), list = root.querySelector("ol"), icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
    const files = { hires: { bits: 24, rate: 192 }, cd: { bits: 16, rate: 44.1 } };
    const outputs = {
      bluetooth: { name: "Bluetooth headphones", rate: 48, lossy: true, icon: "headphones" },
      usb: { name: "USB audio device", rate: null, icon: "cable" },
      speaker: { name: "iPhone speakers", rate: 48, icon: "speaker" },
    };
    const verdicts = {
      optimized: ["Optimized for this output", "Your server sends the song lossless, at the highest rate this output can use. The rest of the file would be data for nothing."],
      bluetooth: ["Lossless up to Bluetooth", "Nothing is lost until this output, which compresses the sound again on its way."],
      equalized: ["Lossless, equalized", "The equalizer shapes the sound, so the samples aren’t bit-perfect. Turn it off to hear the file as it is."],
      level: ["Lossless, level adjusted", "Normalization changes the volume, so the samples aren’t bit-perfect. Turn it off in Settings for a bit-perfect signal."],
      resampled: ["Lossless, resampled", "This output works at another sample rate, so the sound is converted to it."],
      perfect: ["Bit-perfect", "Every sample of the file reaches the output untouched."],
    };

    const update = () => {
      const state = Object.fromEntries(new FormData(form)), file = files[state.file], output = outputs[state.output];
      const best = output.rate ?? file.rate, optimized = Boolean(state.adapt) && file.rate > best, rate = optimized ? best : file.rate;
      const stages = [["note", "Source", "FLAC", `${file.bits} bit · ${file.rate} kHz`, file.rate, ""]];
      stages.push(optimized
        ? ["branch", "Server", "Optimized", `FLAC · ${best} kHz`, rate, "good"]
        : ["check", "Decoding", "Lossless", "Nothing converted", rate, "good"]);
      if (state.normalize) stages.push(["speaker", "Level", "Volume normalized", "−6.9 dB", rate, "touched"]);
      if (state.equalizer) stages.push(["sliders", "Sound", "Equalizer", "Rock", rate, "touched"]);
      if (rate !== best) stages.push(["wave", "Sample rate", "Resampled", `${rate} → ${best} kHz`, best, "touched"]);
      stages.push([output.icon, "Output", output.name, `${best} kHz`, best, output.lossy ? "touched" : ""]);

      const verdict = optimized ? "optimized" : output.lossy ? "bluetooth" : state.equalizer ? "equalized" : state.normalize ? "level" : rate !== best ? "resampled" : "perfect";
      list.innerHTML = stages.map(([symbol, heading, title, detail, khz, tone]) =>
        `<li class="${tone}" style="--gap:${Math.round(3 + 400 / khz)}px"><span class="node">${icon(symbol)}</span><span class="stage"><small>${heading}</small><b>${title}</b><span>${detail}</span></span></li>`).join("");
      const box = root.querySelector(".verdict");
      box.classList.toggle("is-perfect", verdict === "perfect");
      box.querySelector("svg use").setAttribute("href", verdict === "perfect" ? "#i-check" : "#i-info");
      box.querySelector("b").textContent = verdicts[verdict][0];
      box.querySelector("p").textContent = verdicts[verdict][1];
      const share = optimized ? 30 : 100;
      root.querySelector(".data i").style.setProperty("--share", share / 100);
      root.querySelector(".data span").textContent = optimized ? "About 70% less data than the original file" : "The whole original file travels";
    };
    form.addEventListener("change", update);
    update();
  }
}
