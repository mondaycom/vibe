#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const KEY = "storybook-playground-v1";
const TARGETS = {
  prod: "https://vibe.monday.com/playground/",
  local: "http://localhost:7008/?path=/story/playground--playground"
};

const [mode, snippetFile, target = "prod", out = "/tmp/vibe-playground.png"] = process.argv.slice(2);
if (!["console", "shot"].includes(mode) || !snippetFile) {
  console.error("usage:\n  playground.js console <snippet.jsx>\n  playground.js shot <snippet.jsx> [prod|local|<url>] [out.png]");
  process.exit(1);
}
const jsx = fs.readFileSync(path.resolve(snippetFile), "utf8");
const payload = JSON.stringify({ jsx, css: "" });

if (mode === "console") {
  console.log(`localStorage.setItem(${JSON.stringify(KEY)}, ${JSON.stringify(payload)}); location.reload();`);
  process.exit(0);
}

const root = process.env.VIBE_ROOT || process.cwd();
const { chromium } = require(require.resolve("playwright", { paths: [root, __dirname] }));
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1300, height: 800 } });
  await ctx.addInitScript(([k, v]) => localStorage.setItem(k, v), [KEY, payload]);
  const page = await ctx.newPage();
  await page.goto(TARGETS[target] || target);
  await page.waitForTimeout(8000);
  const frame = page.frames().find(f => f.url().includes("iframe.html"));
  const text = frame ? await frame.locator("body").innerText() : "(preview iframe not found)";
  await page.screenshot({ path: out });
  console.log(text);
  console.log("\nscreenshot: " + out);
  await browser.close();
})();
