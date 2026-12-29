// Draws Pixel Town's pictures: pixel-town/art/town.px.js -> pixel-town/images/*.png and logo.png.
// Needs claude-pxl (https://github.com/crsolver/claude-pxl) next to this folder, or PXL_DIR.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const zlib = require('node:zlib');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const PACK = path.join(ROOT, 'pixel-town');
const PXL = path.join(process.env.PXL_DIR || path.join(ROOT, '..', 'claude-pxl'), 'bin', 'pxl.js');

/** A PNG as { width, height, pixel(x, y) -> [r, g, b] }: 8 bits, palette or colour, as pxl writes them. */
function readPng(file) {
  const png = fs.readFileSync(file);
  const parts = {};
  for (let at = 8; at < png.length;) {
    const size = png.readUInt32BE(at);
    const type = png.toString('latin1', at + 4, at + 8);
    parts[type] = Buffer.concat([parts[type] || Buffer.alloc(0), png.subarray(at + 8, at + 8 + size)]);
    at += size + 12;
  }
  const [width, height] = [parts.IHDR.readUInt32BE(0), parts.IHDR.readUInt32BE(4)];
  const bytes = { 2: 3, 3: 1, 6: 4 }[parts.IHDR[9]];
  if (parts.IHDR[8] !== 8 || !bytes) throw new Error(`${file} is not an 8-bit palette or colour PNG`);
  const raw = zlib.inflateSync(parts.IDAT);
  const row = width * bytes;
  const out = Buffer.alloc(row * height);
  for (let y = 0; y < height; y++) for (let i = 0; i < row; i++) {
    const [left, up, corner] = [i >= bytes ? out[y * row + i - bytes] : 0, y ? out[(y - 1) * row + i] : 0, y && i >= bytes ? out[(y - 1) * row + i - bytes] : 0];
    const guess = left + up - corner;
    const [dl, du, dc] = [left, up, corner].map((v) => Math.abs(guess - v));
    const add = [0, left, up, (left + up) >> 1, dl <= du && dl <= dc ? left : du <= dc ? up : corner][raw[y * (row + 1)]];
    out[y * row + i] = raw[y * (row + 1) + 1 + i] + add;
  }
  return { width, height, pixel: (x, y) => { const at = (y * width + x) * bytes; return bytes === 1 ? [...parts.PLTE.subarray(out[at] * 3, out[at] * 3 + 3)] : [...out.subarray(at, at + 3)]; } };
}
/** Saves a picture `times` larger as 8-bit RGB, the kind PolyKit takes for a logo. */
function saveLarger({ width, height, pixel }, times, file) {
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
    const ends = Buffer.alloc(8);
    ends.writeUInt32BE(data.length, 0);
    ends.writeUInt32BE(zlib.crc32(body), 4);
    return Buffer.concat([ends.subarray(0, 4), body, ends.subarray(4)]);
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width * times, 0);
  head.writeUInt32BE(height * times, 4);
  head.set([8, 2, 0, 0, 0], 8);
  const rows = [];
  for (let y = 0; y < height * times; y++) {
    rows.push(0);
    for (let x = 0; x < width * times; x++) rows.push(...pixel(Math.floor(x / times), Math.floor(y / times)));
  }
  fs.writeFileSync(file, Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(Buffer.from(rows), { level: 9 })), chunk('IEND', Buffer.alloc(0))]));
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pixel-town-'));
try {
  execFileSync(process.execPath, [PXL, 'build', path.join(PACK, 'art', 'town.px.js'), '--out', tmp, '--no-preview'], { stdio: ['ignore', 'ignore', 'inherit'] });
  fs.rmSync(path.join(PACK, 'images'), { recursive: true, force: true });
  fs.mkdirSync(path.join(PACK, 'images'));
  for (const folder of ['scenes', 'sprites']) for (const file of fs.readdirSync(path.join(tmp, folder))) {
    if (file.endsWith('.png') && file !== 'logo.png') fs.copyFileSync(path.join(tmp, folder, file), path.join(PACK, 'images', file));
  }
  // The logo is drawn 32 x 32 and saved eight times larger.
  saveLarger(readPng(path.join(tmp, 'scenes', 'logo.png')), 8, path.join(PACK, 'logo.png'));
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
