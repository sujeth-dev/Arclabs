// Dev only. One-tone versions of the client logos for the moving strip on Home.
// White on transparent; the page turns them dark in the light theme.
// Usage: node scripts/media/client-logos.mjs
import { mkdir } from "node:fs/promises";
import sharp from "sharp";
const dir = "assets/clients", out = `${dir}/mono`, H = 160;
/* shape: the logo's outline. light: only its bright parts. dark: only its dark parts.
   The last numbers: how much of the height to keep, then a stronger cut-off for the left part of the logo. */
const logos = {
  melukote: ["melukote.webp", "dark"], tesorio: ["tesorio.webp", "shape"], "nook-43": ["nook-43.webp", "shape"], "quarter-stories": ["quarter-stories.webp", "shape"],
  lmf: ["lmf.webp", "shape"], "the-possah": ["the-possah.webp", "shape"], velmont: ["velmont.webp", "shape"], zingara: ["zingara.webp", "shape"],
  assetly: ["assetly.webp", "light", 0.8], "fitness-garage": ["fitness-garage.webp", "light"], "aivora-india": ["aivora-india.webp", "light", 1, 0.55, 0.43], nuanse: ["nuanse.png", "shape"],
};
await mkdir(out, { recursive: true });
for (const [name, [file, mode, keep = 1, strong = 0.2, until = 1]] of Object.entries(logos)) {
  const m = await sharp(`${dir}/${file}`).metadata();
  const { data, info } = await sharp(`${dir}/${file}`).extract({ left: 0, top: 0, width: m.width, height: Math.round(m.height * keep) }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
    const from = (i / 4) % info.width < info.width * until ? strong : 0.2;
    const part = mode === "shape" ? 1 : Math.min(1, Math.max(0, mode === "light" ? (lum - from) / Math.min(0.45, 0.95 - from) : (0.75 - lum) / 0.35));
    data[i + 3] = Math.round(data[i + 3] * part); data[i] = data[i + 1] = data[i + 2] = 255;
  }
  const cut = await sharp(await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()).trim({ background: { r: 255, g: 255, b: 255, alpha: 0 }, threshold: 8 }).png().toBuffer();
  const r = await sharp(cut).resize({ height: H, withoutEnlargement: true }).webp({ quality: 85, alphaQuality: 90 }).toFile(`${out}/${name}.webp`);
  console.log(name, r.width, r.height, `${Math.round(r.size / 102.4) / 10}KB`);
}
