#!/usr/bin/env node
const fs = require("fs");
const zlib = require("zlib");

function decodePng(file) {
  const buf = fs.readFileSync(file);
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error(`${file}: not a PNG`);
  let pos = 8;
  let width, height, depth, type, interlace;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const kind = buf.toString("ascii", pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (kind === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      depth = data[8];
      type = data[9];
      interlace = data[12];
    } else if (kind === "IDAT") idat.push(data);
    else if (kind === "IEND") break;
    pos += 12 + len;
  }
  const channels = { 0: 1, 2: 3, 4: 2, 6: 4 }[type];
  if (depth !== 8 || !channels || interlace) throw new Error(`${file}: only 8-bit, non-interlaced grey/RGB/RGBA PNGs`);
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const px = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? px[y * stride + x - channels] : 0;
      const b = y > 0 ? px[(y - 1) * stride + x] : 0;
      const c = x >= channels && y > 0 ? px[(y - 1) * stride + x - channels] : 0;
      let v = line[x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      px[y * stride + x] = v & 0xff;
    }
  }
  const rgb = (x, y) => {
    const i = y * stride + x * channels;
    return channels < 3 ? [px[i], px[i], px[i]] : [px[i], px[i + 1], px[i + 2]];
  };
  return { width, height, rgb };
}

function diff(A, B, { threshold = 0, crop } = {}) {
  const sameSize = A.width === B.width && A.height === B.height;
  const [cx, cy, cw, ch] = crop || [0, 0, Math.min(A.width, B.width), Math.min(A.height, B.height)];
  if (crop && (cx < 0 || cy < 0 || cx + cw > Math.min(A.width, B.width) || cy + ch > Math.min(A.height, B.height)))
    throw new Error(`crop ${crop.join(",")} is outside ${A.width}x${A.height} or ${B.width}x${B.height}`);
  let changed = 0;
  let box = null;
  for (let y = cy; y < cy + ch; y++) {
    for (let x = cx; x < cx + cw; x++) {
      const p = A.rgb(x, y), q = B.rgb(x, y);
      if (Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1]), Math.abs(p[2] - q[2])) > threshold) {
        changed++;
        box = box ? [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)] : [x, y, x, y];
      }
    }
  }
  return { sameSize, changed, total: cw * ch, box, failed: changed > 0 || (!sameSize && !crop) };
}

function main(argv) {
  const args = argv.slice();
  const opt = name => {
    const i = args.indexOf(name);
    return i >= 0 ? args.splice(i, 2)[1] : undefined;
  };
  const threshold = Number(opt("--threshold") ?? 0);
  const crop = (opt("--crop") || "").split(",").filter(Boolean).map(Number);
  const [fa, fb] = args;
  if (!fa || !fb || Number.isNaN(threshold) || (crop.length && crop.length !== 4)) {
    console.error("usage: pixdiff.js <before.png> <after.png> [--crop x,y,w,h] [--threshold 0]");
    return 2;
  }
  const A = decodePng(fa);
  const B = decodePng(fb);
  const r = diff(A, B, { threshold, crop: crop.length === 4 ? crop : undefined });
  const note = crop.length ? "" : " (fails; pass --crop to compare a region)";
  if (!r.sameSize) console.log(`size differs: ${A.width}x${A.height} vs ${B.width}x${B.height}${note}`);
  console.log(`changed pixels: ${r.changed} of ${r.total}` + (r.box ? ` (bbox ${r.box.join(",")})` : ""));
  return r.failed ? 1 : 0;
}

if (require.main === module) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 2;
  }
}

module.exports = { decodePng, diff, main };
