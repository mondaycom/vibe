import resolve from "@rollup/plugin-node-resolve";
import typescript from "rollup-plugin-typescript2";
import { terser } from "rollup-plugin-terser";
import svg from "rollup-plugin-svg";
import { rewriteDeclarationExtensions } from "../config/scripts/rewriteDeclarationExtensions.mjs";

export default {
  input: ["src/react/index.ts", "src/lazy/index.ts", "src/svg/index.ts", "src/iconsMetaData.ts", "src/types.ts"],
  output: {
    dir: "dist",
    indent: false,
    strict: false,
    exports: "named",
    preserveModules: true,
    preserveModulesRoot: "./src",
    format: "esm"
  },
  external: [/node_modules/],
  plugins: [resolve(), typescript(), rewriteDeclarationExtensions(), terser(), svg()]
};
