// Rebuilds public/downloads/pamela-swipe-extension.zip from the extension's
// source folder. The source is only read, never modified.
//
//   npm run zip:swipe
//   SWIPE_SRC="D:/path/to/pamela-swipe-extension" npm run zip:swipe
//
// The zip contains a top-level `pamela-swipe-extension/` folder (the one with
// manifest.json), matching the extension's INSTALL.md. No dependencies: a
// minimal ZIP writer on top of Node's zlib.
import { deflateRawSync } from "node:zlib";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC =
  process.env.SWIPE_SRC ??
  path.resolve(root, "..", "pamela-swipe-extension", "pamela-swipe-extension");
const OUT = path.join(root, "public", "downloads", "pamela-swipe-extension.zip");
const PREFIX = "pamela-swipe-extension/";
const IGNORE = new Set([".DS_Store", "Thumbs.db", ".git"]);

const manifest = JSON.parse(readFileSync(path.join(SRC, "manifest.json"), "utf8"));

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function walk(dir, rel = "") {
  return readdirSync(dir)
    .filter((name) => !IGNORE.has(name))
    .sort()
    .flatMap((name) => {
      const abs = path.join(dir, name);
      const r = rel + name;
      return statSync(abs).isDirectory() ? walk(abs, r + "/") : [{ abs, rel: r }];
    });
}

// Fixed DOS timestamp so rebuilding unchanged sources yields an identical zip.
const DOS_TIME = 0;
const DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;

const locals = [];
const centrals = [];
let offset = 0;
for (const file of walk(SRC)) {
  const data = readFileSync(file.abs);
  const deflated = deflateRawSync(data, { level: 9 });
  const useDeflate = deflated.length < data.length;
  const body = useDeflate ? deflated : data;
  const name = Buffer.from(PREFIX + file.rel, "utf8");
  const crc = crc32(data);

  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0x0800, 6); // UTF-8 names
  local.writeUInt16LE(useDeflate ? 8 : 0, 8);
  local.writeUInt16LE(DOS_TIME, 10);
  local.writeUInt16LE(DOS_DATE, 12);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(body.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(name.length, 26);
  locals.push(local, name, body);

  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(20, 4);
  central.writeUInt16LE(20, 6);
  central.writeUInt16LE(0x0800, 8);
  central.writeUInt16LE(useDeflate ? 8 : 0, 10);
  central.writeUInt16LE(DOS_TIME, 12);
  central.writeUInt16LE(DOS_DATE, 14);
  central.writeUInt32LE(crc, 16);
  central.writeUInt32LE(body.length, 20);
  central.writeUInt32LE(data.length, 24);
  central.writeUInt16LE(name.length, 28);
  central.writeUInt32LE(offset, 42);
  centrals.push(central, name);

  offset += local.length + name.length + body.length;
}

const centralBuf = Buffer.concat(centrals);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(centrals.length / 2, 8);
end.writeUInt16LE(centrals.length / 2, 10);
end.writeUInt32LE(centralBuf.length, 12);
end.writeUInt32LE(offset, 16);

mkdirSync(path.dirname(OUT), { recursive: true });
const zip = Buffer.concat([...locals, centralBuf, end]);
writeFileSync(OUT, zip);
console.log(
  `✓ ${path.relative(root, OUT)} — ${manifest.short_name} v${manifest.version}, ` +
    `${centrals.length / 2} files, ${(zip.length / 1024).toFixed(0)} KB`,
);
