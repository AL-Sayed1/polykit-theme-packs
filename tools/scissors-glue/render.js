// electron render.js in out w h scale [transparent]
const { app, BrowserWindow } = require('electron'); const fs = require('fs'); const a = process.argv.slice(-5);
app.commandLine.appendSwitch('force-device-scale-factor', a[4]);
app.whenReady().then(async () => { const w = new BrowserWindow({ width: +a[2], height: +a[3], show: true, frame: false, transparent: true, webPreferences: { offscreen: false } }); w.setContentSize(+a[2], +a[3]); await w.loadFile(a[0]); await new Promise((r) => setTimeout(r, 700)); fs.writeFileSync(a[1], (await w.webContents.capturePage()).toPNG()); app.exit(0); });
