'use strict';
// The pictures. Pick the groups on the command line: TRY_ARGS=tour,screens,small,plain,campus[,theme:look...].
const fs = require('node:fs'), path = require('node:path');
const LOOKS = ['kip-terminal:paper', 'kip-terminal:phosphor', 'linen-sage:linen', 'linen-sage:moss', 'aurora:dawn', 'aurora:night', 'duo-ish:light', 'duo-ish:dark', 'chalk-paper:exercise-book', 'chalk-paper:blackboard', 'pixel-town:main-street', 'pixel-town:rooftop', 'scissors-glue:morning', 'scissors-glue:moonlight'];
const src = fs.readFileSync(path.join(process.env.PK_ROOT, 'scripts/screenshots/shots.js'), 'utf8');
const grab = (name) => { const m = { exports: {} }; new Function('module', 'process', 'require', `${src};module.exports.x=${name}`)(m, process, () => ({})); return m.exports.x; };
const TEXT = `const press=async(t,root=document)=>{const b=[...root.querySelectorAll('button,a,[role="tab"],[role="button"]')].find(x=>x.offsetParent&&x.textContent.trim().replace(/\\s*\\d+$/,'')===t);b?.click();await wait(900);return !!b};`;
const deck = "el('study-tab-practice').click(); await wait(500); document.querySelector('#study-deck-list [data-deck-id]')?.click(); await wait(800);";
const today = "await nav('dashboard'); document.querySelector('.dash-title').scrollIntoView({block:'center'}); await wait(500);";
const notes = "await nav('study'); el('study-tab-notes').click(); await wait(900); const row=(t)=>[...document.querySelectorAll('[role=\"treeitem\"][data-id]')].find((r)=>r.textContent.includes(t)); if(!row('Week 3')){row('Cloud Systems').click(); await wait(400); if(!row('Week 3')){row('Cloud Systems').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));await wait(500);}} row('Week 3').click(); await wait(1200);";
const appearance = "await nav('settings'); [...document.querySelectorAll('.pk-set-tab')].find(b=>/Appearance/.test(b.textContent)).click(); await wait(500);";
const moodle = (tab, more = '') => `await nav('moodle'); q('[data-mtab="${tab}"]').click(); await wait(1500); ${more}`;
const canvas = (more) => `${TEXT} await nav('canvas'); await wait(600); ${more}`;
const PAGES = {
  tour: { today, lower: "q('.pk-bento-cell[data-widget=\"timetable\"]').scrollIntoView({block:'start'}); await wait(600);", tasks: "await nav('tasks');", month: "await nav('calendar'); await wait(400);", notes, decks: `await nav('study'); ${deck}`, mcp: "await nav('ide');", help: "await nav('help');", appearance, spotlight: "await nav('dashboard'); el('btn-spotlight').click(); await wait(400); const i=el('spotlight-input'); i.value='cloud'; i.dispatchEvent(new Event('input',{bubbles:true})); await wait(900);" },
  campus: {
    'moodle-courses': moodle('courses', "for(let i=0;i<20&&!q('.master-item[data-cid]');i++) await wait(250); q('.master-item[data-cid]')?.click(); await wait(1800);"),
    'moodle-assignments': moodle('assignments', "document.querySelector('#assign-master-list .master-item')?.click(); await wait(1200);"),
    'moodle-quizzes': moodle('quizzes'), 'moodle-grades': moodle('grades', "document.querySelector('#grades-course-master-list .master-item')?.click(); await wait(1200);"),
    'moodle-announcements': moodle('announcements'), 'moodle-inbox': moodle('inbox'),
    'canvas-home': canvas("await press('Dashboard'); q('[data-cnav]')?.click(); await wait(900);"),
    'canvas-modules': canvas("q('[data-cid] h3, .canvas-course-card, [data-open-course]')?.click(); await wait(1500);"),
    'canvas-assignments': canvas("await press('Assignments'); await wait(600);"), 'canvas-grades': canvas("await press('Grades'); await wait(600);"),
    'canvas-quizzes': canvas("await press('Quizzes'); await wait(600);"), 'canvas-discussions': canvas("await press('Discussions'); await wait(600);"),
  },
};
const CLOSE = "document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); el('spotlight-input')?.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); await wait(300);";
module.exports = async (d, args) => {
  const looks = args.filter((a) => a.includes(':')), groups = args.filter((a) => !a.includes(':'));
  console.log('displays', JSON.stringify(d.display()));
  await d.size(1280, 800);
  await d.js(grab('midSession'));
  await d.js(`await ${grab('makeNotes')}`);
  if (groups.includes('campus')) {
    console.log('moodle', JSON.stringify(await d.js(`return await ${grab('signInToMoodle')}`)).slice(0, 200));
    console.log('canvas', JSON.stringify(await d.js("return await window.polykit.addons.invoke('canvas','saveLogin',[{baseUrl:'https://canvas.example.edu',token:'made-up-token'}])")).slice(0, 200));
  }
  await d.reload();
  const run = async (code, what) => { try { return await d.js(code); } catch (e) { console.log(what, e.message.slice(0, 200)); return null; } };
  for (const look of looks.length ? looks : LOOKS) {
    const name = look.replace(':', '-'), id = look.split(':')[0];
    await d.js(`await PolyKitThemes.use('${look}'); await document.fonts.ready; await wait(700);`);
    if (await d.js('return document.documentElement.dataset.pkTheme') !== look) throw new Error(`${look} is not on`);
    for (const g of ['tour', 'campus']) if (groups.includes(g)) for (const [page, code] of Object.entries(PAGES[g])) {
      await run(code, `${name} ${page}`); await d.wait(250); await d.shot(`${name}.${page}`);
      if (groups.includes('contrast')) for (const line of await d.contrast()) console.log('READ', name, page, line);
      if (page === 'spotlight') await run(CLOSE, page);
    }
    if (groups.includes('screens')) {
      if (d.platform === 'darwin') await d.size(1010, 640); // the runner's screen is small
      await run(today, name); await d.screen(`${name}.window`);
      await run("el('sidebar-toggle-btn')?.click() ?? q('.sidebar-toggle-btn').click(); await wait(600);", name); await d.screen(`${name}.window-rail`);
      await run("q('.sidebar-toggle-btn').click(); await wait(600);", name);
      if (d.platform === 'darwin') await d.size(1280, 800);
    }
    if (groups.includes('small')) { console.log(name, await d.size(1024, 640)); await run(today, name); await d.shot(`${name}.small`); await run(notes, name); await d.shot(`${name}.small-notes`); await d.size(1280, 800); }
    if (groups.includes('plain')) {
      const has = await run(`${appearance} const b=el('${id}-art'); if(!b) return false; b.click(); await wait(300); return b.offsetParent!==null&&document.documentElement.classList.contains('${id}-plain')`, name);
      const others = await run(`return [...document.querySelectorAll('.toggle-switch')].filter(x=>x.offsetParent).map(x=>x.id).join(' ')`, name);
      console.log(name, 'sidebar art switch:', has, '| switches shown:', others);
      if (has) { await run(today, name); await d.shot(`${name}.plain`); await run(`${appearance} el('${id}-art').click(); await wait(200);`, name); }
    }
    console.log(name, 'done');
  }
};
module.exports.LOOKS = LOOKS;
