/* SPARKLING tree: every star is a year, coloured with the global mean temperature of that year.
   Source: NASA GISTEMP v4, annual mean of the monthly anomalies, degrees Celsius from the 1951-1980 average. */
{
const FIRST = 1880;
const TEMP = [-0.1708, -0.0883, -0.1133, -0.1742, -0.285, -0.335, -0.315, -0.3633, -0.1783, -0.1083, -0.3575, -0.2275, -0.2767, -0.3142, -0.3067, -0.2283, -0.1158, -0.1133, -0.2783, -0.18, -0.0858, -0.1583, -0.285, -0.375, -0.4708, -0.2608, -0.2175, -0.3842, -0.4208, -0.4817, -0.4325, -0.4433, -0.365, -0.3492, -0.16, -0.1417, -0.3608, -0.4575, -0.2992, -0.2758, -0.27, -0.1883, -0.2842, -0.2667, -0.2692, -0.2225, -0.1083, -0.2192, -0.2017, -0.36, -0.1575, -0.0917, -0.1583, -0.2858, -0.1258, -0.1992, -0.15, -0.03, -0.0025, -0.02, 0.1217, 0.1825, 0.0617, 0.0867, 0.2025, 0.095, -0.0725, -0.0283, -0.1067, -0.11, -0.175, -0.0708, 0.01, 0.08, -0.1333, -0.14, -0.1892, 0.0475, 0.0592, 0.0308, -0.025, 0.0567, 0.0308, 0.0533, -0.1992, -0.1067, -0.0567, -0.0233, -0.0833, 0.0525, 0.0283, -0.08, 0.0075, 0.1608, -0.0708, -0.0125, -0.0967, 0.1792, 0.0667, 0.1642, 0.2567, 0.3217, 0.1392, 0.315, 0.155, 0.1175, 0.1792, 0.32, 0.3875, 0.2733, 0.4475, 0.4058, 0.2225, 0.23, 0.3133, 0.445, 0.3342, 0.4658, 0.6083, 0.3833, 0.395, 0.5358, 0.6317, 0.6167, 0.535, 0.6817, 0.6442, 0.6675, 0.545, 0.66, 0.7267, 0.6108, 0.6483, 0.6783, 0.7508, 0.8983, 1.0133, 0.915, 0.8517, 0.9792, 1.0075, 0.8483, 0.8908, 1.1683, 1.2817, 1.1858];
function sparklingTree(kind) {
  let seed = 20261;
  const U = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const W = 620, H = 600, base = 560, cx = 330;
  // the crown is a union of leafy clumps
  const clumps = [[330, 150, 100], [235, 185, 82], [430, 180, 88], [165, 262, 72], [500, 265, 76], [270, 270, 84], [395, 275, 86], [330, 215, 95]];
  const inside = (x, y, g = 0) => clumps.some(([a, b, r]) => Math.hypot(x - a, (y - b) * 1.08) < r - g);
  // branches grown towards random points of the crown (space colonisation)
  const goals = [];
  while (goals.length < 420) { const x = 80 + 510 * U(), y = 40 + 320 * U(); if (inside(x, y, 6)) goals.push([x, y]); }
  const N = [];
  for (let y = base; y > 432; y -= 7) N.push({ x: cx + 5 * Math.sin((base - y) / 42), y, p: N.length - 1 });
  // three main limbs leave the trunk before the crown fills in
  const fork = N.length - 1, limb = (from, tx, ty, bend) => {
    const a = N[from], n = Math.round(Math.hypot(tx - a.x, ty - a.y) / 7); let p = from;
    for (let k = 1; k <= n; k++) { const t = k / n; N.push({ x: a.x + (tx - a.x) * t ** bend, y: a.y + (ty - a.y) * t, p }); p = N.length - 1; }
    return p;
  };
  limb(fork - 3, 212, 300, 1.25); limb(fork - 1, 462, 292, 1.3);
  const mid = limb(fork, 338, 320, 1); limb(mid, 285, 215, 1.2); limb(mid, 398, 205, 1.2);
  let live = goals;
  for (let it = 0; it < 160 && live.length; it++) {
    const pull = new Map();
    for (const g of live) {
      let b = -1, bd = 1e9;
      N.forEach((n, i) => { const d = Math.hypot(n.x - g[0], n.y - g[1]); if (d < bd) { bd = d; b = i; } });
      const v = pull.get(b) || [0, 0]; v[0] += (g[0] - N[b].x) / bd; v[1] += (g[1] - N[b].y) / bd; pull.set(b, v);
    }
    for (const [i, v] of pull) {
      const l = Math.hypot(v[0], v[1]) || 1;
      N.push({ x: N[i].x + 7 * v[0] / l + (U() - .5) * 1.6, y: N[i].y + 7 * v[1] / l + (U() - .5) * 1.6, p: i, w: 0 });
    }
    live = live.filter(g => !N.some(n => Math.hypot(n.x - g[0], n.y - g[1]) < 11));
  }
  const area = N.map(() => 0);
  for (let i = N.length - 1; i > 0; i--) { area[i] = Math.max(area[i], .8); area[N[i].p] += area[i]; }
  const thick = i => 1 + 1.02 * Math.pow(area[i], .5);
  const C = {
    night: { wood: "#0b1c49", lit: "#4a68b8", star: ["#e39a2d", "#f5bd3f", "#ffdc6b", "#fff4c4"] },
    stripes: { wood: "#1b2136", lit: "#4b5470", star: null },
    half: { wood: "#06281f", lit: "#4c8b74", star: ["#d9a441", "#f0c65a", "#ffe28a", "#fff8d8"] }
  }[kind];
  let wood = "", light = "";
  N.forEach((n, i) => {
    if (!i) return; const q = N[n.p], w = thick(i);
    wood += `<path d="M${q.x.toFixed(1)} ${q.y.toFixed(1)}L${n.x.toFixed(1)} ${n.y.toFixed(1)}" stroke-width="${w.toFixed(1)}"/>`;
    if (w > 9) light += `<path d="M${(q.x + w * .27).toFixed(1)} ${q.y.toFixed(1)}L${(n.x + w * .27).toFixed(1)} ${n.y.toFixed(1)}" stroke-width="${(w * .22).toFixed(1)}"/>`;
  });
  const stars = [];
  const star = (x, y, r, fill, turn) => {
    const pts = Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2 + turn, q = i % 2 ? r * .46 : r; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join("L");
    stars.push({ x, d: `M${pts}Z` }); return "";
  };
  // warming stripes, cold to hot
  const stripes = ["#08306b", "#08519c", "#2171b5", "#4292c6", "#6baed6", "#9ecae1", "#fcbba1", "#fc9272", "#fb6a4a", "#ef3b2c", "#cb181d", "#8f0d14"];
  const put = [];
  for (let k = 0; k < 9000; k++) {
    const x = 70 + 520 * U(), y = 30 + 340 * U();
    if (!inside(x, y, -4)) continue;
    if (kind === "half" && U() > 1 / (1 + Math.exp(-(x - 325) / 16))) continue;
    // light comes from the upper right: each clump has a bright and a dark side
    let c = null, m = 9; for (const q of clumps) { const d = Math.hypot(x - q[0], y - q[1]) / q[2]; if (d < m) { m = d; c = q; } }
    const lit = Math.max(0, Math.min(1, .5 + .42 * ((x - c[0]) * .55 - (y - c[1]) * .83) / c[2] + .16 * (U() - .5)));
    const r = 4 + 6.2 * U() ** 1.7 + 2 * lit;
    if (put.some(p => Math.hypot(p.x - x, p.y - y) < (p.r + r) * .84)) continue;
    put.push({ x, y, r, lit });
  }
  put.sort((a, b) => a.lit - b.lit);
  const colour = p => C.star ? C.star[Math.min(3, Math.floor(p.lit * 4))] : stripes[Math.max(0, Math.min(11, Math.floor((p.x - 85) / 490 * 12 + (U() - .5) * 1.3)))];
  const b = thick(1) / 2, tx = N[4].x;
  let out = `<path fill="${C.wood}" d="M${tx - b * .9} ${base - 48}C${tx - b} ${base - 14} ${cx - b * 1.7} ${base - 2} ${cx - b * 3.4} ${base + 12}H${cx + b * 3.4}C${cx + b * 1.8} ${base - 2} ${tx + b * 1.05} ${base - 14} ${tx + b * .9} ${base - 48}Z"/><g fill="none" stroke-linecap="round"><g stroke="${C.wood}">${wood}</g><g stroke="${C.lit}">${light}</g></g>`;
  out += put.map(p => star(p.x, p.y, p.r, colour(p), (U() - .5) * .9)).join("");
  // stars leaving the crown
  if (kind === "half") {
    for (let k = 0; k < 34; k++) { const x = 90 + 230 * U(), y = 250 + 300 * U() ** .8; out += star(x, y, 3 + 4 * U(), C.star[Math.floor(4 * U())], U() * 6); }
    for (let k = 0; k < 60; k++) out += star(70 + 270 * U(), base + 2 + 14 * U(), 3 + 4 * U(), C.star[Math.floor(3 * U())], U() * 6);
  } else {
    for (let k = 0; k < 34; k++) { const t = (k + U()) / 34, x = 215 - 205 * t + 30 * (U() - .5), y = 72 - 48 * t + 46 * (U() - .5) * (1 + t); out += star(x, Math.max(8, y), 7 - 4.6 * t, C.star ? C.star[1 + Math.floor(3 * U())] : stripes[Math.floor(3 * U())], U() * 6); }
  }
  return { wood: out, stars };
}

const $ = s => document.querySelector(s), LAST = FIRST + TEMP.length - 1;
const RAMP = ["#08306b", "#08519c", "#2171b5", "#4292c6", "#6baed6", "#a9cfe6", "#fbc9b5", "#fc9272", "#fb6a4a", "#ef3b2c", "#cb181d", "#8f0d14"].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
const LOW = -.5, HIGH = 1.3; // ends of the colour scale; zero sits in the middle
const colour = v => {
  const t = Math.max(0, Math.min(1, v < 0 ? .5 - .5 * v / LOW : .5 + .5 * v / HIGH)) * (RAMP.length - 1), i = Math.min(RAMP.length - 2, Math.floor(t));
  return `rgb(${RAMP[i].map((c, k) => Math.round(c + (RAMP[i + 1][k] - c) * (t - i))).join(" ")})`;
};
const { wood, stars } = sparklingTree("stripes");
// from left to right the stars run from the first year to the last, the same number for each year
[...stars].sort((a, b) => a.x - b.x).forEach((s, k) => s.y = FIRST + Math.floor(k * TEMP.length / stars.length));
$("#tree").innerHTML = wood + stars.map(s => `<path class="s" data-y="${s.y}" d="${s.d}" style="--c:${colour(TEMP[s.y - FIRST])}"/>`).join("");
const nodes = [...document.querySelectorAll("#tree .s")], range = $("#year"), play = $("#play");
const say = v => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(2)} °C`;
range.min = FIRST; range.max = LAST;
range.style.setProperty("--stripes", `linear-gradient(90deg,${TEMP.map((v, i) => `${colour(v)} ${i / TEMP.length * 100}% ${(i + 1) / TEMP.length * 100}%`).join(",")})`);
$("#ramp").style.background = `linear-gradient(90deg,${Array.from({ length: 21 }, (_, i) => colour(i < 10 ? LOW * (1 - i / 10) : HIGH * (i - 10) / 10)).join(",")})`;
let year = LAST;
const read = y => { $("#ry").textContent = y; $("#rt").textContent = say(TEMP[y - FIRST]); range.setAttribute("aria-valuetext", `${y}, ${say(TEMP[y - FIRST])}`); };
const show = y => { year = y; range.value = y; for (const n of nodes) { n.classList.toggle("out", +n.dataset.y > y); n.classList.remove("sel"); } read(y); };
let raf = 0;
const label = () => { play.textContent = raf ? "Pause" : year === LAST ? "Replay" : "Play"; };
const stop = () => { cancelAnimationFrame(raf); raf = 0; label(); };
const start = () => {
  if (year === LAST) show(FIRST);
  const from = year, t0 = performance.now();
  const step = t => {
    const y = Math.min(LAST, from + Math.floor(Math.max(0, t - t0) / 80));
    if (y !== year) show(y);
    if (y === LAST) return stop();
    raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step); label();
};
play.addEventListener("click", () => raf ? stop() : start());
range.addEventListener("input", () => { stop(); show(+range.value); label(); });
// point at a star, or tap it, to read its year
const point = y => { for (const n of nodes) n.classList.toggle("sel", +n.dataset.y === y); read(y || year); };
$("#tree").addEventListener("pointerover", e => { if (!raf) point(+e.target.dataset.y || 0); });
$("#tree").addEventListener("pointerleave", e => { if (!raf && e.pointerType === "mouse") point(0); });
show(LAST); label();
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
  show(FIRST); label();
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); setTimeout(start, 500); } }, { threshold: .5 }).observe($("#tree"));
}
}
