import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import {
  rewriteDeclarationExtensions,
  rewriteDeclarationExtensionsInDirectory
} from "../rewriteDeclarationExtensions.mjs";

const FILES = {
  "index.d.ts": [
    'import "./style-imports";',
    'export * from "./Accordion";',
    'export { default as Icon } from "./icons/Icon";',
    'export type { Foo } from "./Foo.types";',
    'export * from "external-package";',
    'export * from "./already/explicit.js";',
    'export * from "./missing";'
  ].join("\n"),
  "style-imports.d.ts": "export {};",
  "Accordion/index.d.ts": 'export * from "./Accordion";\nexport * from "..";\nexport * from "../Foo.types";',
  "Accordion/Accordion.d.ts": 'declare const A: import("../Foo.types").Foo;\nexport default A;',
  "icons/Icon.d.ts": "export default function Icon(): void;",
  "Foo.types.d.ts": "export type Foo = string;"
};

const EXPECTED = {
  "index.d.ts": [
    'import "./style-imports.js";',
    'export * from "./Accordion/index.js";',
    'export { default as Icon } from "./icons/Icon.js";',
    'export type { Foo } from "./Foo.types.js";',
    'export * from "external-package";',
    'export * from "./already/explicit.js";',
    'export * from "./missing";'
  ].join("\n"),
  "Accordion/index.d.ts":
    'export * from "./Accordion.js";\nexport * from "../index.js";\nexport * from "../Foo.types.js";',
  "Accordion/Accordion.d.ts": 'declare const A: import("../Foo.types.js").Foo;\nexport default A;'
};

function assertRewritten(read) {
  for (const [fileName, expected] of Object.entries(EXPECTED)) {
    assert.equal(read(fileName), expected, fileName);
  }
}

test("rollup plugin rewrites relative specifiers in emitted declaration assets", () => {
  const bundle = Object.fromEntries(
    Object.entries(FILES).map(([fileName, source]) => [fileName, { type: "asset", fileName, source }])
  );
  bundle["index.js"] = { type: "chunk", fileName: "index.js", code: 'export * from "./Accordion";' };

  rewriteDeclarationExtensions().generateBundle({}, bundle);

  assertRewritten(fileName => bundle[fileName].source);
  assert.equal(bundle["index.js"].code, 'export * from "./Accordion";');
});

test("directory rewriting handles declarations emitted by tsc", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rewrite-dts-"));
  try {
    for (const [fileName, source] of Object.entries(FILES)) {
      fs.mkdirSync(path.dirname(path.join(dir, fileName)), { recursive: true });
      fs.writeFileSync(path.join(dir, fileName), source);
    }

    rewriteDeclarationExtensionsInDirectory(dir);

    assertRewritten(fileName => fs.readFileSync(path.join(dir, fileName), "utf8"));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
