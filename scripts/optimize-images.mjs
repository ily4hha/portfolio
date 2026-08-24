import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const collect = async (directory) => (await Promise.all((await readdir(directory, { withFileTypes: true })).map((entry) => entry.isDirectory() ? collect(path.join(directory, entry.name)) : entry.name.endsWith(".jpg") ? [path.join(directory, entry.name)] : []))).flat();
const files = await collect("src/assets/projects");
await Promise.all(files.map(async (file) => {
  const target = file.replace(/\.jpg$/, ".webp");
  await sharp(file).rotate().webp({ quality: 86, effort: 5 }).toFile(target);
  process.stdout.write(`${path.basename(target)}\n`);
}));
