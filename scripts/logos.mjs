// Client logos: assets/logos-raw/*.png → public/img/logos/<name>.{png,webp}
// Keys out the flat background colour (sampled from the corners), trims, and fits each mark into a
// 480×160 box so the strip renders at a uniform optical size. CSS handles greyscale.
//
// Size and quality (18 Nov 2026): the strip draws a mark at most 68px tall (73px in the hover zoom), and a
// 3x phone draws its 48px box with 144 pixels, so 160 covers every screen. The first cut was a 200px box at
// WebP q86 — 661KB for 31 marks, flagged by PageSpeed on /work/ ("Improve image delivery", 659KiB). At 160px
// and q72 it is 335KB, and side by side at 144px tall the two are indistinguishable.
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "assets/logos-raw";
const OUT = "public/img/logos";
const BOX = { w: 480, h: 160 };
// per-file pre-crops (left, top, width, height as fractions) for posters that aren't plain logos
const CROP = {
  vroom: { left: 0.02, top: 0.02, width: 0.96, height: 0.62 },
  // The supplied GBH file clips a letter of adjacent wordmark text at the right edge, and carries a
  // grey frame a few pixels wide all round. The corner sampling insets by 8px and so reads the white
  // card inside the frame, leaving the frame itself unkeyed as a visible grey box. Crop both away:
  // the emblem is whole, it is only its packaging that is damaged.
  "gbh-solar": { left: 0.05, top: 0.04, width: 0.83, height: 0.93 },
};
const TOL = 34; // colour distance treated as "background"
// per-file: wider tolerance for textured backgrounds, extra colours to key (e.g. a white card inside a transparent PNG)
const KEY = { "sathyam-labels": { tol: 60 }, tharunis: { minAlpha: 200 }, bublyn: { tol: 18 }, enveear: { tol: 58 }, "gbh-solar": { tol: 52 } }; // minAlpha drops faint washes
// per-file: recolour the surviving mark. For a logo supplied as WHITE on a solid brand colour,
// keying the background away leaves a white mark — which is invisible on the paper strip, and
// stays invisible through the rest-state filter (grayscale + brightness 0.72 cannot darken white).
// Every other mark in the row is dark ink on transparent, measured at luminance 89-163. These are
// inked to the brand's own purple so they match that range at rest and show the real colour on
// hover, rather than being flattened to grey.
const INK = { naturals: [91, 45, 142], "nails-n-beyond": [91, 45, 142] };
// Files that ALREADY carry correct alpha, straight from the brand's own site. Keying them would
// sample transparent corners for a background colour and then cut into the mark itself. The first
// Naturals file was a 447px square of white-on-purple with JPEG fringing, and keying it left 13%
// of the canvas as ragged half-transparent pixels, visible as a jagged edge at any real size. The
// official assets are 400x213 and 1280x648 with 3% and 1% fringe respectively, so there is nothing
// to key — only to ink and fit.
const PREKEYED = new Set(["nails-n-beyond", "mangifera", "doveton-cafe"]); // mangifera (27 Nov 2026) and doveton-cafe (20 Dec 2026): supplied as transparent PNGs
// Logos supplied as a LIGHT mark on a solid brand colour, usually a social-media avatar that has
// been through JPEG. Colour-distance keying destroys these: the compression leaves a halo of
// in-between pixels around every letter, each one far enough from the background colour to survive
// the key and far enough from white to look like dirt. The Naturals avatar keyed that way left 13%
// of the canvas as ragged debris, visible as a torn edge at any real size.
//
// A luminance threshold cuts far cleaner, because white (255) and the brand purple (~90) are
// nowhere near each other, where their RGB distance is merely "different". Upscaling 3x first means
// the threshold runs on interpolated pixels rather than on 8x8 JPEG blocks, and the later fit back
// down to the 480-box averages the remaining noise away.
const LUMA = { naturals: { lo: 150, hi: 225, scale: 3 } };

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.png$/i.test(f));
for (const f of files) {
  const name = f.replace(/\.png$/i, "");
  let img = sharp(path.join(SRC, f)).ensureAlpha();
  const meta = await img.metadata();
  if (CROP[name]) {
    const c = CROP[name];
    img = img.extract({ left: Math.round(meta.width * c.left), top: Math.round(meta.height * c.top), width: Math.round(meta.width * c.width), height: Math.round(meta.height * c.height) });
  }
  if (LUMA[name]?.scale) {
    const m = await img.metadata();
    img = img.resize(Math.round(m.width * LUMA[name].scale), Math.round(m.height * LUMA[name].scale), { kernel: "lanczos3" });
  }
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const px = (x, y) => { const i = (y * width + x) * channels; return [data[i], data[i + 1], data[i + 2]]; };
  // background = median of the four corners
  const in_ = 8; // inset past any 1px border line
  const corners = [px(in_, in_), px(width - 1 - in_, in_), px(in_, height - 1 - in_), px(width - 1 - in_, height - 1 - in_)];
  const bg = [0, 1, 2].map((k) => corners.map((c) => c[k]).sort((a, b) => a - b)[1]);
  const tol = KEY[name]?.tol ?? TOL;
  const keys = [bg, ...(KEY[name]?.extra ?? [])];
  let keyed = 0;
  if (LUMA[name]) {
    const { lo, hi } = LUMA[name];
    for (let i = 0; i < data.length; i += channels) {
      const L = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      data[i + 3] = L <= lo ? 0 : L >= hi ? 255 : Math.round((255 * (L - lo)) / (hi - lo));
      if (data[i + 3] === 0) keyed++;
    }
  } else if (!PREKEYED.has(name)) for (let i = 0; i < data.length; i += channels) {
    const d = Math.min(...keys.map((k) => Math.hypot(data[i] - k[0], data[i + 1] - k[1], data[i + 2] - k[2])));
    if (d < tol || data[i + 3] < (KEY[name]?.minAlpha ?? 1)) { data[i + 3] = 0; keyed++; }
    else if (d < tol * 2) data[i + 3] = Math.round(data[i + 3] * ((d - tol) / tol)); // soft edge
  }
  if (INK[name]) {
    const [r, g, b] = INK[name];
    for (let i = 0; i < data.length; i += channels) {
      if (data[i + 3] === 0) continue;   // keyed-out background stays gone
      data[i] = r; data[i + 1] = g; data[i + 2] = b;   // alpha, and so the anti-aliased edge, is kept
    }
  }
  const fitted = sharp(data, { raw: { width, height, channels } })
    .trim({ threshold: 10 })
    .resize(BOX.w, BOX.h, { fit: "inside", withoutEnlargement: false });
  const out = await fitted.clone().png({ compressionLevel: 9, palette: false }).toFile(path.join(OUT, `${name}.png`));
  // WebP is what the site actually serves (≈¼ the bytes); the PNG stays as the lossless master
  const webp = await fitted.clone().webp({ quality: 72, alphaQuality: 70, effort: 6 }).toFile(path.join(OUT, `${name}.webp`));
  console.log(`${name}: bg rgb(${bg}) keyed ${Math.round((keyed / (data.length / channels)) * 100)}% → ${out.width}×${out.height} png ${Math.round(out.size / 1024)}KB · webp ${Math.round(webp.size / 1024)}KB`);
}
