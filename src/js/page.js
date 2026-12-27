// The menu, the lyrics that follow along, and the filter on the page of every feature.
const menu = document.getElementById("menu");
menu?.addEventListener("click", (event) => { if (event.target.closest("a")) menu.hidePopover?.(); });

{
  const lyrics = document.querySelector("[data-lyrics]");
  if (lyrics) {
    const lines = [...lyrics.children];
    let at = 1, timer = 0;
    const show = () => lines.forEach((line, index) => line.classList.toggle("is-sung", index === at));
    show();
    onScreen(lyrics, (now) => {
      clearInterval(timer);
      if (now && !calm.matches) timer = setInterval(() => { at = (at + 1) % lines.length; show(); }, 2600);
    });
  }
}

{
  const field = document.getElementById("filter");
  if (field) {
    const groups = [...document.querySelectorAll("[data-group]")], count = document.getElementById("filter-count");
    const plain = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const items = groups.flatMap((group) => [...group.querySelectorAll("[data-item]")].map((element) => ({ element, group, text: plain(group.dataset.group + " " + element.textContent) })));
    const update = () => {
      const words = plain(field.value).split(/\s+/).filter(Boolean);
      let found = 0;
      for (const item of items) { const isIn = words.every((word) => item.text.includes(word)); item.element.hidden = !isIn; found += isIn; }
      for (const group of groups) group.hidden = !items.some((item) => item.group === group && !item.element.hidden);
      count.textContent = !words.length ? "" : found === 0 ? "Nothing with those words. Try a shorter one." : found === 1 ? "1 feature" : `${found} features`;
    };
    field.addEventListener("input", update);
    update();
  }
}

// Whoever asked for less motion gets the still picture, with controls to play it.
if (calm.matches) for (const movie of document.querySelectorAll("video")) { movie.autoplay = false; movie.controls = true; movie.pause(); }

// The demos are forms only so that their controls belong together: nothing is ever sent.
for (const form of document.forms) form.addEventListener("submit", (event) => event.preventDefault());
