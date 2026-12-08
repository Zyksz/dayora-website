// One-off generator: turns app/icon.svg into favicon.ico and apple-icon.png.
// Run with `npm run icons` after changing app/icon.svg, then commit the output.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const svg = await fs.readFile(path.join(root, "app/icon.svg"));

const png = (size) => sharp(svg, { density: 512 }).resize(size, size).png().toBuffer();

const icoSizes = await Promise.all([16, 32, 48].map(png));
await fs.writeFile(path.join(root, "app/favicon.ico"), await pngToIco(icoSizes));

// Apple touch icons should not be transparent: flatten onto the brand paper colour.
const apple = await sharp(svg, { density: 512 }).resize(180, 180).flatten({ background: "#fffdfb" }).png().toBuffer();
await fs.writeFile(path.join(root, "app/apple-icon.png"), apple);

console.log("Wrote app/favicon.ico and app/apple-icon.png");
