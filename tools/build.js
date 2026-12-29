// Checks and tests every theme pack (and with --pack, writes <pack>/dist/<id>-<version>.pkaddon) with PolyKit's pkaddon.
// Needs PolyKit's source next to this folder (or POLYKIT_DIR).
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const PACKS = ['kip-terminal', 'linen-sage', 'aurora', 'duo-ish', 'chalk-paper', 'pixel-town', 'scissors-glue'];
const CLI = path.join(process.env.POLYKIT_DIR || path.join(ROOT, '..', 'polykit'), 'ai-skill', 'skills', 'polykit-addon', 'scripts', 'pkaddon.js');

let failed = false;
for (const id of PACKS) {
  for (const command of ['check', 'test', ...(process.argv.includes('--pack') ? ['pack'] : [])]) {
    const res = spawnSync(process.execPath, [CLI, command, path.join(ROOT, id)], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    const output = `${res.stdout}${res.stderr}`;
    if (res.status !== 0) {
      failed = true;
      console.log(`--- ${id}: ${command} failed\n${output}`);
    } else {
      console.log(`${id}: ${command} ok`);
      if (/\bwarning\s+PK/i.test(output)) console.log(output);
    }
  }
}
process.exitCode = failed ? 1 : 0;
