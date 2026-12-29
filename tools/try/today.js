'use strict';
// The whole Today page in one tall window, wide and narrow: TRY_ARGS=[contrast,][used,][edit,]theme:look,...
const { LOOKS } = require('./look.js');
module.exports = async (d, args) => {
  // The page a new person gets, with every other card that has its own look below it.
  await d.size(1280, 1900);
  console.log('layout', JSON.stringify(await d.js(`const now = await window.polykit.dashboard.getLayout();
    const rows = [['timetable', 0, 0, 8, 8], ['kip-companion', 8, 0, 4, 8], ['my-day', 0, 8, 4, 8], ['quick-tasks', 4, 8, 4, 8], ['next-exam', 8, 8, 4, 4], ['recent-notes', 8, 12, 4, 4],
      ['week-ahead', 0, 16, 12, 6], ['quick-review', 0, 22, 4, 8], ['stat-cards', 4, 22, 8, 2], ['spotlight-hero', 4, 24, 8, 3], ['pinned-strip', 4, 27, 8, 3]];
    const r = await window.polykit.dashboard.saveLayout({ expectedRevision: now.revision, layout: { ...now.layout, exact: true, before: undefined, away: undefined, base: undefined, breakpoints: { lg: rows.map(([widget, x, y, w, h]) => ({ i: widget, widget, x, y, w, h })) } } }); return r.success || r.message;`)));
  await d.reload();
  const looks = args.filter((a) => a.includes(':') || a === 'light' || a === 'dark');
  for (const look of looks.length ? looks : LOOKS) for (const [w, h] of args.includes('parts') ? [[1280, 1900]] : [[1280, 1900], [900, 2600]]) {
    const name = `${look.replace(':', '-')}.${w}`;
    console.log(name, (await d.size(w, h)).join('x'));
    await d.js(`await PolyKitThemes.use('${look}'); await document.fonts.ready; await nav('dashboard'); await wait(1200); q('.workspace')?.scrollTo(0,0); await wait(300);`);
    // The same page a little later: notes written, a card answered, a task being added.
    if (args.includes('used')) await d.js(`for (const text of document.querySelector('.pk-notes-row') ? [] : ['Load balancers keep state?', 'Ask about the sprint review', 'Exam covers chapters 1 to 6']) {
        const i = q('.pk-notes-jot input'); i.focus(); i.value = text; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); i.form?.requestSubmit(); await wait(700); }
      q('.pk-review #btn-practice-reveal')?.click(); q('.pk-ahead-add')?.click(); await wait(700);`);
    if (args.includes('edit')) await d.js(`[...document.querySelectorAll('#view-dashboard .btn')].find((b) => /Customize/.test(b.textContent))?.click(); await wait(900);`);
    // The runners' screens are small, so the lower cards get pictures of their own.
    if (args.includes('parts')) for (const card of ['my-day', 'week-ahead']) {
      await d.js(`q('.pk-bento-cell[data-widget="${card}"]').scrollIntoView({ block: 'start' }); await wait(400);`);
      await d.shot(`${name}.${card}`);
    }
    await d.shot(name);
    if (args.includes('contrast')) for (const line of await d.contrast()) console.log('READ', name, line);
  }
};
