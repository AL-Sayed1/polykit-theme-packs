// Draws Pixel Town's pictures: pixel-town/art/town.px.js -> pixel-town/images/*.png and logo.png.
// Needs claude-pxl (https://github.com/crsolver/claude-pxl) next to this folder, or PXL_DIR.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const PACK = path.join(ROOT, 'pixel-town');
const PXL = path.join(process.env.PXL_DIR || path.join(ROOT, '..', 'claude-pxl'), 'bin', 'pxl.js');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pixel-town-'));
try {
  execFileSync(process.execPath, [PXL, 'build', path.join(PACK, 'art', 'town.px.js'), '--out', tmp, '--no-preview'], { stdio: ['ignore', 'ignore', 'inherit'] });
  // The logo is 32 x 32 and shown much larger, so it is saved eight times its size.
  execFileSync(process.execPath, [PXL, 'build', path.join(PACK, 'art', 'town.px.js'), '--out', path.join(tmp, 'big'), '--only', 'logo', '--scale', '8'], { stdio: ['ignore', 'ignore', 'inherit'] });
  fs.rmSync(path.join(PACK, 'images'), { recursive: true, force: true });
  fs.mkdirSync(path.join(PACK, 'images'));
  for (const folder of ['scenes', 'sprites']) for (const file of fs.readdirSync(path.join(tmp, folder))) {
    if (file.endsWith('.png') && file !== 'logo.png') fs.copyFileSync(path.join(tmp, folder, file), path.join(PACK, 'images', file));
  }
  fs.copyFileSync(path.join(tmp, 'big', '_preview', 'logo.png'), path.join(PACK, 'logo.png'));
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
