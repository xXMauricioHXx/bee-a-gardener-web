const { chromium } = require(process.argv[2] + '/node_modules/playwright');
const path = require('path');
(async () => {
  const repo = process.argv[2], out = process.argv[3];
  const b = await chromium.launch({ executablePath: 'C:/Users/Mauricio Henrique/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe' });
  const p = await b.newPage({ viewport: { width: 1024, height: 500 } });
  const fs = require('fs'); const css = fs.readFileSync(repo + '/prototypes/bee-a-gardener/assets/fonts.css', 'utf8');
  const buf = fs.readFileSync(repo + '/references/feature-source.png'); const img = 'data:' + (buf[0] === 0x89 ? 'image/png' : 'image/jpeg') + ';base64,' + buf.toString('base64');
  await p.setContent(`<html><head><style>${css}</style><style>body{margin:0}</style></head><body><canvas id=c width=1024 height=500></canvas></body></html>`);
  await p.evaluate(async (img) => {
    await document.fonts.load("700 60px 'Fredoka'");
    const im = new Image(); im.src = img; await im.decode();
    const c = document.getElementById('c'), x = c.getContext('2d');
    // sample the screenshot's background for a seamless sky
    const t = document.createElement('canvas'); t.width = im.width; t.height = im.height;
    const tx = t.getContext('2d'); tx.drawImage(im, 0, 0);
    const px = (a, b) => { const d = tx.getImageData(a, b, 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; };
    const g = x.createLinearGradient(0, 0, 0, 500); g.addColorStop(0, px(1300, 250)); g.addColorStop(1, px(1300, 1000));
    x.fillStyle = g; x.fillRect(0, 0, 1024, 500);
    // garden crop from the screenshot, no HUD; top flush with the banner, left edge faded into the sky
    const sx = 0, sy = 216, sw = 1190, sh = 802, s = 494 / sh;
    const dw = sw * s, dh = sh * s, dx = 1024 - dw, dy = 0;
    const o = document.createElement('canvas'); o.width = Math.ceil(dw); o.height = Math.ceil(dh);
    const ox = o.getContext('2d'); ox.drawImage(im, sx, sy, sw, sh, 0, 0, dw, dh);
    ox.globalCompositeOperation = 'destination-out';
    const f = ox.createLinearGradient(0, 0, 70, 0); f.addColorStop(0, 'rgba(0,0,0,1)'); f.addColorStop(1, 'rgba(0,0,0,0)');
    ox.fillStyle = f; ox.fillRect(0, 0, 70, dh);
    x.drawImage(o, dx, dy);
    // title
    const F = "'Fredoka', 'Trebuchet MS', sans-serif";
    const tl = (s, cx, cy, size) => { x.font = `700 ${size}px ${F}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = size * 0.18; x.strokeStyle = '#fff7e6'; x.strokeText(s, cx, cy); x.fillStyle = '#4a2f14'; x.fillText(s, cx, cy); };
    const cx = dx / 2 + 14;
    tl('Bee a', cx, 190, 66); tl('Gardener', cx, 262, 66);
    window.__dx = dx;
  }, img);
  console.log('dx', await p.evaluate(() => window.__dx));
  await p.locator('#c').screenshot({ path: out });
  await b.close();
})();
