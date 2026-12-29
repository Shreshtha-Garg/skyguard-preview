import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ORIG = 'audit/originals';
const OUT = 'public/images';

async function buildSocialCard(dest, width, height) {
  const pad = 56;
  const photoW = Math.round(width * 0.42);
  const photoH = height - pad * 2;
  const photoX = width - pad - photoW;
  const photoY = pad;

  // Tight-trimmed SkyGuard logo crest from real logo.jpg
  const logoBuf = await sharp(path.join(ORIG, 'logo.jpg'))
    .trim({ threshold: 18 })
    .resize({ width: 170, withoutEnlargement: true })
    .toBuffer();
  const logoMeta = await sharp(logoBuf).metadata();

  // Real twilight Texas home seamless gutter photo (cropped sharply for right side)
  const photoBuf = await sharp(path.join(ORIG, 'gallery-residential-project.jpg'))
    .resize(photoW, photoH, { fit: 'cover', position: 'center' })
    .toBuffer();

  // Crisp architectural frame + typography SVG overlay
  const leftW = photoX - pad - 44;
  const titleY = Math.round(height * 0.56);
  const svg = Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${width}" height="${height}" fill="#0B1120"/>
    <!-- Subtle top brass rule -->
    <rect x="0" y="0" width="${width}" height="6" fill="#D9B44A"/>
    <!-- Crisp structural hairline border -->
    <rect x="24" y="24" width="${width - 48}" height="${height - 48}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <!-- Photo frame border -->
    <rect x="${photoX - 1}" y="${photoY - 1}" width="${photoW + 2}" height="${photoH + 2}" fill="none" stroke="rgba(217,180,74,0.45)" stroke-width="1.5"/>
    <!-- Eyebrow -->
    <text x="${pad}" y="${titleY - 76}" font-family="Liberation Mono, monospace" font-size="16" letter-spacing="2.2" fill="#D9B44A">SAN ANTONIO, TX | 210-641-3242</text>
    <!-- Primary Headline -->
    <text x="${pad}" y="${titleY - 14}" font-family="Liberation Sans, sans-serif" font-weight="700" font-size="56" fill="#F1F5F9">SkyGuard Gutters</text>
    <!-- Subtitle -->
    <text x="${pad}" y="${titleY + 34}" font-family="Liberation Sans, sans-serif" font-weight="400" font-size="25" fill="#A3B3C9">Seamless Gutters &amp; Permanent</text>
    <text x="${pad}" y="${titleY + 68}" font-family="Liberation Sans, sans-serif" font-weight="400" font-size="25" fill="#A3B3C9">LED Lighting, Built On-Site</text>
    <!-- Spec divider line -->
    <line x1="${pad}" y1="${height - pad - 54}" x2="${pad + leftW}" y2="${height - pad - 54}" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
    <!-- Bottom metadata line -->
    <text x="${pad}" y="${height - pad - 20}" font-family="Liberation Mono, monospace" font-size="14" letter-spacing="1.2" fill="#CBD5E1">5" &amp; 6" SEAMLESS  |  GUARDS  |  FROM $40/MO</text>
  </svg>`);

  const outPath = path.join(OUT, dest);
  await sharp(svg)
    .composite([
      { input: logoBuf, left: pad, top: pad + 18 },
      { input: photoBuf, left: photoX, top: photoY },
    ])
    .jpeg({ quality: 86, progressive: true, mozjpeg: true })
    .toFile(outPath);

  const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`Generated ${dest}: ${width}x${height} | ${kb} KB (logo ${logoMeta.width}x${logoMeta.height})`);
}

await buildSocialCard('og-image.jpg', 1200, 630);
await buildSocialCard('twitter-image.jpg', 1200, 675);
