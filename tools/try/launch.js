'use strict';
// Opens PolyKit from its source with every theme in this repository, demo data and two made-up campus sites, runs a list of
// steps in it and keeps the pictures: node tools/try/launch.js <steps.js> <out>. PK_ROOT is PolyKit's source; ADDONS are more addon folders.
const fs = require('node:fs'), path = require('node:path'), { spawn } = require('node:child_process');
const ROOT = path.resolve(process.env.PK_ROOT), REPO = path.join(__dirname, '..', '..');
const [steps, out] = process.argv.slice(2).map((p) => path.resolve(p));
(async () => {
  const { createHermeticEnv } = require(path.join(ROOT, 'tests/e2e/helpers/testEnv'));
  const { createMockPortalSuite } = require(path.join(ROOT, 'tests/e2e/helpers/mockServers'));
  const { STUDENT, CLASS_SCHEDULE } = require(path.join(ROOT, 'tests/e2e/fixtures/syntheticData'));
  const suite = await createMockPortalSuite(), canvas = await require('./canvas')();
  const env = createHermeticEnv({ prefix: 'pk-themes-' });
  env.seedConfig({ theme: 'dark', moodle: { base_url: suite.urls.moodle, token: STUDENT.moodleToken, user_info: { userid: STUDENT.moodleUserId, username: 'student', fullname: STUDENT.fullName } }, notifier: { enabled: false } });
  env.seedSharedData({ schedule: CLASS_SCHEDULE });
  require(path.join(ROOT, 'scripts/screenshots/demoData')).seed(env.dataDir);
  // A fuller list than the demo's: something late, planned, repeating, with steps and notes, and one done.
  const day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const store = require(path.join(ROOT, 'src/services/todoStore')).createTodoStore({ dataDir: env.dataDir });
  for (const t of [
    { title: 'Send the group photo', dueDate: day(-1) },
    { title: 'Lab report on load balancers', courseCode: 'IT6024', dueDate: day(4), dueTime: '17:00', planDate: day(0), notes: 'Use the diagram from week 3.\nTwo pages at most.', steps: [{ text: 'Outline', done: true }, { text: 'Draw the diagram', done: true }, { text: 'Write it up' }], priority: 'high' },
    { title: 'Weekly reading', courseCode: 'EN5010', dueDate: day(2), repeat: { every: 1, unit: 'week' } },
    { title: 'Think of a project name' },
  ]) { try { store.createTodo(t); } catch (e) { console.log('task', e.message); } }
  const packs = fs.readdirSync(REPO).map((d) => path.join(REPO, d)).filter((d) => fs.existsSync(path.join(d, 'addon.json')));
  const dirs = [...packs, ...(process.env.ADDONS || '').split(',').filter(Boolean).map((d) => path.resolve(d))];
  fs.mkdirSync(path.join(env.dataDir, 'addons'), { recursive: true });
  fs.writeFileSync(path.join(env.dataDir, 'addons', '.dev.json'), JSON.stringify({ links: dirs.map((dir) => ({ dir })) }));
  fs.mkdirSync(out, { recursive: true });
  const childEnv = env.getChildEnv({
    POLYKIT_SMOKE_MODE: '1', POLYKIT_KIP_PET: '1', PK_ROOT: ROOT, TRY_STEPS: steps, TRY_OUT: out, TRY_SCALE: process.env.TRY_SCALE || '',
    TRY_ARGS: process.env.TRY_ARGS || '', TZ: process.env.TZ || '',
    POLYKIT_MOCK_REWRITE_MAP: JSON.stringify({ ...suite.rewriteMap, 'https://canvas.example.edu': canvas.url }),
    POLYKIT_SHOTS_MOODLE: JSON.stringify({ baseUrl: suite.urls.moodle, token: STUDENT.moodleToken }),
  });
  delete childEnv.ELECTRON_RUN_AS_NODE;
  if (!childEnv.TZ) delete childEnv.TZ;
  const child = spawn(require(path.join(ROOT, 'node_modules/electron')), ['--no-sandbox', path.join(__dirname, 'app.js')], { cwd: ROOT, env: childEnv, stdio: 'inherit' });
  child.on('exit', async (code) => { try { env.cleanup(); } catch { /* the folder is temporary */ } canvas.close(); await suite.close(); process.exit(code || 0); });
})().catch((e) => { console.error(e); process.exit(1); });
