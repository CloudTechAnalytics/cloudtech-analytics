// Generates the link preview image for /meet-cloudtech (WhatsApp, LinkedIn, X, Facebook):
// a 1200x630 navy and gold card with the founder's portrait. Kept separate from
// generate-brand-assets.mjs so regenerating it never touches the sitewide brand files.
// Run with: npm run brand:meet-og
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const pub = (p) => fileURLToPath(new URL(`../public/${p}`, import.meta.url));

const NAVY = "#071B33";
const GOLD = "#C6A15B";
const W = 1200;
const H = 630;
const PHOTO_W = 408; // the portrait fills the right edge, full height

/** The CloudTech mark on its native 682-unit grid (same as generate-brand-assets.mjs). */
const MARK = `
  <rect width="170" height="170" rx="30" fill="${GOLD}"/>
  <g fill="#F8F5EF" fill-opacity="0.22">
    <rect x="256" y="0" width="170" height="170" rx="30"/>
    <rect x="512" y="0" width="170" height="170" rx="30"/>
    <rect x="0" y="256" width="170" height="170" rx="30"/>
    <rect x="0" y="512" width="170" height="170" rx="30"/>
    <rect x="256" y="256" width="426" height="426" rx="44"/>
  </g>`;

const serif = "Georgia, 'Times New Roman', serif";
const sans = "Arial, 'Helvetica Neue', sans-serif";

const card = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glow" cx="0.75" cy="0" r="0.8">
      <stop offset="0" stop-color="${GOLD}" stop-opacity="0.22"/>
      <stop offset="1" stop-color="${GOLD}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fade" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="${NAVY}" stop-opacity="1"/>
      <stop offset="1" stop-color="${NAVY}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${NAVY}"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <g transform="translate(80 72) scale(0.0704)">${MARK}</g>
  <text x="140" y="98" font-family="${serif}" font-size="27" font-weight="700" fill="#FFFFFF">CloudTech</text>
  <text x="141" y="117" font-family="${sans}" font-size="10" font-weight="700" fill="${GOLD}" letter-spacing="4">ANALYTICS</text>

  <text x="80" y="182" font-family="${sans}" font-size="15" font-weight="700" fill="${GOLD}" letter-spacing="4.5">MEET CLOUDTECH  ·  BY JOHN ADELEKE</text>
  <text x="78" y="252" font-family="${serif}" font-size="56" fill="#FFFFFF">Building Technology.</text>
  <text x="78" y="316" font-family="${serif}" font-size="56" fill="#FFFFFF">Creating Opportunities.</text>
  <text x="78" y="380" font-family="${serif}" font-size="56" font-style="italic" fill="${GOLD}">Shaping Africa's Future.</text>
  <text x="80" y="432" font-family="${serif}" font-size="23" fill="#FFFFFF" fill-opacity="0.8">An introduction to CloudTech Analytics and the</text>
  <text x="80" y="462" font-family="${serif}" font-size="23" fill="#FFFFFF" fill-opacity="0.8">people, products and ideas behind it.</text>

  <line x1="80" y1="500" x2="150" y2="500" stroke="${GOLD}" stroke-width="2"/>
  <text x="80" y="536" font-family="${sans}" font-size="17" font-weight="700" fill="#FFFFFF" fill-opacity="0.75" letter-spacing="1.5">The Counsel  ·  The Manifest  ·  CloudTech Academy</text>
  <text x="80" y="576" font-family="${sans}" font-size="17" font-weight="700" fill="${GOLD}">Join the introductory Zoom conversation  →</text>

  <rect x="0" y="0" width="${W}" height="6" fill="${GOLD}"/>
</svg>`;

// The portrait, cropped to the right edge, with a navy fade on its left so it sits in the card.
const portrait = await sharp(pub("team/john-adeleke.jpg"))
  .resize(PHOTO_W, H, { fit: "cover", position: "top" })
  .toBuffer();
const fade = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${PHOTO_W}" height="${H}">
    <defs><linearGradient id="f" x1="0" x2="1"><stop offset="0" stop-color="${NAVY}" stop-opacity="1"/><stop offset="0.35" stop-color="${NAVY}" stop-opacity="0"/></linearGradient></defs>
    <rect width="${PHOTO_W}" height="${H}" fill="url(#f)"/>
    <text x="${PHOTO_W - 24}" y="${H - 28}" text-anchor="end" font-family="${serif}" font-size="22" fill="#FFFFFF">John Adeleke</text>
    <text x="${PHOTO_W - 24}" y="${H - 52}" text-anchor="end" font-family="${sans}" font-size="12" font-weight="700" letter-spacing="3" fill="${GOLD}">FOUNDER</text>
  </svg>`,
);
const shade = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${PHOTO_W}" height="${H}">
    <defs><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0.6" stop-color="${NAVY}" stop-opacity="0"/><stop offset="1" stop-color="${NAVY}" stop-opacity="0.85"/></linearGradient></defs>
    <rect width="${PHOTO_W}" height="${H}" fill="url(#s)"/>
  </svg>`,
);
const photo = await sharp(portrait)
  .composite([{ input: shade }, { input: fade }])
  .toBuffer();

await sharp(Buffer.from(card))
  .composite([{ input: photo, left: W - PHOTO_W, top: 0 }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(pub("meet-cloudtech-og.jpg"));

console.log("public/meet-cloudtech-og.jpg written.");
