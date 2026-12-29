import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ORIG = 'audit/originals';
const OUT = 'public/images';
const PUB = 'public';

fs.mkdirSync(OUT, { recursive: true });

// Remove old unoptimized files from public/images (backed up in audit/originals)
for (const f of fs.readdirSync(OUT)) {
  fs.unlinkSync(path.join(OUT, f));
}

async function saveWebp(src, dest, width, opts = {}) {
  const { trim = false, extract = null, quality = 82 } = opts;
  let img = sharp(path.join(ORIG, src));
  if (extract) img = img.extract(extract);
  if (trim) img = img.trim({ threshold: 16 });
  const meta = await img.toBuffer({ resolveWithObject: true });
  const targetW = Math.min(width, meta.info.width);
  const outPath = path.join(OUT, dest);
  const info = await sharp(meta.data)
    .resize({ width: targetW, withoutEnlargement: true })
    .webp({ quality, effort: 5, smartSubsample: true })
    .toFile(outPath);
  const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`  ${dest}: ${info.width}x${info.height} | ${kb} KB`);
  return info;
}

console.log('Optimizing images from audit/originals/ -> public/images/ ...');

// 1. Logo: trim generous dark margins so crest + wordmark read sharply in header/footer
const logoTrim = await sharp(path.join(ORIG, 'logo.jpg'))
  .trim({ threshold: 18 })
  .extend({ top: 36, bottom: 36, left: 48, right: 48, background: { r: 17, g: 24, b: 42, alpha: 1 } })
  .toBuffer({ resolveWithObject: true });
console.log(`  [logo trimmed base: ${logoTrim.info.width}x${logoTrim.info.height}]`);
for (const w of [256, 512]) {
  const outPath = path.join(OUT, `logo-${w}.webp`);
  const info = await sharp(logoTrim.data).resize({ width: w, withoutEnlargement: true }).webp({ quality: 88, effort: 5 }).toFile(outPath);
  console.log(`  logo-${w}.webp: ${info.width}x${info.height} | ${(fs.statSync(outPath).size / 1024).toFixed(1)} KB`);
}

// Also create square-cropped shield emblem for apple-touch-icon & favicon.ico
const shieldBuf = await sharp(path.join(ORIG, 'logo.jpg'))
  .extract({ left: 320, top: 155, width: 680, height: 550 })
  .resize(152, 152, { fit: 'contain', background: { r: 17, g: 24, b: 42, alpha: 1 } })
  .extend({ top: 14, bottom: 14, left: 14, right: 14, background: { r: 17, g: 24, b: 42, alpha: 1 } })
  .png()
  .toBuffer();
fs.writeFileSync(path.join(PUB, 'apple-touch-icon.png'), shieldBuf);
console.log(`  public/apple-touch-icon.png: 180x180 | ${(shieldBuf.length / 1024).toFixed(1)} KB`);

// Build multi-resolution favicon.ico (16, 32, 48 PNG-inside-ICO container)
async function buildIco() {
  const sizes = [16, 32, 48];
  const pngs = [];
  for (const s of sizes) {
    const b = await sharp(shieldBuf).resize(s, s).png().toBuffer();
    pngs.push({ size: s, buf: b });
  }
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // ICO
  header.writeUInt16LE(pngs.length, 4);
  const dirs = [];
  let offset = 6 + pngs.length * 16;
  for (const p of pngs) {
    const d = Buffer.alloc(16);
    d.writeUInt8(p.size, 0);
    d.writeUInt8(p.size, 1);
    d.writeUInt8(0, 2);
    d.writeUInt8(0, 3);
    d.writeUInt16LE(1, 4);
    d.writeUInt16LE(32, 6);
    d.writeUInt32LE(p.buf.length, 8);
    d.writeUInt32LE(offset, 12);
    dirs.push(d);
    offset += p.buf.length;
  }
  const ico = Buffer.concat([header, ...dirs, ...pngs.map(p => p.buf)]);
  fs.writeFileSync(path.join(PUB, 'favicon.ico'), ico);
  console.log(`  public/favicon.ico: 16/32/48 | ${(ico.length / 1024).toFixed(1)} KB`);
}
await buildIco();

// 2. Gallery Fleet: crop slightly off far left edge to remove green trash bin, keep crisp truck framing
await saveWebp('gallery-fleet.jpg', 'gallery-fleet-640.webp', 640, { extract: { left: 136, top: 64, width: 888, height: 666 }, quality: 82 });
await saveWebp('gallery-fleet.jpg', 'gallery-fleet-888.webp', 888, { extract: { left: 136, top: 64, width: 888, height: 666 }, quality: 82 });

// 3. Residential project (HERO candidate - twilight Texas home w/ white gutter & star)
await saveWebp('gallery-residential-project.jpg', 'gallery-residential-project-560.webp', 560, { quality: 82 });
await saveWebp('gallery-residential-project.jpg', 'gallery-residential-project-768.webp', 768, { quality: 84 });

// 4. Premium Install (brick home black gutter & downspout)
await saveWebp('gallery-premium-install.jpg', 'gallery-premium-install-560.webp', 560, { quality: 82 });
await saveWebp('gallery-premium-install.jpg', 'gallery-premium-install-768.webp', 768, { quality: 82 });

// 5. Gutter Guard / Downspout close-up (actually black gutter & curved ribbed elbow close-up!)
await saveWebp('gallery-gutter-guard.jpg', 'gallery-gutter-guard-640.webp', 640, { quality: 82 });
await saveWebp('gallery-gutter-guard.jpg', 'gallery-gutter-guard-1120.webp', 1120, { quality: 82 });

// 6. Seamless Gutters Crew on ladders
await saveWebp('gallery-seamless-gutters.jpg', 'gallery-seamless-gutters-560.webp', 560, { quality: 82 });
await saveWebp('gallery-seamless-gutters.jpg', 'gallery-seamless-gutters-768.webp', 768, { quality: 82 });

// 7. Tall portrait corner downspout (bronze gutter & downspout transition, 576x1024 - never upscale!)
await saveWebp('gallery-led-lighting.jpg', 'gallery-roofline-corner-576.webp', 576, { quality: 82 });

// 8. Technical gutter assembly cutaway diagram (white background, tight trim)
await saveWebp('gallery-san-antonio-home.jpg', 'gutter-assembly-diagram-616.webp', 616, { trim: true, quality: 86 });

// 9. Color selection chart (Senox painted aluminum chart)
await saveWebp('color-options.jpg', 'color-options-640.webp', 640, { trim: true, quality: 84 });
await saveWebp('color-options.jpg', 'color-options-1040.webp', 1040, { trim: true, quality: 84 });

// 10. Why Gutters Overflow comparison graphic
await saveWebp('why-gutters-overflow.jpg', 'why-gutters-overflow-640.webp', 640, { quality: 82 });
await saveWebp('why-gutters-overflow.jpg', 'why-gutters-overflow-960.webp', 960, { quality: 82 });

// 11. Compressed social preview images (<150 KB each)
for (const [src, dest, w, h] of [
  ['og-image.png', 'og-image.jpg', 1200, 630],
  ['twitter-image.png', 'twitter-image.jpg', 1200, 675],
]) {
  const outPath = path.join(OUT, dest);
  await sharp(path.join(ORIG, src))
    .resize(w, h, { fit: 'cover' })
    .jpeg({ quality: 80, progressive: true, mozjpeg: true })
    .toFile(outPath);
  const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`  ${dest}: ${w}x${h} | ${kb} KB`);
}

let total = 0;
for (const f of fs.readdirSync(OUT)) total += fs.statSync(path.join(OUT, f)).size;
console.log(`TOTAL public/images/ size: ${(total / 1024).toFixed(1)} KB`);
