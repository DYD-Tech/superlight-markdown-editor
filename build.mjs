import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const settings = {
  absWorkingDir: root,
  entryPoints: ["src/index.js"],
  bundle: true,
  minify: true,
  target: "es2020",
  legalComments: "inline",
};

await Promise.all([
  build({ ...settings, format: "esm", outfile: "dist/md-editor.js" }),
  build({ ...settings, format: "iife", globalName: "SuperlightNote", outfile: "dist/md-editor.min.js" }),
]);

const bundle = await readFile(new URL("dist/md-editor.min.js", import.meta.url));
const hash = createHash("sha256").update(bundle).digest("hex").slice(0, 12);
await writeFile(new URL("dist/VERSION", import.meta.url), "cm6@" + hash + "\n");
