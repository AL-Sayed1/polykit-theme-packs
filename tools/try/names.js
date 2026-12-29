'use strict';
// The class card with a very long class name and a task that is due next, at five widths: the picture beside it stays clear.
const fs = require('node:fs'), path = require('node:path');
module.exports = async (d, args) => {
  const { LOOKS } = require('./look.js'), looks = args.filter((a) => a.includes(':'));
  for (const look of looks.length ? looks : LOOKS) for (const w of [1040, 1180, 1280, 1500, 1720]) {
    await d.size(w, 760);
    const box = await d.js(`await PolyKitThemes.use('${look}'); await document.fonts.ready; await nav('dashboard'); await wait(500);
      const c=q('.spotlight-card'), m=c.querySelector('.spotlight-main');
      m.querySelector('.spotlight-title').textContent='Advanced Software Engineering Studio and Professional Practice for Cloud Applications Two';
      let s=m.querySelector('.spotlight-due')||m.querySelector('.spotlight-sub'); if(!s){ s=document.createElement('div'); m.append(s); } s.className='spotlight-sub spotlight-due';
      s.innerHTML='<span class="spotlight-due-text">Due next: <strong class="spotlight-strong">Lab report on load balancers and content networks, part two</strong> (tomorrow, 23:59)</span>';
      q('.workspace')?.scrollTo(0,0); await wait(250); const r=c.getBoundingClientRect(); return [r.x-6,r.y-8,r.width+12,r.height+18];`);
    await d.shot('n', true);
    const { nativeImage } = require('electron'), f = path.join(d.out, 'n.jpg'), i = nativeImage.createFromBuffer(fs.readFileSync(f)), k = i.getSize().width / w;
    fs.writeFileSync(path.join(d.out, `${look.replace(':', '-')}.${w}.jpg`), i.crop({ x: Math.round(box[0] * k), y: Math.round(box[1] * k), width: Math.round(box[2] * k), height: Math.round(box[3] * k) }).toJPEG(86)); fs.rmSync(f);
  }
};
