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

/* The Creators Rush map: your brand in the middle, creators on the rings around it, small points always in orbit.
   Each creator carries the goals it helps with (g1 to g4), so the page can light up one set. */
const creators = [["Food", "g1 g3", 1, 285], ["Music", "g2 g4", 2, 25], ["Homes", "g3", 2, 160], ["Families", "g1", 3, 222], ["Students", "g4 g2", 3, 68], ["City life", "g1 g2", 4, 318], ["Fitness", "g4", 4, 112], ["Style", "g2 g3", 5, 184]];
const orbits = [[[210, 13]], [[330, 17], [120, 11]], [[35, 12], [250, 18], [140, 10]], [[165, 15], [300, 11]], [[75, 17], [215, 12], [350, 14]], [[20, 13], [140, 17], [265, 11]]];
export function net(w, h, { labels = true, top = 0.5 } = {}) {
  const cx = w / 2, cy = h * top, k = labels ? w / 900 : w / 600, first = labels ? 118 * k : 46, step = labels ? (w * 0.485 - first) / 5 : 42, big = w > 700;
  const R = (i) => first + i * step, spot = (i, deg) => [cx + Math.cos(deg * Math.PI / 180) * R(i), cy + Math.sin(deg * Math.PI / 180) * R(i)];
  const rings = range(6).map((i) => ring(cx, cy, R(i), labels ? f(3.4 * k) : 3.5)).join("");
  const moving = orbits.map((l, i) => `<g class="net__orbit" style="transform-origin:${f(cx)}px ${f(cy)}px;--turn:${i % 2 ? -360 : 360}deg;--t:${[44, 58, 72, 90, 108, 130][i]}s">${l.map(([d, r]) => dot(...spot(i, d), labels ? r * k * 0.85 : r)).join("")}</g>`).join("");
  const nodes = labels ? creators.map(([name, goals, i, d]) => {
    const [x, y] = spot(i, d), r = big ? 21 : 17, size = big ? 27 : 25;
    return `<g class="n ${goals}"><circle class="n__halo" cx="${f(x)}" cy="${f(y)}" r="${f(r * 1.75)}"/><circle class="n__disc" cx="${f(x)}" cy="${f(y)}" r="${r}"/><text x="${f(x)}" y="${f(y + r * 1.75 + size * 0.92)}" text-anchor="middle" style="font-size:${size}px">${name}</text></g>`;
  }).join("") : "";
  const s = labels ? k * 0.92 : 0, b = labels ? 72 * k : 27;
  return `${rings}${moving}<g class="net__brand"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(b)}"/>${labels ? `<g class="net__mark" transform="translate(${f(cx)} ${f(cy + 4 * s)}) scale(${f(s * 100) / 100})">${dot(0, -36, 13)}<path d="${curve(-38, 38, 22, 40)}"/>${dot(-38, 22, 13)}${dot(38, 22, 13)}</g>` : ""}</g>${nodes}`;
}

/* Shared parts for the brand kit and the profile. Solid boxes sit in ink, soft boxes in a tint; "cut" shapes take the ground colour. */
const box = (x, y, w, h, r = 14) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}"/>`;
const soft = (x, y, w, h, r) => `<g opacity=".12">${box(x, y, w, h, r)}</g>`;
const cut = (body) => `<g class="art__cut art__ink">${body}</g>`;
const word = (x, y, size, t, extra = "") => `<text class="art__word" x="${f(x)}" y="${f(y)}" font-size="${f(size)}" ${extra}>${t}</text>`;
/* The ARC mark, centred, s wide. */
const mark = (x, y, s) => dot(x, y - s * 0.33, s * 0.145) + `<path d="${curve(x - s * 0.36, x + s * 0.36, y + s * 0.3, s * 0.42)}" fill="none" class="art__line" stroke-width="${f(s * 0.1)}"/>` + dot(x - s * 0.36, y + s * 0.3, s * 0.145) + dot(x + s * 0.36, y + s * 0.3, s * 0.145);
/* Nested arches, w wide, standing on y. */
const arches = (x, y, w, n = 4) => range(n).map((i) => { const r = (w / 2) * (1 - i / n) - w * 0.03; return `<path d="M${f(x - r)} ${f(y)}V${f(y - w * 0.25)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y - w * 0.25)}V${f(y)}" fill="none" class="art__line" stroke-width="${f(w * 0.06)}"/>`; }).join("");
const target = (x, y, r, n = 3) => range(n).map((i) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * (1 - i / n))}" fill="none" class="art__line" stroke-width="${f(r * 0.11)}"/>`).join("") + dot(x, y, r * 0.12);

const draw = {
  /* Identity: a brand kit laid out on a table. Logo, type, colour, pattern and card. */
  "branding-creative-design"(w, h) {
    const wide = w > h, g = wide ? 18 : 12, p = wide ? 28 : 18, t = wide ? p : 42, W = w - p * 2, H = h - t - (wide ? p : 30);
    const logo = (x, y, a, b) => box(x, y, a, b) + cut(mark(x + a / 2, y + b / 2, Math.min(a, b) * 0.56));
    const icon = (x, y, a, b) => { const q = Math.min(a, b) * 0.62; return soft(x, y, a, b) + box(x + (a - q) / 2, y + (b - q) / 2, q, q, f(q * 0.24)) + cut(mark(x + a / 2, y + b / 2, q * 0.56)); };
    const type = (x, y, a, b) => { const z = Math.min(b * 0.72, a * 0.62); return soft(x, y, a, b) + word(x + a / 2, y + b / 2 + z * 0.35, z, "Aa", 'text-anchor="middle"'); };
    const colour = (x, y, a, b) => { const r = Math.min(a / 2.9, b / 2 - 2); return [1, 0.55, 0.28, 0.12].map((o, i) => { const c = (a - g * 0.6 * 3) / 4; return `<g opacity="${o}">${box(x + i * (c + g * 0.6), y, c, b, f(Math.min(c / 2, r)))}</g>`; }).join(""); };
    const pattern = (x, y, a, b) => { const n = Math.max(2, Math.round(a / (wide ? 92 : 58))), c = a / n, m = Math.ceil(b / c), id = `kit-${w}-${f(x)}`.replace(".", "-"); return `<clipPath id="${id}">${box(x, y, a, b)}</clipPath>` + box(x, y, a, b) + `<g clip-path="url(#${id})">${cut(range(m).map((j) => range(n).map((i) => (i + j) % 2 ? dot(x + (i + 0.5) * c, y + (j + 0.5) * c, c * 0.3) : arches(x + (i + 0.5) * c, y + (j + 1) * c - c * 0.12, c * 0.84, 3)).join("")).join(""))}</g>`; };
    const cards = (x, y, a, b) => { const cw = Math.min(a * 0.68, b * 1.02), ch = cw * 0.6, X = x + a / 2, Y = y + b / 2; return soft(x, y, a, b) + `<g transform="rotate(-9 ${f(X)} ${f(Y)})"><g class="art__cut"><rect x="${f(X - cw * 0.38)}" y="${f(Y - ch * 0.2)}" width="${f(cw)}" height="${f(ch)}" rx="6"/></g>` + word(X + cw * 0.16, Y + ch * 0.66, cw * 0.1, "Hello.") + box(X - cw * 0.62, Y - ch * 0.72, cw, ch, 6) + cut(mark(X - cw * 0.12, Y - ch * 0.22, ch * 0.42)) + "</g>"; };
    if (wide) {
      const c = (W - g * 3) / 4, top = (H - g) * 0.56, low = H - g - top, y2 = p + top + g, x = (i) => p + i * (c + g);
      return logo(x(0), p, c * 1.3, H) + type(x(0) + c * 1.3 + g, p, c * 0.95, top) + colour(x(0) + c * 1.3 + g, y2, c * 0.95, low) + pattern(x(0) + c * 2.25 + g * 2, p, c * 0.85, H) + cards(x(0) + c * 3.1 + g * 3, p, c * 0.9, top) + icon(x(0) + c * 3.1 + g * 3, y2, c * 0.9, low);
    }
    const a = (W - g) * 0.6, b = W - g - a, r1 = H * 0.4, r2 = H * 0.25, r3 = H - r1 - r2 - g * 2, y2 = t + r1 + g, y3 = y2 + r2 + g;
    return logo(p, t, a, r1) + type(p + a + g, t, b, r1 * 0.5 - g / 2) + icon(p + a + g, t + r1 * 0.5 + g / 2, b, r1 * 0.5 - g / 2) + colour(p, y2, W, r2 * 0.62) + pattern(p, y3 - r2 * 0.38, b, r3 + r2 * 0.38) + cards(p + b + g, y3 - r2 * 0.38, a, r3 + r2 * 0.38);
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
  /* Social: a brand's profile, with the posts doing the talking. No counts, since this is not a real account. */
  "social-media-marketing"(w, h) {
    const wide = w > h, u = wide ? h / 620 : 1;
    const post = (i, x, y, c) => { // one square post
      const X = x + c / 2, Y = y + c / 2, dark = i % 2 === 0, reel = `<path d="M${f(x + c * 0.8)} ${f(y + c * 0.09)}l${f(c * 0.11)} ${f(c * 0.065)}l-${f(c * 0.11)} ${f(c * 0.065)}Z"/>`;
      const body = [
        () => target(X, Y, c * 0.34), () => arches(X, y + c, c * 0.8, 4), () => mark(X, Y, c * 0.56),
        () => dot(X, Y, c * 0.3) + reel, () => word(X, Y + c * 0.08, c * 0.24, "New.", 'text-anchor="middle"'), () => range(9).map((k) => dot(x + c * (0.24 + (k % 3) * 0.26), y + c * (0.24 + Math.floor(k / 3) * 0.26), c * 0.075)).join(""),
        () => word(X, Y + c * 0.08, c * 0.24, "Open.", 'text-anchor="middle"'), () => person(X, Y + c * 0.22, c * 0.5).replaceAll('stroke="currentColor"', 'class="art__line"') + reel, () => range(4).map((k) => { const q = c * 0.2, X1 = x + c * (0.28 + (k % 2) * 0.44), Y1 = y + c * (0.28 + (k >> 1) * 0.44), t = k % 3 ? 1 : -1; return `<path d="M${f(X1)} ${f(Y1 - q)}A${f(q)} ${f(q)} 0 0 ${t > 0 ? 1 : 0} ${f(X1)} ${f(Y1 + q)}Z"/>`; }).join(""),
      ][i % 9]();
      return dark ? box(x, y, c, c, 0) + cut(body) : soft(x, y, c, c, 0) + body;
    };
    const face = (x, y, r) => ring(x, y, r, f(r * 0.07)) + dot(x, y, r * 0.86) + cut(mark(x, y, r * 0.95));
    const pill = (x, y, a, b, t, solid) => (solid ? box(x, y, a, b, f(b * 0.28)) : soft(x, y, a, b, f(b * 0.28))) + (solid ? cut : (v) => v)(word(x + a / 2, y + b * 0.67, b * 0.48, t, 'text-anchor="middle"'));
    const stat = (x, y, z, t, k) => box(x - z * k / 2, y - z * 1.75, z * k, z * 0.8, f(z * 0.4)) + word(x, y + z * 0.35, z, t, 'text-anchor="middle"');
    if (wide) {
      const side = w * 0.36, x = w * 0.045, c = (w - side) / 4, r = 82 * u, n = Math.ceil(h / c);
      return face(x + r, h * 0.3, r) + word(x + r * 2 + 34 * u, h * 0.3 - 6 * u, 50 * u, "Your brand") + `<g opacity=".6">${word(x + r * 2 + 34 * u, h * 0.3 + 38 * u, 26 * u, "Worth a follow.")}</g>`
        + ["Posts", "Followers", "Following"].map((t, i) => stat(x + (66 + i * 168) * u, h * 0.62, 25 * u, t, [2, 3, 2.4][i])).join("")
        + pill(x, h * 0.72, 224 * u, 62 * u, "Follow", true) + pill(x + 240 * u, h * 0.72, 224 * u, 62 * u, "Message")
        + range(n).map((j) => range(4).map((i) => post([0, 1, 2, 3, 7, 6, 5, 8][(j * 4 + i) % 8], side + i * c + 3, j * c + 3, c - 6)).join("")).join("");
    }
    const p = 20, c = w / 3, top = 214; // cards crop about 26 from the top and bottom
    return face(64, 88, 40) + ["Posts", "Followers", "Following"].map((t, i) => stat(166 + i * 88, 94, 15, t, [1.8, 3, 2.4][i])).join("")
      + word(p, 152, 19, "Your brand") + pill(p, 164, 174, 36, "Follow", true) + pill(p + 186, 164, 174, 36, "Message")
      + range(3).map((j) => range(3).map((i) => post(j * 3 + i, i * c + (i ? 1.5 : 0), top + j * c + 1.5, c - (i === 1 ? 3 : 1.5))).join("")).join("");
  },
  /* Creators: one brand, and the people who keep it moving. */
  "creators-rush"(w, h) { return net(w, h, { labels: false, top: 0.46 }); },
  /* Performance: every column stands higher than the last, and the point keeps rising. */
  "performance-marketing"(w, h) {
    const n = w > h ? 12 : 6, c = w / n, b = c * 0.76, r = b / 2;
    return range(n).map((i) => {
      const x = c * (i + 0.5), t = i / (n - 1), H = h * (0.1 + 0.62 * Math.pow(t, 1.5)), y = h - H, bar = (q) => `M${f(x - q)} ${f(h + 20)}V${f(y + r)}A${f(q)} ${f(q)} 0 0 1 ${f(x + q)} ${f(y + r)}V${f(h + 20)}`;
      return (i % 2 ? [0.9, 0.52, 0.14].map((k) => `<path d="${bar(r * k)}" fill="none" stroke="currentColor" stroke-width="${f(r * 0.2)}"/>`).join("") : `<path d="${bar(r)}Z"/>`) + dot(x, y - r * 0.72, r * (0.24 + t * 0.26));
    }).join("");
  },
  /* Google and search: a point on the map that everyone can find. */
  "google-setup-seo"(w, h) {
    const x = w / 2, y = h * 0.74, r = h * 0.17, cy = y - r * 1.72, n = Math.ceil(Math.hypot(w / 2, h) / 42);
    return range(n).map((i) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f((i + 1) * 44)}" ry="${f((i + 1) * 21)}" fill="none" stroke="currentColor" stroke-width="${i < 1 ? 7 : 3.5}"/>`).join("") +
      `<path class="art__cut" d="M${f(x)} ${f(y + 14)}C${f(x - r * 0.4)} ${f(y - r * 0.6)} ${f(x - r - 12)} ${f(cy + r * 0.8)} ${f(x - r - 12)} ${f(cy)}A${f(r + 12)} ${f(r + 12)} 0 0 1 ${f(x + r + 12)} ${f(cy)}C${f(x + r + 12)} ${f(cy + r * 0.8)} ${f(x + r * 0.4)} ${f(y - r * 0.6)} ${f(x)} ${f(y + 14)}Z"/>` +
      `<path fill-rule="evenodd" d="M${f(x)} ${f(y)}C${f(x - r * 0.3)} ${f(y - r * 0.6)} ${f(x - r)} ${f(cy + r * 0.7)} ${f(x - r)} ${f(cy)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(cy)}C${f(x + r)} ${f(cy + r * 0.7)} ${f(x + r * 0.3)} ${f(y - r * 0.6)} ${f(x)} ${f(y)}ZM${f(x - r * 0.42)} ${f(cy)}a${f(r * 0.42)} ${f(r * 0.42)} 0 1 0 ${f(r * 0.84)} 0a${f(r * 0.42)} ${f(r * 0.42)} 0 1 0 -${f(r * 0.84)} 0Z"/>`;
  },
  /* A point and who it reaches */
  local(w, h) {
    const x = w / 2, y = h * 0.43, pts = [[1, 210, 13], [2, 330, 17], [2, 120, 11], [3, 35, 15], [3, 250, 19], [4, 160, 15], [4, 300, 12], [5, 70, 17], [5, 215, 12]];
    return range(6).map((i) => ring(x, y, 46 + i * 42, 3.5)).join("") + dot(x, y, 27) + pts.map(([i, a, r]) => dot(x + Math.cos(a * Math.PI / 180) * (46 + i * 42 - 42 + 42), y + Math.sin(a * Math.PI / 180) * (46 + i * 42), r)).join("");
  },
  /* The supergraphic rings from the brand kit. */
  rings(w, h) { return range(12).map((i) => ring(w / 2, h, 70 + i * 62, 22)).join("") + dot(w / 2, h, 34); },
  /* About: one team around one table, seen from above. */
  team(w, h) {
    const k = Math.min(w / 1600, h / 620), at = (x, y, a, body, z = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${z})">${body}</g>`;
    const tint = (o, body) => `<g opacity="${o}">${body}</g>`, bar = (x, y, a, b, r = 6) => box(x, y, a, b, r);
    const seat = (x, y, a, full) => at(x, y, a, tint(full ? 1 : 0.5, `<path d="M-64 16A64 54 0 0 1 64 16Z"/>`) + cut(dot(0, -4, 38)) + tint(full ? 1 : 0.5, dot(0, -4, 30)));
    const laptop = bar(-130, -95, 260, 170, 14) + cut(bar(-116, -81, 232, 142)) + bar(-100, -64, 90, 14, 7) + tint(0.2, bar(-100, -40, 120, 84)) + bar(32, -64, 68, 108) + bar(-150, 80, 300, 16, 8);
    const swatches = [0.3, 0.52, 0.76, 1].map((o, i) => `<g transform="rotate(${-30 + i * 20} 0 90)">${cut(bar(-31, -98, 62, 196, 12))}${tint(o, bar(-28, -95, 56, 190, 10))}</g>`).join("") + cut(dot(0, 72, 8));
    const camera = bar(-95, -60, 190, 130, 20) + bar(-40, -84, 80, 40, 12) + cut(dot(0, 6, 46)) + dot(0, 6, 32) + cut(dot(0, 6, 12) + dot(68, -34, 8));
    const phone = bar(-48, -95, 96, 190, 20) + cut(bar(-39, -84, 78, 168, 12)) + dot(0, -50, 20) + range(6).map((i) => tint(i % 2 ? 0.25 : 1, bar(-34.5 + (i % 3) * 24, -14 + Math.floor(i / 3) * 24, 21, 21, 2))).join("") + bar(-30, 48, 60, 16, 8);
    const cup = cut(dot(0, 0, 58)) + ring(0, 0, 58, 8) + dot(0, 0, 40) + line("M56 -14C92 -20 92 26 54 22", 10);
    const row = [360, 580, 800, 1020, 1240];
    return `<g transform="translate(${f((w - 1600 * k) / 2)} ${f((h - 620 * k) / 2)}) scale(${+k.toFixed(4)})">${row.map((x, i) => seat(x, 82, 0, i % 2 === 0) + seat(x, 538, 180, i % 2 === 1)).join("")}${seat(150, 310, -90, true)}${seat(1450, 310, 90, true)}${soft(200, 128, 1200, 364, 182)}`
      + at(372, 310, -8, laptop, 0.8) + at(584, 318, 0, swatches, 0.78) + dot(800, 310, 86) + cut(mark(800, 310, 98)) + at(1002, 310, -10, camera, 0.8) + at(1156, 310, 12, phone, 0.8) + at(1284, 310, 0, cup, 0.75) + "</g>";
  },
};

export const netArt = (w, h, cls) => `<svg class="net__svg ${cls}" viewBox="0 0 ${w} ${h}" fill="currentColor" aria-hidden="true" focusable="false">${net(w, h)}</svg>`;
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
/* In grids, a website shows its logo instead of a screenshot when the project asks for it. */
export const siteCard = (slug) => sites[slug]();
/* The client's logo and pattern, large, at the top of their own page. Nook 43 shows the room itself. */
export const brandCover = (slug) => slug === "nook-43"
  ? `<div class="cc cc--room">${pic("nook-43/garden-room", { eager: true, cls: "cc__photo" })}${logo("/assets/clients/nook-43.webp", 670, 240, "cc__logo--plate").replace(' loading="lazy" decoding="async"', "")}</div>`
  : slug === "quarter-stories"
  ? pic("quarter-stories/crest", { eager: true, cls: "brand__crest" })
  : (clients[slug] || sites[slug])().replace('loading="lazy" decoding="async"', 'fetchpriority="high"');
/* The lettering closest to each brand; everyone else uses the ARC display font. */
export const brandFont = { tesorio: "playfair-display-800", "nook-43": "fraunces-500", lmf: "unbounded-700", "the-possah": "playfair-display-500", velmont: "manrope-600", zingara: "cormorant-garamond-600", assetly: "dm-serif-display-400", "fitness-garage": "bebas-neue-400", "aivora-india": "space-grotesk-700", nuanse: "dm-serif-display-400" };
