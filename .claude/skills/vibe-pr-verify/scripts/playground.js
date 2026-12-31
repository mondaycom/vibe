#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const { axTree } = require("./axtree");

const KEY = "storybook-playground-v1";
const TARGETS = {
  prod: "https://vibe.monday.com/playground/",
  local: "http://localhost:7008/?path=/story/playground--playground"
};
const USAGE = `usage:
  playground.js console <snippet.jsx>
  playground.js shot <snippet.jsx> [prod|local|<url>] [out.png] [--focus <id>] [--tree <selector>] [--dom <js using d>] [--wait <ms>] [--full]`;

const args = process.argv.slice(2);
const flags = {};
for (const name of ["--focus", "--tree", "--dom", "--wait"]) {
  const i = args.indexOf(name);
  if (i >= 0) flags[name.slice(2)] = args.splice(i, 2)[1];
}
const fullIndex = args.indexOf("--full");
if (fullIndex >= 0) flags.full = !!args.splice(fullIndex, 1);
const [mode, snippetFile, target = "prod", out = "vibe-playground.png"] = args;
if (!["console", "shot"].includes(mode) || !snippetFile) {
  console.error(USAGE);
  process.exit(1);
}
const jsx = fs.readFileSync(path.resolve(snippetFile), "utf8");
const payload = JSON.stringify({ jsx, css: "" });

if (mode === "console") {
  console.log(`localStorage.setItem(${JSON.stringify(KEY)}, ${JSON.stringify(payload)}); location.reload();`);
  process.exit(0);
}

const root = process.env.VIBE_ROOT || process.cwd();
const resolve = mod => require.resolve(mod, { paths: [root, __dirname] });
const { chromium } = require(resolve("playwright"));
const channel = process.env.PW_CHANNEL ?? "chrome";
const base = out.replace(/\.png$/, "");

async function previewFrame(page) {
  for (let i = 0; i < 120; i++) {
    const frame = page.frames().find(f => f.url().includes("iframe.html"));
    if (frame) {
      const ready = await frame
        .evaluate(() => {
          const r = document.querySelector("#storybook-root");
          return !!r && r.children.length > 0 && !/Loading/i.test(r.innerText.slice(0, 40));
        })
        .catch(() => false);
      if (ready) return frame;
    }
    await page.waitForTimeout(500);
  }
  throw new Error("preview did not render within 60s");
}

async function run() {
  const browser = await chromium.launch({ ...(channel ? { channel } : {}), headless: true });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1300, height: 800 }, bypassCSP: true });
    await ctx.addInitScript(([k, v]) => localStorage.setItem(k, v), [KEY, payload]);
    const page = await ctx.newPage();
    await page.goto(TARGETS[target] || target, { timeout: 120000 });
    let frame = await previewFrame(page);
    await page.waitForTimeout(2000);
    frame = await previewFrame(page);
    if (flags.focus) {
      const el = frame.locator(`[id="${flags.focus}"]`);
      const inner = el.locator('[tabindex="0"], button, a[href], input').first();
      const focusable = await el.evaluate(e => e.getAttribute("tabindex") !== null && e.tabIndex >= 0);
      await (focusable || !(await inner.count()) ? el : inner).focus();
    }
    await page.waitForTimeout(Number(flags.wait ?? 1500));
    const text = await frame.locator("#storybook-root").innerText();
    const box = await page.locator('iframe[src*="iframe.html"]').boundingBox();
    const contentHeight = await frame.evaluate(() => document.documentElement.scrollHeight);
    if (box && contentHeight > box.height) {
      const { width, height } = page.viewportSize();
      await page.setViewportSize({ width, height: Math.ceil(height + contentHeight - box.height) });
      await page.waitForTimeout(500);
    }
    if (flags.full) await page.screenshot({ path: out });
    else await page.locator('iframe[src*="iframe.html"]').screenshot({ path: out });
    console.log(text);
    if (flags.tree) {
      await frame.evaluate(fs.readFileSync(resolve("axe-core/axe.min.js"), "utf8"));
      const tree = await frame.evaluate(`(${axTree.toString()})(window, ${JSON.stringify(flags.tree)})`);
      fs.writeFileSync(`${base}.ax.txt`, tree + "\n");
      console.log(`\n-- accessibility tree (${flags.tree})\n${tree}`);
    }
    if (flags.dom) {
      const dom = await frame.evaluate(`(d => String(${flags.dom}))(document)`);
      fs.writeFileSync(`${base}.dom.txt`, dom + "\n");
      console.log(`\n-- dom\n${dom}`);
    }
    console.log("\nscreenshot: " + out);
  } finally {
    await browser.close().catch(() => {});
  }
}

(async () => {
  for (let attempt = 1; ; attempt++) {
    try {
      return await run();
    } catch (e) {
      const reload = /closed|detached|navigat|did not render/i.test(e.message);
      if (!reload || attempt === 3) {
        console.error(e.message);
        process.exit(1);
      }
      console.error(`attempt ${attempt} failed (${e.message.split("\n")[0]}); Vite may be re-optimizing, retrying in 20s`);
      await new Promise(r => setTimeout(r, 20000));
    }
  }
})();
