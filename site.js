{
const $ = s => document.querySelector(s);
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const when = d => !d ? "" : d.length > 4 ? `${MON[+d.slice(5) - 1]} ${d.slice(0, 4)}` : d;

/* ---------- Map ---------- */
const EN = { Firenze: "Florence", Roma: "Rome", Genova: "Genoa", Padova: "Padua" };
const en = c => EN[c] || c;
const byCity = {};
for (const t of TALKS) if (MAP.cities[t[1]]) (byCity[t[1]] ??= []).push(t);
const rhumbs = Array.from({ length: 32 }, (_, i) => {
  const a = i * Math.PI / 16;
  return `M0 0L${(500 * Math.cos(a)).toFixed(1)} ${(500 * Math.sin(a)).toFixed(1)}`;
}).join("");
const ticks = Array.from({ length: 72 }, (_, i) => `<path d="M0 -500V-${i % 6 ? 505 : 511}" transform="rotate(${i * 5})"/>`).join("");
// engraved waterlines: nested strokes around the coast, sea and ink alternating
const waves = [[15, 1], [13.6, 0], [9.4, 1], [8, 0], [4.6, 1], [3, 0]]
  .map(([w, ink]) => `<use href="#coast" fill="none" stroke="var(${ink ? "--wave" : "--sea"})" stroke-width="${w}" stroke-linejoin="round"/>`).join("");
const cities = Object.keys(byCity).sort((a, b) => MAP.cities[b][2] - MAP.cities[a][2]);
$("#map").innerHTML = `<defs><path id="coast" d="${MAP.coast}"/><clipPath id="disc"><circle r="500"/></clipPath></defs>
<g clip-path="url(#disc)">${waves}<path d="${rhumbs}" stroke="var(--rhumb)" stroke-width=".9"/>
${MAP.by.map((d, i) => `<path d="${d}" fill="var(--l${i})" stroke="var(--ink)" stroke-width=".55" stroke-linejoin="round"/>`).join("")}</g>
<circle r="500" fill="none" stroke="var(--ink)" stroke-width="1.4"/><g stroke="var(--ink)">${ticks}</g>
${MAP.rings.slice(1).map(([km, r]) => `<circle class="rg" r="${r}"/>`).join("")}
${MAP.rings.slice(1).map(([km, r]) => `<text${km < 2000 ? ' class="near"' : ""} x="${(r * .743).toFixed(0)}" y="${(r * .67).toFixed(0)}" dx="4" dy="12">${km.toLocaleString("en")} km</text>`).join("")}
<path id="arc" fill="none" stroke="var(--ink)" stroke-width="2"/>
${cities.map(c => { const [x, y] = MAP.cities[c], n = byCity[c].length;
  return `<g class="city" data-c="${c}" tabindex="0" role="button" aria-label="${en(c)}, ${n} talk${n > 1 ? "s" : ""}" transform="translate(${x} ${y})"><circle class="h" r="17"/><circle class="d" r="${(4.6 + 1.7 * Math.sqrt(n)).toFixed(1)}"/></g>`; }).join("")}
<text class="nm" id="nm" text-anchor="middle"></text>`;
function pick(c) {
  const [x, y, km] = MAP.cities[c], ts = byCity[c];
  document.querySelectorAll(".city").forEach(g => g.classList.toggle("on", g.dataset.c === c));
  $("#arc").setAttribute("d", `M0 0Q${x / 2 - y * .16} ${y / 2 + x * .16} ${x} ${y}`);
  const n = $("#nm"); n.textContent = en(c); n.setAttribute("x", Math.max(-440, Math.min(440, x))); n.setAttribute("y", y - 17);
  $("#card").innerHTML = `<b>${en(c)}${km ? `, ${km.toLocaleString("en")} km from Florence` : ""}</b><ul>${ts.slice(0, 4).map(t => `<li>${t[2]}${/20\d\d/.test(t[2]) || !t[0] ? "" : `, ${when(t[0])}`}: ${t[3]}</li>`).join("")}${ts.length > 4 ? `<li><a href="#talks">${ts.length - 4} more in the full list</a></li>` : ""}</ul>`;
}
const hit = e => { const g = e.target.closest(".city"); if (g) pick(g.dataset.c); };
// a tap picks the nearest city; where dots overlap, tapping again moves to the next one
$("#map").addEventListener("click", e => {
  const near = [...document.querySelectorAll(".city")].map(g => {
    const b = g.querySelector(".d").getBoundingClientRect();
    return [Math.hypot(b.x + b.width / 2 - e.clientX, b.y + b.height / 2 - e.clientY), g.dataset.c];
  }).sort((a, b) => a[0] - b[0]);
  if (near[0][0] > 28) return;
  const pile = near.filter(n => n[0] < near[0][0] + 4).map(n => n[1]);
  pick(pile[(pile.indexOf($(".city.on").dataset.c) + 1) % pile.length]);
});
$("#map").addEventListener("pointerover", e => { if (e.pointerType === "mouse") hit(e); });
$("#map").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(e); } });
pick("Kyoto");

/* ---------- SCORCH: isotherms around a hot spot ---------- */
{
  let s = "";
  const pal = ["#d4371a", "#e04a1c", "#ea6120", "#f27c28", "#f79a36", "#fbb84d", "#fdd573", "#fff0b0"];
  for (let k = 0; k < 8; k++) {
    const R = 560 - k * 70, pts = [];
    for (let i = 0; i <= 120; i++) {
      const a = i / 120 * 2 * Math.PI;
      const r = R * (1 + .13 * Math.sin(3 * a + k * .28) + .07 * Math.sin(5 * a - k * .4) + .035 * Math.sin(9 * a + k));
      pts.push(`${(1010 + 1.25 * r * Math.cos(a)).toFixed(1)} ${(95 + .72 * r * Math.sin(a)).toFixed(1)}`);
    }
    s += `<path d="M${pts.join("L")}Z" fill="${pal[k]}" fill-opacity=".85" stroke="#7d1606" stroke-width="1"/>`;
  }
  $("#iso").innerHTML = s;
}

/* ---------- Research figures ---------- */
{
  let s = `<rect width="360" height="200" fill="var(--sea)"/>`;
  for (let i = 0; i < 18; i++) for (let j = 0; j < 10; j++) {
    const x = 10 + i * 20, y = 10 + j * 20, v = Math.exp(-(((x - 150) ** 2 + (y - 90) ** 2) / (2 * 52 ** 2)));
    s += i === 7 && j === 4 ? `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" fill="var(--ink)"/>` : `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" fill="var(--hot)" fill-opacity="${(.06 + .9 * v).toFixed(2)}"/>`;
  }
  $("#spill").innerHTML = s;
  const bell = (m, sd, h) => "M10 176" + Array.from({ length: 69 }, (_, i) => { const x = 10 + i * 5; return `L${x} ${(176 - h * Math.exp(-((x - m) ** 2) / (2 * sd * sd))).toFixed(1)}`; }).join("") + "L350 176Z";
  $("#post").innerHTML = `<rect width="360" height="200" fill="var(--l2)"/>` + [[120, 52, 62, "--l1"], [178, 36, 96, "--l3"], [232, 23, 146, "--hot"]].map(([m, d, k, c]) => `<path d="${bell(m, d, k)}" fill="var(${c})" fill-opacity=".85" stroke="var(--ink)" stroke-width="1.5"/>`).join("") + `<path d="M10 176H350" stroke="var(--ink)" stroke-width="2"/>`;
}

/* ---------- Lists ---------- */
{
  const themes = ["All", ...new Set(PAPERS.map(p => p[5]))];
  $("#chips").innerHTML = themes.map((t, i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join("");
  $("#papers").innerHTML = PAPERS.map(([y, t, a, v, u, th]) => `<li data-t="${th}"><span class="y">${y || "In revision"}</span><div><h3>${u ? `<a href="${u}">${t}</a>` : t}</h3><p>${a}. <span class="mut">${v}</span></p></div></li>`).join("");
  $("#chips").addEventListener("click", e => {
    if (e.target.tagName !== "BUTTON") return;
    [...$("#chips").children].forEach(b => b.setAttribute("aria-pressed", b === e.target));
    [...$("#papers").children].forEach(li => li.hidden = e.target.textContent !== "All" && li.dataset.t !== e.target.textContent);
    [...$("#papers").children].forEach(li => li.style.display = li.hidden ? "none" : "");
  });
  const groups = {};
  for (const t of TALKS) (groups[t[0].slice(0, 4) || "Latest"] ??= []).push(t);
  const order = Object.keys(groups).sort((a, b) => b.localeCompare(a));
  $("#tl").innerHTML = order.map(y => `<section><h3>${y}</h3><ul>${groups[y].map(t => `<li><b>${t[2]}</b>, ${en(t[1])}. ${t[3]}. <span class="mut">${t[4]}</span></li>`).join("")}</ul></section>`).join("");
  const A = 2014, B = 2028, pc = v => (v - A) / (B - A) * 100;
  $("#career").innerHTML = `<div class="row" style="border:0"><span></span><div class="yrs">${[2014, 2018, 2022, 2026].map(y => `<span style="position:absolute;left:${pc(y)}%">${y}</span>`).join("")}</div></div>` + CAREER.map(([s, e, r, p, d]) =>
    `<div class="row"><div><b>${r}</b>, ${p}. <span class="mut">${d}</span></div><div class="track"><i class="${e > new Date().getFullYear() + new Date().getMonth() / 12 ? "now" : ""}" style="left:${pc(s)}%;width:${pc(e) - pc(s)}%"></i></div></div>`).join("");
}
}
