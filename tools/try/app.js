'use strict';
const fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process');
const { app, screen } = require('electron');
const ROOT = process.env.PK_ROOT, OUT = process.env.TRY_OUT;
const { installFetchRewriter } = require(path.join(ROOT, 'tests/e2e/helpers/fetchRewriter'));
app.setPath('userData', process.env.POLYKIT_ELECTRON_USER_DATA);
if (process.env.TRY_SCALE) app.commandLine.appendSwitch('force-device-scale-factor', process.env.TRY_SCALE);
installFetchRewriter(JSON.parse(process.env.POLYKIT_MOCK_REWRITE_MAP), { blockExternal: true });
const windows = [];
app.on('browser-window-created', (_, w) => {
  windows.push(w);
  w.webContents.on('console-message', (e) => { if (e.level === 'error') console.log('[page]', String(e.message).slice(0, 300)); });
});
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const HELP = "const wait=(ms)=>new Promise(r=>setTimeout(r,ms));const el=(i)=>document.getElementById(i);const q=(s)=>document.querySelector(s);const nav=async(v)=>{q('[data-nav=\"'+v+'\"]').click();await wait(900)};";
const d = {
  wait, out: OUT, platform: process.platform,
  js: (code) => windows[0].webContents.executeJavaScript(`(async()=>{${HELP}${code}})()`, true),
  // The page as PolyKit draws it.
  shot: async (name) => { const i = await windows[0].webContents.capturePage(); fs.writeFileSync(path.join(OUT, `${name}.jpg`), i.toJPEG(92)); },
  // The window as the system shows it, with its own buttons and shadow.
  screen: async (name) => {
    const file = path.join(OUT, `${name}.png`), w = windows[0];
    w.show(); w.focus(); w.moveTop(); await wait(500);
    if (process.platform === 'darwin') { const b = w.getBounds(); execFileSync('screencapture', ['-x', `-R${b.x},${b.y},${b.width},${b.height}`, file]); }
    else if (process.platform === 'win32') execFileSync('powershell', ['-NoProfile', '-Command', `Add-Type -AssemblyName System.Windows.Forms,System.Drawing; $s=[Windows.Forms.SystemInformation]::VirtualScreen; $b=New-Object Drawing.Bitmap $s.Width,$s.Height; [Drawing.Graphics]::FromImage($b).CopyFromScreen($s.X,$s.Y,0,0,$b.Size); $b.Save('${file}')`]);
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
