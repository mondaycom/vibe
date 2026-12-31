const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const zlib = require("zlib");
const { spawnSync } = require("child_process");

const SCRIPT = path.join(__dirname, "pixdiff.js");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pixdiff-test-"));
test.after(() => fs.rmSync(dir, { recursive: true, force: true }));

function chunk(kind, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  return Buffer.concat([len, Buffer.from(kind, "ascii"), data, Buffer.alloc(4)]);
}

function png(name, width, height, hex) {
  const rgb = [0, 2, 4].map(i => parseInt(hex.slice(1 + i, 3 + i), 16));
  const row = Buffer.concat([Buffer.from([0]), Buffer.from(Array.from({ length: width }, () => rgb).flat())]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  const file = path.join(dir, name);
  fs.writeFileSync(
    file,
    Buffer.concat([
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      chunk("IHDR", ihdr),
      chunk("IDAT", zlib.deflateSync(Buffer.concat(Array.from({ length: height }, () => row)))),
      chunk("IEND", Buffer.alloc(0))
    ])
  );
  return file;
}

const run = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8" });

test("identical images pass", () => {
  const r = run(png("a.png", 200, 100, "#ffffff"), png("b.png", 200, 100, "#ffffff"));
  assert.equal(r.status, 0);
  assert.match(r.stdout, /changed pixels: 0 of 20000/);
});

test("a size difference fails", () => {
  const r = run(png("short.png", 200, 100, "#ffffff"), png("tall.png", 200, 140, "#ffffff"));
  assert.equal(r.status, 1);
  assert.match(r.stdout, /size differs: 200x100 vs 200x140/);
});

test("a crop inside both images compares only that region", () => {
  const r = run(png("short.png", 200, 100, "#ffffff"), png("tall.png", 200, 140, "#ffffff"), "--crop", "0,0,200,100");
  assert.equal(r.status, 0);
});

test("a crop outside either image is an error, not a pass", () => {
  const r = run(png("short.png", 200, 100, "#ffffff"), png("tall.png", 200, 140, "#ffffff"), "--crop", "0,0,200,140");
  assert.equal(r.status, 2);
});

test("a small colour shift counts by default", () => {
  const r = run(png("white.png", 200, 100, "#ffffff"), png("grey.png", 200, 100, "#f2f2f2"));
  assert.equal(r.status, 1);
  assert.match(r.stdout, /changed pixels: 20000 of 20000/);
});

test("--threshold raises the bar for noise", () => {
  const r = run(png("white.png", 200, 100, "#ffffff"), png("grey.png", 200, 100, "#f2f2f2"), "--threshold", "16");
  assert.equal(r.status, 0);
});
