// Generates logo, favicon and social images in public/ from brand/logo-source.jpeg.
// Run after changing the source logo: npm run brand
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const SOURCE = 'brand/logo-source.jpeg';
// Pixel boxes within the source image: the whole logo, and the Ganesha mark only.
const FULL = { left: 8, top: 112, width: 558, height: 343 };
const MARK = { left: 99, top: 146, width: 131, height: 170 };
const PURPLE = '#4b0882';
const WHITE = { r: 255, g: 255, b: 255, alpha: 1 };
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };

// Converts a white background to transparency while keeping anti-aliased edges smooth.
async function whiteToAlpha(input) {
  const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const raw = Math.max(255 - r, 255 - g, 255 - b) / 255;
    // Drop faint JPEG noise in the white background.
    const a = raw < 0.06 ? 0 : raw;
    const un = (c) => (a === 0 ? 0 : Math.round(255 - (255 - c) / a));
    out.set([un(r), un(g), un(b), Math.round(a * 255)], j);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

const PNG = { palette: true, effort: 10 };

const pad = (img, size, background, scale = 0.8) =>
  sharp(img)
    .resize(Math.round(size * scale), Math.round(size * scale), { fit: 'contain', background: CLEAR })
    .toBuffer()
    .then((inner) =>
      sharp({ create: { width: size, height: size, channels: 4, background } })
        .composite([{ input: inner, gravity: 'center' }])
        .png(PNG)
        .toBuffer(),
    );

const source = await sharp(SOURCE).toBuffer();
const markOpaque = await sharp(source).extract(MARK).toBuffer();
const mark = await whiteToAlpha(markOpaque);

// Full logo (structured data / Google logo) and transparent header mark.
await sharp(source)
  .extract(FULL)
  .extend({ top: 24, bottom: 24, left: 24, right: 24, background: WHITE })
  .png(PNG)
  .toFile('public/logo.png');
await sharp(mark).png(PNG).toFile('public/logo-mark.png');

// Favicons and app icons.
const ico = await Promise.all([16, 32, 48].map((s) => pad(mark, s, CLEAR, 0.95)));
const header = Buffer.alloc(6 + ico.length * 16);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(ico.length, 4);
let offset = header.length;
ico.forEach((png, i) => {
  const size = [16, 32, 48][i];
  const e = 6 + i * 16;
  header.writeUInt8(size, e);
  header.writeUInt8(size, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(png.length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += png.length;
});
writeFileSync('public/favicon.ico', Buffer.concat([header, ...ico]));
writeFileSync('public/icon-192.png', await pad(mark, 192, WHITE));
writeFileSync('public/icon-512.png', await pad(mark, 512, WHITE));
writeFileSync('public/apple-touch-icon.png', await pad(mark, 180, WHITE));

// Social share image (1200x630).
const fullLogo = await sharp(source).extract(FULL).resize({ height: 380 }).png().toBuffer();
const { width: logoW } = await sharp(fullLogo).metadata();
const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect x="0" y="560" width="1200" height="70" fill="${PURPLE}"/>
  <text x="600" y="605" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#ffffff">Real estate developer in Ranchi, Jharkhand · Modern flats · Quality construction</text>
</svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 4, background: WHITE } })
  .composite([
    { input: fullLogo, top: 110, left: Math.round((1200 - logoW) / 2) },
    { input: text, top: 0, left: 0 },
  ])
  .png(PNG)
  .toFile('public/og-image.png');

console.log('Brand assets written to public/');
