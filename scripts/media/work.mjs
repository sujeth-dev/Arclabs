// Dev only. Turns approved source photos and films into web media for /work/.
// Reads media/_raw/sources.mjs (git-ignored: it holds machine paths).
// Writes media/work/<client>/… and data/media.js (sizes for every still and film).
// Usage: node scripts/media/work.mjs [filter] [--force]
import { mkdir, stat, writeFile, rm } from "node:fs/promises";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { spawn } from "node:child_process";
import sharp from "sharp";

/* A lighter poster for phones. */
const small = async (png, base) => { const { width, height } = await sharp(png).metadata(); await sharp(png).resize({ width: Math.min(width, width > height ? 720 : 560) }).avif({ quality: 48 }).toFile(`${base}-poster-sm.avif`); };
sharp.concurrency(2); sharp.cache(false);

const { stills, films, reel } = await import(pathToFileURL("media/_raw/sources.mjs"));
const args = process.argv.slice(2), only = args.find((a) => !a.startsWith("--")), force = args.includes("--force") && !only; // a filter already redoes what it matches
const has = (f) => stat(f).then(() => true, () => false);
const ff = (a) => new Promise((ok, no) => {
  const p = spawn("ffmpeg", ["-v", "error", "-nostdin", "-y", ...a]); let e = "";
  p.stderr.on("data", (d) => (e += d)); p.on("close", (c) => (c ? no(new Error(e.slice(0, 400))) : ok()));
});
const manifest = { stills: {}, films: {} };
async function pool(list, n, fn) { const q = [...list]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) { const x = q.shift(); try { await fn(x); } catch (e) { console.log("ERR", x.out, e.message); process.exitCode = 1; } } })); }

await pool(stills, 3, async (s) => {
  const base = `media/work/${s.out}`, [rw, rh] = s.r || [0, 0];
  const run = force || (only && s.out.includes(only)) || !(await has(`${base}-480.webp`));
  let src = s.src, tmp = null;
  if (s.t !== undefined && run) { tmp = `media/_raw/${s.out.replace("/", "_")}.png`; await ff(["-ss", String(s.t), "-i", src, "-frames:v", "1", tmp]); src = tmp; }
  const max = s.max || 1600;
  let w = max, h = rw ? Math.round(max * rh / rw) : 0;
  if (run) {
    await mkdir(dirname(base), { recursive: true });
    let img = sharp(await sharp(src).rotate().toBuffer());
    const m = await img.metadata();
    let box = { left: 0, top: 0, width: m.width, height: m.height };
    if (s.box) box = { left: Math.round(s.box[0] * m.width), top: Math.round(s.box[1] * m.height), width: Math.round(s.box[2] * m.width), height: Math.round(s.box[3] * m.height) };
    if (rw) { // crop to ratio around a focus point
      const cw = Math.min(box.width, box.height * rw / rh) / (s.zoom || 1), ch = cw * rh / rw, [fx, fy] = s.f || [0.5, 0.5];
      box = { left: Math.round(box.left + (box.width - cw) * fx), top: Math.round(box.top + (box.height - ch) * fy), width: Math.floor(cw), height: Math.floor(ch) };
    }
    img = img.extract(box);
    if (s.wb) img = img.removeAlpha().linear(s.wb, [0, 0, 0]);
    if (s.grade) { const [g, sat, a, b] = s.grade; if (g !== 1) img = img.gamma(g, 1 + (g - 1) * 0); img = img.modulate({ saturation: sat }); if (a) img = img.linear(a, b || 0); }
    const buf = await img.png({ compressionLevel: 1 }).toBuffer();
    w = Math.min(max, box.width); h = Math.round(w * box.height / box.width);
    const widths = [480, 960, 1600, 2200].filter((x) => x < w).concat(w);
    for (const x of widths) {
      const r = sharp(buf).resize(x);
      await r.clone().webp({ quality: s.q || 76 }).toFile(`${base}-${x}.webp`);
      await r.clone().avif({ quality: (s.q || 76) - 24, effort: 4 }).toFile(`${base}-${x}.avif`);
    }
    if (!widths.includes(480)) await sharp(buf).resize(Math.min(480, w)).webp({ quality: 76 }).toFile(`${base}-480.webp`);
    await writeFile(`media/_raw/${s.out.replace("/", "_")}.json`, JSON.stringify({ w, h, widths }));
    if (tmp) await rm(tmp);
    console.log("still", s.out, w, h);
  }
  const { default: d } = await import(pathToFileURL(`media/_raw/${s.out.replace("/", "_")}.json`), { with: { type: "json" } });
  manifest.stills[s.out] = d;
});

await pool(films, 2, async (f) => {
  const base = `media/work/${f.out}`, [W, H] = f.size;
  if (force || (only && f.out.includes(only)) || !(await has(`${base}.mp4`))) {
    await mkdir(dirname(base), { recursive: true });
    const vf = `${f.crop ? `crop=${f.crop},` : ""}scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H},${f.vf ? f.vf + "," : ""}fps=${f.fps || 25},format=yuv420p`;
    await ff([...(f.ss ? ["-ss", String(f.ss)] : []), "-i", f.src, ...(f.t ? ["-t", String(f.t)] : []), "-an", "-map_metadata", "-1", "-vf", vf, "-c:v", "libx264", "-preset", "slow", "-crf", String(f.crf || 28), "-maxrate", f.rate || "1500k", "-bufsize", "3000k", "-movflags", "+faststart", `${base}.mp4`]);
    await ff(["-ss", String(f.poster ?? 0.5), "-i", `${base}.mp4`, "-frames:v", "1", `media/_raw/p.${f.out.replace("/", "_")}.png`]);
    const png = `media/_raw/p.${f.out.replace("/", "_")}.png`;
    await sharp(png).webp({ quality: 74 }).toFile(`${base}-poster.webp`); await sharp(png).avif({ quality: 50 }).toFile(`${base}-poster.avif`); await small(png, base); await rm(png);
    console.log("film", f.out);
  }
  const st = await stat(`${base}.mp4`);
  manifest.films[f.out] = { w: W, h: H, kb: Math.round(st.size / 1024) };
});

for (const [name, W, H] of [["reel/arc-showreel", 1280, 720], ["reel/arc-showreel-tall", 720, 900]]) {
  const base = `media/work/${name}`;
  if (force || (only && name.includes(only)) || !(await has(`${base}.mp4`))) {
    await mkdir(dirname(base), { recursive: true });
    const parts = [];
    for (let i = 0; i < reel.length; i++) {
      const s = reel[i], still = /\.(jpe?g|png)$/i.test(s.src), out = `media/_raw/seg${i}-${W}.mp4`, n = Math.round(s.d * 25);
      const fy = s.fy ?? 0.5, fx = s.fx ?? 0.5;
      const fit = `scale=${W * 1.0}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H}:(iw-ow)*${fx}:(ih-oh)*${fy}`;
      const vf = still
        ? `scale=${W * 2}:${H * 2}:force_original_aspect_ratio=increase,crop=${W * 2}:${H * 2}:(iw-ow)*${fx}:(ih-oh)*${fy},zoompan=z='1+0.0016*on':d=${n}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=${W}x${H}:fps=25`
        : `${fit}${s.vf ? "," + s.vf : ""},fps=25`;
      await ff([...(still ? [] : ["-ss", String(s.ss || 0)]), "-i", s.src, ...(still ? ["-frames:v", String(n)] : ["-t", String(s.d)]), "-an", "-vf", vf + ",setsar=1,format=yuv420p", "-c:v", "libx264", "-preset", "fast", "-crf", "14", out]);
      parts.push(out);
    }
    await writeFile("media/_raw/reel.txt", parts.map((p) => `file '${p.split("/").pop()}'`).join("\n"));
    await ff(["-f", "concat", "-safe", "0", "-i", "media/_raw/reel.txt", "-map_metadata", "-1", "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-maxrate", "1900k", "-bufsize", "3800k", "-movflags", "+faststart", `${base}.mp4`]);
    await ff(["-i", `${base}.mp4`, "-frames:v", "1", "media/_raw/reelp.png"]);
    await sharp("media/_raw/reelp.png").webp({ quality: 74 }).toFile(`${base}-poster.webp`); await sharp("media/_raw/reelp.png").avif({ quality: 50 }).toFile(`${base}-poster.avif`); await small("media/_raw/reelp.png", base);
    for (const p of [...parts, "media/_raw/reelp.png"]) await rm(p);
    console.log("reel", name);
  }
  manifest.films[name] = { w: W, h: H, kb: Math.round((await stat(`${base}.mp4`)).size / 1024) };
}
const sort = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
await writeFile("data/media.js", `// Generated by scripts/media/work.mjs. Sizes of every still and film in /media/work/.\nexport const stills = ${JSON.stringify(sort(manifest.stills), null, 1).replace(/\n\s{2,}/g, " ")};\nexport const films = ${JSON.stringify(sort(manifest.films), null, 1).replace(/\n\s{2,}/g, " ")};\n`);
console.log(Object.keys(manifest.stills).length, "stills", Object.keys(manifest.films).length, "films");
