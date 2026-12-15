import * as fs from "node:fs";
import * as path from "node:path";
import sharp from "sharp";
const root = process.argv[2];
function images(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(directory, entry.name);
    if (entry.name.startsWith(".") || entry.name === "__MACOSX") return [];
    return entry.isDirectory() ? images(file) : /\.(svg|png|webp)$/i.test(file) ? [file] : [];
  });
}
async function main() {
  const candidates = [];
  for (const file of images(path.join(root, "bonga"))) {
    try {
      const meta = await sharp(file).metadata();
      const ratio = meta.width / meta.height;
      if (ratio >= 1.6 && ratio <= 8) candidates.push({ file, ratio, width: meta.width, svg: /\.svg$/i.test(file) });
    } catch { /* Ignore unsupported source files. */ }
  }
  candidates.sort((a, b) => Number(b.svg) - Number(a.svg) || b.width - a.width);
  if (!candidates.length) throw new Error("No horizontal BongaCams logo found in the brand archive");
  console.log("BongaCams source:", path.basename(candidates[0].file));
  for (const [name, source] of [
    ["chaturbate", path.join(root, "chaturbate.svg")],
    ["bongacams", candidates[0].file],
    ["livejasmin", path.join(root, "livejasmin.svg")],
  ]) {
    await sharp(source, { density: 192 }).resize(400, 120, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 90 }).toFile(path.join("public/logos", name + ".webp"));
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
