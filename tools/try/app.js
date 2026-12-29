'use strict';
const fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process');
const { app, nativeImage, screen } = require('electron');
const ROOT = process.env.PK_ROOT, OUT = process.env.TRY_OUT;
const { installFetchRewriter } = require(path.join(ROOT, 'tests/e2e/helpers/fetchRewriter'));
app.setPath('userData', process.env.POLYKIT_ELECTRON_USER_DATA);
app.commandLine.appendSwitch('use-mock-keychain'); // a Mac would ask for the keychain's password
if (process.env.TRY_SCALE) app.commandLine.appendSwitch('force-device-scale-factor', process.env.TRY_SCALE);
installFetchRewriter(JSON.parse(process.env.POLYKIT_MOCK_REWRITE_MAP), { blockExternal: true });
const windows = [];
app.on('browser-window-created', (_, w) => {
  windows.push(w);
  w.webContents.on('console-message', (e) => { if (e.level === 'error') console.log('[page]', String(e.message).slice(0, 300)); });
});
const note = console.log; console.log = (...a) => { note(...a); fs.appendFileSync(path.join(OUT, 'log.txt'), `${a.join(' ')}\n`); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const HELP = "const wait=(ms)=>new Promise(r=>setTimeout(r,ms));const el=(i)=>document.getElementById(i);const q=(s)=>document.querySelector(s);const nav=async(v)=>{q('[data-nav=\"'+v+'\"]').click();await wait(900)};";
const d = {
  wait, out: OUT, platform: process.platform,
  js: (code) => windows[0].webContents.executeJavaScript(`(async()=>{${HELP}${code}})()`, true),
  // The page as PolyKit draws it.
  shot: async (name, full = false) => { windows[0].webContents.sendInputEvent({ type: 'mouseMove', x: 1, y: 1 }); await wait(160); let i = await windows[0].webContents.capturePage(); if (process.env.TRY_SMALL && !full) i = i.resize({ width: 1100, quality: 'best' }); if (process.env.TRY_PNG) return fs.writeFileSync(path.join(OUT, `${name}.png`), i.toPNG()); fs.writeFileSync(path.join(OUT, `${name}.jpg`), i.toJPEG(process.env.TRY_SMALL ? 78 : 92)); },
  // Words that are hard to read: each one's colour against the colour there is most of behind it, under 4.5:1 (3:1 when large).
  contrast: async () => {
    const words = await d.js(`const out=[]; const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
      while(walk.nextNode()){ const n=walk.currentNode,t=n.nodeValue.trim(); if(t.length<2) continue; const e=n.parentElement; if(!e||e.closest('.kip-room,canvas,svg,.dash-companion-card,[aria-hidden="true"],:disabled')) continue;
        const r=document.createRange(); r.selectNodeContents(n); const b=r.getClientRects()[0]; if(!b||b.width<4||b.height<6||b.top<0||b.left<0||b.bottom>innerHeight||b.right>innerWidth) continue;
        const at=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2); if(!at||!(e===at||e.contains(at)||at.contains(e))) continue;
        const s=getComputedStyle(e); let o=1; for(let x=e;x;x=x.parentElement) o*=Number(getComputedStyle(x).opacity); if(o<.3||s.visibility!=='visible') continue;
        out.push({t:t.slice(0,40),x:b.left,y:b.top,w:b.width,h:b.height,c:s.webkitTextFillColor||s.color,o,size:parseFloat(s.fontSize),bold:Number(s.fontWeight)>=700,k:(e.className?.baseVal??e.className)+' < '+(e.parentElement?.className??'')}); }
      return {words:out,w:innerWidth}`);
    const img = await windows[0].webContents.capturePage(), { width, height } = img.getSize(), px = img.toBitmap(), bw = Math.round(Math.sqrt(px.length / 4 * width / height)), k = bw / words.w, poor = [];
    const lum = (c) => c.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
    for (const m of words.words) {
      const seen = new Map();
      for (let y = Math.max(0, Math.floor((m.y - 1) * k)); y < (m.y + m.h + 1) * k; y++) for (let x = Math.floor((m.x - 2) * k); x < (m.x + m.w + 2) * k; x++) {
        const i = (y * bw + x) * 4; if (i < 0 || i + 3 >= px.length) continue;
        const key = `${px[i + 2] & 248},${px[i + 1] & 248},${px[i] & 248}`, was = seen.get(key) || { n: 0, c: [px[i + 2], px[i + 1], px[i]] }; was.n++; seen.set(key, was);
      }
      const bg = [...seen.values()].sort((a, b) => b.n - a.n)[0]?.c, [r, g, b, a = 1] = (m.c.match(/[\d.]+/g) || []).map(Number); if (!bg || m.c.startsWith('color(')) continue;
      const fg = [r, g, b].map((v, i) => v * a * m.o + bg[i] * (1 - a * m.o)), [hi, lo] = [lum(fg), lum(bg)].sort((p, q) => q - p), ratio = (hi + 0.05) / (lo + 0.05);
      if (ratio < (m.size >= 24 || (m.size >= 18.6 && m.bold) ? 3 : 4.5)) poor.push(`${ratio.toFixed(2)} "${m.t}" rgb(${fg.map(Math.round)}) on rgb(${bg}) [${m.k.slice(0, 80)}]`);
    }
    return poor;
  },
  // The window as the system shows it, with its own buttons and shadow.
  screen: async (name) => {
    const file = path.join(OUT, `${name}.png`), w = windows[0];
    w.show(); w.focus(); w.moveTop(); await wait(500);
    if (process.platform === 'darwin') { const b = w.getBounds(); execFileSync('screencapture', ['-x', `-R${b.x},${b.y},${b.width},${b.height}`, file]); }
    else if (process.platform === 'win32') execFileSync('powershell', ['-NoProfile', '-Command', `Add-Type -AssemblyName System.Windows.Forms,System.Drawing; $s=[Windows.Forms.SystemInformation]::VirtualScreen; $b=New-Object Drawing.Bitmap $s.Width,$s.Height; [Drawing.Graphics]::FromImage($b).CopyFromScreen($s.X,$s.Y,0,0,$b.Size); $b.Save('${file}')`]);
    let i = nativeImage.createFromBuffer(fs.readFileSync(file)); const px = i.getSize();
    if (process.platform === 'win32') { const b = screen.dipToScreenRect(w, w.getBounds()), x = Math.max(0, b.x), y = Math.max(0, b.y); i = i.crop({ x, y, width: Math.min(b.width, px.width - x), height: Math.min(b.height, px.height - y) }); }
    fs.rmSync(file); fs.writeFileSync(file.replace(/png$/, 'jpg'), i.toJPEG(84));
  },
  size: async (w, h) => { windows[0].setContentSize(w, h); windows[0].center(); await wait(500); return windows[0].getContentSize(); },
  reload: async () => { const c = windows[0].webContents; await new Promise((r) => { c.once('did-finish-load', r); c.reloadIgnoringCache(); }); await wait(4500); },
  display: () => screen.getAllDisplays().map((x) => ({ size: x.size, work: x.workArea, scale: x.scaleFactor })),
};
app.whenReady().then(async () => {
  try {
    for (let i = 0; i < 120 && !(windows[0] && !windows[0].webContents.isLoading() && await d.js("return typeof PolyKitThemes==='object'&&!!q('[data-nav]')").catch(() => false)); i++) await wait(500);
    await wait(4000);
    await require(process.env.TRY_STEPS)(d, process.env.TRY_ARGS.split(',').filter(Boolean));
    app.exit(0);
  } catch (e) { console.error(e); app.exit(1); }
});
require(path.join(ROOT, 'src/main/main.js'));
