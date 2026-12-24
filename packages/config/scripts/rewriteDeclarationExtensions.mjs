import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";

const DECLARATION_SUFFIX = ".d.ts";
// Matches the module specifier of `from "./x"`, `import "./x"` and `import("./x")` (relative specifiers only).
const RELATIVE_SPECIFIER_REGEX = /(\bfrom\s*|\bimport\s*\(?\s*)(["'])(\.{1,2}(?:\/[^"'\n]*)?)\2/g;

/**
 * Rollup plugin that rewrites relative specifiers in emitted `.d.ts` files to explicit `.js` paths
 * (e.g. `./Accordion` -> `./Accordion/index.js`).
 *
 * Packages are published with `"type": "module"`, so under `moduleResolution: node16 | nodenext`
 * TypeScript requires explicit file extensions in relative imports of declaration files.
 * rollup-plugin-typescript2 keeps the extensionless specifiers from the source, which makes the re-exports unresolvable.
 * The rewritten paths are valid under `node16`, `nodenext`, `bundler` and `node` resolution.
 */
export function rewriteDeclarationExtensions() {
  return {
    name: "rewrite-declaration-extensions",
    generateBundle(_options, bundle) {
      const declarations = new Set(Object.keys(bundle).filter(fileName => fileName.endsWith(DECLARATION_SUFFIX)));

      for (const fileName of declarations) {
        const asset = bundle[fileName];
        if (asset.type !== "asset") continue;

        const source = typeof asset.source === "string" ? asset.source : Buffer.from(asset.source).toString("utf8");
        const rewritten = rewriteSource(source, fileName, declarations);

        if (rewritten !== source) asset.source = rewritten;
      }
    }
  };
}

function rewriteSource(source, fileName, declarations) {
  return source.replace(RELATIVE_SPECIFIER_REGEX, (match, prefix, quote, specifier) => {
    const resolved = resolveSpecifier(fileName, specifier, declarations);
    return resolved ? `${prefix}${quote}${resolved}${quote}` : match;
  });
}

/**
 * Same as the rollup plugin, for packages whose declarations are emitted by plain `tsc` into `dir`.
 */
export function rewriteDeclarationExtensionsInDirectory(dir) {
  const files = fs
    .readdirSync(dir, { recursive: true })
    .map(file => file.split(path.sep).join("/"))
    .filter(file => file.endsWith(DECLARATION_SUFFIX));
  const declarations = new Set(files);

  for (const file of files) {
    const filePath = path.join(dir, file);
    const source = fs.readFileSync(filePath, "utf8");
    const rewritten = rewriteSource(source, file, declarations);
    if (rewritten !== source) fs.writeFileSync(filePath, rewritten);
  }
}

function resolveSpecifier(fromFile, specifier, declarations) {
  const target = path.posix.join(path.posix.dirname(fromFile), specifier);
  if (declarations.has(`${target}${DECLARATION_SUFFIX}`)) return `${specifier}.js`;
  const directoryIndex = target === "." ? `index${DECLARATION_SUFFIX}` : `${target}/index${DECLARATION_SUFFIX}`;
  if (declarations.has(directoryIndex)) {
    return `${specifier.replace(/\/$/, "")}/index.js`;
  }
  return null;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  rewriteDeclarationExtensionsInDirectory(path.resolve(process.argv[2] || "dist"));
}
