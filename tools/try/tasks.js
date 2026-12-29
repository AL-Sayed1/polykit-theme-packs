'use strict';
// Tasks and Calendar in every state: TRY_ARGS=small?,theme:look...
const { LOOKS } = require('./look');
const H = `const all=(s)=>[...document.querySelectorAll(s)]; const row=(t)=>all('#tasks-main-list [data-task-id]').find(r=>r.querySelector('.task-title').textContent.startsWith(t)); const type=(i,v)=>{i.focus();i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))}; const click=(e,x={})=>e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,...x})); const esc=async()=>{for(let i=0;i<3;i++){(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));await wait(120)} document.activeElement?.blur()}; const open=async(v)=>{await nav(v);await wait(300)};`;
const PAGES = {
  list: "await open('tasks');",
  typed: "type(el('tasks-add-input'),'Lab report friday 5pm IT6024 high'); await wait(500);",
  picked: "type(el('tasks-add-input'),''); await esc(); all('.pk-week-day')[2].click(); await wait(400); row('')?.dispatchEvent(new MouseEvent('mouseover',{bubbles:true}));",
  open: "all('.pk-week-day')[2].click(); await wait(300); row('Lab report').querySelector('.task-title').click(); await wait(700);",
  add: "await esc(); el('btn-tasks-new').click(); await wait(700);",
  date: "q('[data-tp=\"due\"]').click(); await wait(400);",
  filter: "await esc(); await esc(); el('btn-tasks-filter').click(); await wait(400);",
  bar: "await esc(); const m={ctrlKey:true,metaKey:/Mac/.test(navigator.platform)}; click(row('Finish').querySelector('.task-title'),m); click(row('Sprint').querySelector('.task-title'),m); await wait(400);",
  month: "await esc(); await open('calendar'); q('[data-cal-mode=\"month\"]').click(); await wait(600);",
  sources: "el('btn-cal-sources').click(); await wait(400);",
  week: "await esc(); q('[data-cal-mode=\"week\"]').click(); await wait(700);",
  agenda: "q('[data-cal-mode=\"agenda\"]').click(); await wait(600);",
  today: "q('[data-cal-mode=\"month\"]').click(); await wait(200); await nav('dashboard'); q('.pk-bento-cell[data-widget=\"timetable\"]').scrollIntoView({block:'start'}); await wait(600);",
};
module.exports = async (d, args) => {
  const looks = args.filter((a) => a.includes(':') || a === 'light' || a === 'dark'), only = args.filter((a) => PAGES[a]);
  await d.size(1280, 800);
  for (const look of looks.length ? looks : LOOKS) for (const size of args.includes('small') ? [[1040, 640]] : args.includes('both') ? [[1280, 800], [1040, 640]] : [[1280, 800]]) {
    await d.size(...size);
    const name = look.replace(':', '-') + (size[0] < 1200 ? '.small' : '');
    await d.js(`await PolyKitThemes.use('${look}'); await document.fonts.ready; await wait(600);`);
    for (const [page, code] of Object.entries(PAGES)) {
      try { await d.js(H + code); } catch (e) { console.log(name, page, e.message.slice(0, 160)); }
      if (only.length && !only.includes(page)) continue;
      await d.wait(200); await d.shot(`${name}.${page}`);
      if (args.includes('contrast')) for (const line of await d.contrast()) console.log('READ', name, page, line);
    }
    await d.js(H + 'await esc()');
    console.log(name, 'done');
  }
};
