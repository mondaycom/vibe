const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const { axTree } = require("./axtree");

const root = process.env.VIBE_ROOT || process.cwd();
const resolve = mod => require.resolve(mod, { paths: [root, __dirname] });
let deps;
try {
  deps = {
    chromium: require(resolve("playwright")).chromium,
    axe: fs.readFileSync(resolve("axe-core/axe.min.js"), "utf8")
  };
} catch (e) {
  deps = null;
}

const HTML = `
  <button id="native">Save</button>
  <a id="link" href="#x">Docs</a>
  <input id="field" aria-label="Name">
  <button id="disabled" tabindex="0" disabled>Off</button>
  <div id="removed" role="button" tabindex="-1">Skip</div>
  <div id="custom" role="button" tabindex="0">Custom</div>
  <span id="plain" tabindex="0">Plain</span>
`;

test(
  "{focusable} follows real keyboard focusability",
  {
    skip:
      !deps && "playwright and axe-core not installed (run from a Vibe checkout after yarn install, or set VIBE_ROOT)"
  },
  async () => {
    const browser = await deps.chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome", headless: true });
    try {
      const page = await browser.newPage();
      await page.setContent(HTML);
      await page.evaluate(deps.axe);
      await page.focus("#native");
      const lines = (await page.evaluate(`(${axTree.toString()})(window, "body")`)).split("\n").map(l => l.trim());
      const line = text => lines.find(l => l.includes(`"${text}"`)) || "";
      assert.match(line("Save"), /^button \{focusable\} "Save"  \[focused\]$/);
      assert.match(line("Docs"), /^link \{focusable\} "Docs"$/);
      assert.match(line("Name"), /^textbox \{focusable\} "Name"$/);
      assert.match(line("Off"), /^button "Off"$/);
      assert.match(line("Skip"), /^button "Skip"$/);
      assert.match(line("Custom"), /^button \{focusable\} "Custom"$/);
      assert.ok(lines.includes("generic (no role) {focusable} (no name)"), lines.join("\n"));
    } finally {
      await browser.close();
    }
  }
);
