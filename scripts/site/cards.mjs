// ARC Labs placeholder art. Everything is drawn from the mark: a point, the arc
// curve and rings. Used wherever a page needs a picture but not client media.
import { icon, pic } from "./parts.mjs";

const f = (n) => +n.toFixed(1);
/* The curve from the mark, between two points on one baseline. */
export const curve = (a, b, y, h) => { const w = b - a; return `M${f(a)} ${f(y)}C${f(a + w * 0.151)} ${f(y - h * 0.598)} ${f(a + w * 0.317)} ${f(y - h)} ${f(a + w / 2)} ${f(y - h)}S${f(b - w * 0.151)} ${f(y - h * 0.598)} ${f(b)} ${f(y)}`; };
const dot = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`;
const ring = (x, y, r, s, o = 1) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="currentColor" stroke-width="${s}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
const line = (d, s, extra = "") => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" ${extra}/>`;
const range = (n) => Array.from({ length: n }, (_, i) => i);
/* One person: a point over an arc. */
const person = (x, y, s) => dot(x, y - s * 0.98, s * 0.27) + line(curve(x - s * 0.5, x + s * 0.5, y, s * 0.6), f(s * 0.17));

const draw = {
  /* Identity: a quilt cut from the parts of the mark. */
  "branding-creative-design"(w, h) {
    const c = 100, cols = Math.ceil(w / c), rows = Math.ceil(h / c), plan = "ADBCFBEADCDFBAECCBADFEAFCBD";
    let on = "", off = "";
    for (const r of range(rows)) for (const k of range(cols)) {
      const x = k * c, y = r * c, t = plan[(r * 7 + k * 5 + ((r * k) % 3)) % plan.length], solid = (r + k) % 2 === 0;
      const shape = {
        A: `<path d="M${x} ${y + c}A${c} ${c} 0 0 1 ${x + c} ${y}V${y + c}Z"/>`, B: dot(x + 50, y + 50, 31),
        C: `<path d="M${x} ${y}A${c} ${c} 0 0 0 ${x + c} ${y + c}V${y + 62}A62 62 0 0 1 ${x + 38} ${y}Z"/>`, D: `<path d="M${x} ${y + c}A50 50 0 0 1 ${x + c} ${y + c}Z"/>` + dot(x + 50, y + 26, 17),
        E: range(4).map((i) => dot(x + 27 + (i % 2) * 46, y + 27 + (i > 1) * 46, 14)).join(""), F: `<path d="M${x} ${y}H${x + c}A${c} ${c} 0 0 1 ${x} ${y + c}Z"/>`,
      }[t];
      if (solid) { on += `<path d="M${x} ${y}h${c}v${c}h-${c}z"/>`; off += shape; } else on += shape;
    }
    return `<g stroke="currentColor" stroke-width=".8">${on}</g><g class="art__cut" stroke="var(--cut)" stroke-width="1.6">${off}</g>`;
  },
  /* Photography: the arc turned eight times makes an aperture. */
  "photography-film"(w, h) {
    const x = w / 2, y = h * 0.47, R = Math.min(w * 0.4, h * 0.42), m = 26, l = 44;
    const blades = range(8).map((i) => `<g transform="rotate(${i * 45} ${f(x)} ${f(y)})">${line(`M${f(x + R * 0.38)} ${f(y - R * 0.16)}C${f(x + R * 0.1)} ${f(y - R * 0.62)} ${f(x - R * 0.34)} ${f(y - R * 0.9)} ${f(x - R * 0.62)} ${f(y - R * 0.785)}`, 13)}</g>`).join("");
    const corners = [[m, m, 1, 1], [w - m, m, -1, 1], [m, h * 0.94 - m, 1, -1], [w - m, h * 0.94 - m, -1, -1]].map(([a, b, p, q]) => line(`M${f(a + p * l)} ${f(b)}H${f(a)}V${f(b + q * l)}`, 4)).join("");
    return ring(x, y, R, 13) + blades + dot(x, y, R * 0.17) + corners;
  },
  /* Web: the curve in pixels. */
  "web-technology"(w, h) {
    const g = 20, a = w * 0.09, b = w * 0.91, base = h * 0.86, H = h * 0.68;
    let s = "";
    for (let y = g / 2; y < h; y += g) for (let x = g / 2; x < w; x += g) {
      const t = (x - a) / (b - a), top = t < 0 || t > 1 ? base + 99 : base - H * (1 - Math.pow(Math.abs(2 * t - 1), 1.75)), d = y > base ? 99 : Math.abs(y - top) / (1 + Math.abs(2 * t - 1) * 2.4);
      const z = Math.max(2, 17 * (1 - d / 46)); s += `M${f(x - z / 2)} ${f(y - z / 2)}h${f(z)}v${f(z)}h-${f(z)}z`;
    }
    return `<path d="${s}"/>`;
  },
  /* Social: a steady rhythm of posts. */
  "social-media-marketing"(w, h) {
    const rows = [[0.27, 2.4, 0.2], [0.5, 4.4, 0.13], [0.66, 7, 0.075], [0.86, 3.2, 0.15]];
    return rows.map(([y, n, k], r) => { const step = (w / n) * Math.max(1, 1), wide = Math.min(step, h * 0.42), off = -wide * (0.3 + r * 0.17); let s = ""; for (let x = off; x < w + wide; x += wide) s += line(curve(x, x + wide, h * y, h * k), 9) + dot(x, h * y, 13); return s; }).join("");
  },
  /* Creators: one idea, landing in many places. */
  "creators-rush"(w, h) {
    const x = w / 2, y = h * 0.9, ends = range(13).map((i) => { const a = Math.PI * (0.04 + (i / 12) * 0.92), r = [0.94, 0.72, 0.86][i % 3]; return [x - Math.cos(a) * w * 0.47 * r, y - Math.sin(a) * h * 0.8 * r, [15, 9, 21][i % 3]]; });
    return ends.map(([a, b, r]) => line(`M${f(x)} ${f(y)}Q${f(x + (a - x) * 0.18)} ${f(b + (y - b) * 0.12)} ${f(a)} ${f(b)}`, 5) + dot(a, b, r)).join("") + dot(x, y, 34);
  },
  /* Performance: each run lands higher than the last. */
  "performance-marketing"(w, h) {
    const y = h * 0.88, x0 = w * 0.06, step = (w * 0.88) / 5;
    return range(5).map((i) => { const a = x0 + step * i, H = h * [0.12, 0.2, 0.32, 0.48, 0.66][i]; return line(curve(a, a + step, y, H), 17) + dot(a, y, 17); }).join("") + dot(x0 + step * 5, y, 17) + dot(x0 + step * 4.5, y - h * 0.66 - 44, 27);
  },
  /* Google and search: a point on the map that everyone can find. */
  "google-setup-seo"(w, h) {
    const x = w / 2, y = h * 0.74, r = h * 0.17, cy = y - r * 1.72, n = Math.ceil(Math.hypot(w / 2, h) / 42);
    return range(n).map((i) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f((i + 1) * 44)}" ry="${f((i + 1) * 21)}" fill="none" stroke="currentColor" stroke-width="${i < 1 ? 7 : 3.5}"/>`).join("") +
      `<path class="art__cut" d="M${f(x)} ${f(y + 14)}C${f(x - r * 0.4)} ${f(y - r * 0.6)} ${f(x - r - 12)} ${f(cy + r * 0.8)} ${f(x - r - 12)} ${f(cy)}A${f(r + 12)} ${f(r + 12)} 0 0 1 ${f(x + r + 12)} ${f(cy)}C${f(x + r + 12)} ${f(cy + r * 0.8)} ${f(x + r * 0.4)} ${f(y - r * 0.6)} ${f(x)} ${f(y + 14)}Z"/>` +
      `<path fill-rule="evenodd" d="M${f(x)} ${f(y)}C${f(x - r * 0.3)} ${f(y - r * 0.6)} ${f(x - r)} ${f(cy + r * 0.7)} ${f(x - r)} ${f(cy)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(cy)}C${f(x + r)} ${f(cy + r * 0.7)} ${f(x + r * 0.3)} ${f(y - r * 0.6)} ${f(x)} ${f(y)}ZM${f(x - r * 0.42)} ${f(cy)}a${f(r * 0.42)} ${f(r * 0.42)} 0 1 0 ${f(r * 0.84)} 0a${f(r * 0.42)} ${f(r * 0.42)} 0 1 0 -${f(r * 0.84)} 0Z"/>`;
  },
  /* Creators Rush formats */
  local(w, h) {
    const x = w / 2, y = h * 0.43, pts = [[1, 210, 13], [2, 330, 17], [2, 120, 11], [3, 35, 15], [3, 250, 19], [4, 160, 15], [4, 300, 12], [5, 70, 17], [5, 215, 12]];
    return range(6).map((i) => ring(x, y, 46 + i * 42, 3.5)).join("") + dot(x, y, 27) + pts.map(([i, a, r]) => dot(x + Math.cos(a * Math.PI / 180) * (46 + i * 42 - 42 + 42), y + Math.sin(a * Math.PI / 180) * (46 + i * 42), r)).join("");
  },
  page(w, h) {
    const s = h * 0.62, pw = s * 0.52, x = w / 2 - pw / 2, y = h * 0.16;
    const phone = (dx, dy, cls) => `<g class="${cls}" transform="translate(${f(dx)} ${f(dy)})"><rect class="art__cut" x="${f(x)}" y="${f(y)}" width="${f(pw)}" height="${f(s)}" rx="26" stroke="currentColor" stroke-width="7"/>`;
    return phone(-w * 0.27, h * 0.07, "") + `${person(x + w * 0.135, y + s * 0.56, 74)}</g>` + phone(w * 0.27, h * 0.07, "") + `${person(x + pw - w * 0.135, y + s * 0.56, 74)}</g>` +
      phone(0, 0, "") + `<rect x="${f(x)}" y="${f(y)}" width="${f(pw)}" height="${f(s)}" rx="26"/><g class="art__cut"><path d="M${f(x + pw * 0.38)} ${f(y + s * 0.34)}v${f(s * 0.2)}l${f(pw * 0.32)} -${f(s * 0.1)}z"/><rect x="${f(x + 24)}" y="${f(y + s - 62)}" width="${f(pw * 0.6)}" height="9" rx="4.5"/><rect x="${f(x + 24)}" y="${f(y + s - 40)}" width="${f(pw * 0.38)}" height="9" rx="4.5"/></g></g>`;
  },
  campus(w, h) {
    let s = ""; const rows = 5;
    for (const r of range(rows)) { const z = 46 + r * 15, y = h * (0.15 + r * 0.2), gap = z * 1.28, n = Math.ceil(w / gap) + 2; for (const i of range(n)) s += person((i - 0.5 + (r % 2) * 0.5) * gap, y - ((i * 5 + r * 3) % 4 === 0 ? z * 0.24 : 0), z); }
    return s;
  },
  /* The supergraphic rings from the brand kit. */
  rings(w, h) { return range(12).map((i) => ring(w / 2, h, 70 + i * 62, 22)).join("") + dot(w / 2, h, 34); },
  /* About: one team. */
  team(w, h) {
    const n = 7, z = w / (n + 0.2), y = h * 0.86;
    return range(n).map((i) => { const a = w / 2 + (i - n / 2) * z, k = [0.42, 0.56, 0.48, 0.66, 0.5, 0.58, 0.44][i] * h; return line(curve(a, a + z, y, k), 26) + dot(a, y, 25) + dot(a + z, y, 25) + dot(a + z / 2, y - k - 58, 27); }).join("");
  },
};

export const art = (name, w = 400, h = 500) => `<svg class="art" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" fill="currentColor" aria-hidden="true" focusable="false">${draw[name](w, h)}</svg>`;
/* A designed card: art above, the mark and a name on the footer line. */
export const card = (name, { label, soft = false, cls = "" } = {}) => `<div class="card${soft ? " card--soft" : ""}${cls ? ` ${cls}` : ""}"><div class="card__art">${art(name)}</div>${label ? `<p class="card__foot">${icon("mark", "card__mark")}<span>${label}</span></p>` : ""}</div>`;
export const banner = (name) => `<div class="banner">${art(name, 1600, 620)}</div>`;

/* Client cards: their logo, their colours, their own pattern where they have one. */
const rings = (n, step, from) => `<svg class="cc__art" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${range(n).map((i) => ring(450, 300, from + i * step, 9)).join("")}</svg>`;
const ovens = `<svg class="cc__art" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${range(8).map((i) => { const r = 270 + i * 52; return `<path d="M${450 - r} 620V${400}A${r} ${r} 0 0 1 ${450 + r} 400V620" fill="none" stroke="currentColor" stroke-width="16"/>`; }).join("")}</svg>`;
const logo = (src, w, h, cls = "") => `<img class="cc__logo ${cls}" src="${src}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async">`;
const clients = {
  "melukote-cafe": () => `<div class="cc" style="--g:#EBD9B8;--c:#5A2F16">${rings(11, 40, 186)}${logo("/assets/clients/melukote.webp", 240, 240, "cc__logo--round")}</div>`,
  tesorio: () => `<div class="cc" style="--g:#4A2113;--c:#7A3A20">${ovens}${logo("/assets/clients/tesorio-mark-600.webp", 600, 578, "cc__logo--stack")}</div>`,
  "nook-43": () => `<div class="cc cc--check" style="--g:#2A1A12">${logo("/assets/clients/nook-43.webp", 670, 240, "cc__logo--plate")}</div>`,
  "quarter-stories": () => `<div class="cc" style="--g:#3A0A12"><img class="cc__fill" src="/media/work/quarter-stories/crest-960.webp" alt="" width="960" height="540" loading="lazy" decoding="async"></div>`,
};
export const clientGround = { "melukote-cafe": "#5A2F16", tesorio: "#4A2113", "nook-43": "#8F4526", "quarter-stories": "#3A0A12" };
export const clientCard = (slug) => clients[slug]?.();
/* Website clients: the logo over a pattern drawn from the brand's own shapes. */
const motif = (body) => `<svg class="cc__art" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
const petal = `<path d="M0 -8C14 -26 14 -50 0 -70C-14 -50 -14 -26 0 -8Z"/>`;
const anise = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="currentColor">${range(8).map((i) => `<g transform="rotate(${i * 45})">${petal}</g>`).join("")}</g>`;
const gem = (x, y) => `<path d="M${x} ${y - 13}L${x + 10} ${y}L${x} ${y + 13}L${x - 10} ${y}Z" fill="currentColor"/>`;
const site = (slug, ext, w, h, ground, color, pattern) => `<div class="cc cc--${slug}" style="--g:${ground};--c:${color}">${pattern}${logo(`/assets/clients/${slug}.${ext}`, w, h)}</div>`;
const sites = {
  lmf: () => site("lmf", "webp", 412, 400, "#0B0B0C", "#fff", pic("lmf/pattern-compass", { eager: true, cls: "cc__photo" })),
  "the-possah": () => site("the-possah", "webp", 453, 77, "#1F3A2D", "#6F8A6C", motif(`${range(5).map((i) => `<rect x="${60 + i * 26}" y="${-60 + i * 26}" width="${1080 - i * 52}" height="${720 - i * 52}" fill="none" stroke="currentColor" stroke-width="1.5" opacity="${1 - i * 0.16}"/>`).join("")}${gem(600, 180)}${gem(600, 440)}`)),
  velmont: () => site("velmont", "webp", 1000, 112, "#EDE8DF", "#CFC6B8", motif(range(13).map((i) => `<path d="M${i * 100} -10V610M-10 ${i * 100}H1210M${i * 100 - 50} -10V610" fill="none" stroke="currentColor" stroke-width="${i % 3 ? 1 : 2.5}"/>`).join(""))),
  zingara: () => site("zingara", "webp", 545, 489, "#1C1A18", "#4A221D", motif(range(5).flatMap((r) => range(9).filter((c) => !(r === 2 && c === 4)).map((c) => anise(c * 160 - 40 + (r % 2) * 80, r * 140 + 20, 0.85))).join(""))),
  assetly: () => site("assetly", "webp", 263, 267, "#20241A", "#39402D", motif(range(20).filter((i) => i < 7 || i > 12).map((i) => { const h = 90 + ((i * 7) % 11) * 38; return `<rect x="${i * 60 + 6}" y="${600 - h}" width="48" height="${h}" fill="currentColor"/>`; }).join(""))),
  "fitness-garage": () => site("fitness-garage", "webp", 1000, 287, "#0C0C0C", "#2C2C2E", motif(range(9).map((i) => ring(600, 300, 90 + i * 74, i % 2 ? 26 : 8)).join(""))),
  "aivora-india": () => site("aivora-india", "webp", 914, 262, "#0E2F57", "#2F7FC4", motif(range(120).map((i) => { const x = (i * 97) % 1200, y = (i * 53) % 600, d = Math.hypot(x - 600, y - 300) / 670; return d < 0.34 ? "" : `<rect x="${x}" y="${y}" width="${f(8 + d * 34)}" height="${f(8 + d * 34)}" fill="currentColor" opacity="${f(0.12 + d * 0.5)}"/>`; }).join(""))),
  nuanse: () => site("nuanse", "png", 128, 184, "#F0E7D8", "#131F4B", motif(`<circle cx="600" cy="300" r="190" fill="currentColor"/>`)),
};
/* The client's logo and pattern, large, at the top of their own page. */
export const brandCover = (slug) => slug === "quarter-stories"
  ? pic("quarter-stories/crest", { eager: true, cls: "brand__crest" })
  : (clients[slug] || sites[slug])().replace('loading="lazy" decoding="async"', 'fetchpriority="high"');
/* The lettering closest to each brand; everyone else uses the ARC display font. */
export const brandFont = { tesorio: "playfair-display-800", "nook-43": "fraunces-500", lmf: "unbounded-700", "the-possah": "playfair-display-500", velmont: "manrope-600", zingara: "cormorant-garamond-600", assetly: "dm-serif-display-400", "fitness-garage": "bebas-neue-400", "aivora-india": "space-grotesk-700", nuanse: "dm-serif-display-400" };
