// Converts ChatGPT-generated PNGs from ~/Downloads into optimised JPGs for /gyansurya.
import sharp from "sharp";
import os from "node:os";
import path from "node:path";
import fs from "node:fs";
const dl = path.join(os.homedir(), "Downloads");
const map = {
  "ambedkar-gateway-of-india.png": "gateway.jpg",
  "ambedkar-india-gate.png": "indiagate.jpg",
  "ambedkar-jio-world.png": "jio.jpg",
  "ambedkar-water.png": "water.jpg",
  "ambedkar-lotus.png": "lotus.jpg",
  "ambedkar-book.png": "book.jpg",
  "ambedkar-drone.png": "drone.jpg",
  "ambedkar-projection.png": "projection.jpg",
};
for (const [src, out] of Object.entries(map)) {
  const p = path.join(dl, src);
  if (!fs.existsSync(p)) { console.log("missing", src); continue; }
  await sharp(p).resize({ width: 1920 }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join("public/images/gyansurya", out));
  console.log("ok", out);
}
