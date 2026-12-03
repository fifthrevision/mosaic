import {
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { build } from "vite";

const root = resolve(import.meta.dirname, "..");

const MIGRATED_COMPONENTS = [
  "card",
  "chip",
  "combobox",
  "command-menu",
  "confirm-dialog",
  "dialog",
  "menu",
  "nav-item",
  "popover",
  "search-menu",
  "tabs",
  "tooltip",
];

const entrySource = MIGRATED_COMPONENTS.map(
  (name) =>
    `export * from ${JSON.stringify(join(root, "src", `${name}.tsx`))};`,
).join("\n");

const workDir = mkdtempSync(join(tmpdir(), "mosaic-bundle-"));
const entryPath = join(workDir, "entry.js");
const outDir = join(workDir, "out");
writeFileSync(entryPath, entrySource);

try {
  await build({
    configFile: false,
    root,
    logLevel: "error",
    build: {
      outDir,
      emptyOutDir: true,
      minify: true,
      copyPublicDir: false,
      lib: { entry: entryPath, formats: ["es"], fileName: "bundle" },
      rollupOptions: {
        external: [
          "react",
          "react-dom",
          "react/jsx-runtime",
          "react-dom/client",
        ],
        output: { codeSplitting: false },
      },
    },
  });

  const files = readdirSync(outDir).filter((file) => file.endsWith(".js"));
  let rawBytes = 0;
  let gzipBytes = 0;
  for (const file of files) {
    const contents = readFileSync(join(outDir, file));
    rawBytes += contents.length;
    gzipBytes += gzipSync(contents, { level: 9 }).length;
  }

  const kilobytes = (bytes) => (bytes / 1024).toFixed(1);
  console.log(`components: ${MIGRATED_COMPONENTS.join(", ")}`);
  console.log(`minified: ${kilobytes(rawBytes)} KB`);
  console.log(`gzipped:  ${kilobytes(gzipBytes)} KB`);
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
