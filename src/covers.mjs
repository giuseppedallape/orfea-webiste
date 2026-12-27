// Record sleeves drawn for the site: no artist's artwork is used anywhere on it.
// `pair` is what Orfea would pick from the cover: its two liveliest hues (hue, saturation).
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400">${body}</svg>`;
const range = (n) => Array.from({ length: n }, (_, i) => i);

export const covers = [
  { id: "ferry", title: "Night Ferry", pair: [[0.61, 0.82], [0.045, 0.85]], svg: svg(
    `<rect width="200" height="200" fill="#10224a"/><circle cx="128" cy="84" r="46" fill="#ff7a45"/><path d="M0 124h200v76H0z" fill="#0a1532"/>` +
    range(6).map((i) => `<path d="M${92 - i * 6} ${132 + i * 11}h${72 + i * 9 - (i % 2) * 26}" stroke="#ff7a45" stroke-width="${5 - i * 0.5}" stroke-linecap="round" opacity="${0.9 - i * 0.12}"/>`).join("") +
    `<path d="M22 124l10-16h44l8 16z" fill="#f4e9dc"/><path d="M40 108v-14h18v14z" fill="#f4e9dc"/>`) },
  { id: "peel", title: "Orange Peel", pair: [[0.07, 0.9], [0.95, 0.7]], svg: svg(
    `<rect width="200" height="200" fill="#f39a1e"/><path d="M200 0v200H60C60 90 120 0 200 0z" fill="#c22a3f"/><circle cx="82" cy="118" r="52" fill="#fbe3c0"/><path d="M82 66a52 52 0 0 1 0 104z" fill="#3b0f1d"/>`) },
  { id: "rings", title: "Low Tide", pair: [[0.49, 0.75], [0.12, 0.7]], svg: svg(
    `<rect width="200" height="200" fill="#0d5560"/>` + range(7).map((i) => `<circle cx="0" cy="200" r="${188 - i * 26}" fill="${["#137885", "#e9c46a", "#0d5560", "#f3ead3", "#137885", "#e9c46a", "#0a2f3a"][i]}"/>`).join("")) },
  { id: "block", title: "Second Floor", pair: [[0.97, 0.8], [0.6, 0.55]], svg: svg(
    `<rect width="200" height="200" fill="#ece5da"/><path d="M0 0h110v70H0z" fill="#d92b45"/><path d="M110 70h90v130h-90z" fill="#1c2d57"/><circle cx="55" cy="135" r="38" fill="#1a1718"/><path d="M155 0a35 35 0 0 1 0 70z" fill="#e8b23a"/><path d="M110 200a45 45 0 0 1 90 0z" fill="#ece5da"/>`) },
  { id: "field", title: "Long Grass", pair: [[0.36, 0.6], [0.9, 0.5]], svg: svg(
    `<rect width="200" height="200" fill="#f2b8c0"/>` + range(13).map((i) => `<path d="M${i * 17 - 8} 200Q${i * 17 + (i % 3) * 9 - 14} ${110 - (i % 4) * 14} ${i * 17 + 12 - (i % 2) * 22} ${52 + (i % 5) * 16}Q${i * 17 + 12} 120 ${i * 17 + 9} 200z" fill="${i % 2 ? "#1f5a3d" : "#2f7d4f"}"/>`).join("")) },
  { id: "dots", title: "Coin Laundry", pair: [[0.92, 0.65], [0.14, 0.85]], svg: svg(
    `<rect width="200" height="200" fill="#e0577f"/>` + range(16).map((i) => `<circle cx="${30 + (i % 4) * 47}" cy="${30 + Math.floor(i / 4) * 47}" r="${[17, 11, 20, 14, 9][(i * 3) % 5]}" fill="${i === 6 ? "#ffd23f" : "#2a0d1c"}"/>`).join("")) },
  { id: "peak", title: "Thin Air", pair: [[0.03, 0.7], [0.56, 0.45]], svg: svg(
    `<rect width="200" height="200" fill="#9cc3d5"/><path d="M0 150L64 58l34 48 28-34 74 86v42H0z" fill="#b5452f"/><path d="M64 58l34 48-20 12-14-18-18 14-10-8z" fill="#f6efe6"/><path d="M0 176l70-40 50 26 80-34v72H0z" fill="#3a1720"/>`) },
  { id: "tape", title: "Side B", pair: [[0.13, 0.75], [0.02, 0.7]], svg: svg(
    `<rect width="200" height="200" fill="#171314"/>` + range(5).map((i) => `<path d="M-10 ${40 + i * 14}C60 ${40 + i * 14} 70 ${150 + i * 14 - 28} 210 ${124 + i * 14}" fill="none" stroke="${["#f6e7c8", "#f3b73e", "#ec7a34", "#d23b34", "#7c1f34"][i]}" stroke-width="14"/>`).join("")) },
];
