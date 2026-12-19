// Fits each player screenshot into 1920x1080 (Play Store 16:9), padding with the game's sky.
// Run: node mobile/store/make-screenshots.cjs <repo>
const { chromium } = require(process.argv[2] + '/node_modules/playwright'); const fs = require('fs');
(async () => {
  const repo = process.argv[2];
  const b = await chromium.launch({ executablePath: 'C:/Users/Mauricio Henrique/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe' });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.setContent('<style>body{margin:0}</style><canvas id=c width=1920 height=1080></canvas>');
  for (const n of [1, 2]) {
    const img = 'data:image/png;base64,' + fs.readFileSync(`${repo}/references/screenshot-source-${n}.png`).toString('base64');
    await p.evaluate(async ([img, n]) => {
      const im = new Image(); im.src = img; await im.decode();
      const c = document.getElementById('c'), x = c.getContext('2d');
      // crop: print 1 has a grey line on top and a thin border on the right
      const L = 0, T = n === 1 ? 3 : 2, R = n === 1 ? 8 : 2, B = 2;
      const sw = im.width - L - R, sh = im.height - T - B;
      const s = Math.min(1920 / sw, 1080 / sh), w = sw * s, h = sh * s;
      const dx = n === 1 ? 0 : (1920 - w) / 2, dy = (1080 - h) / 2; // print 1's island is cut on its left: keep it on the edge
      // pad by stretching the print's own edge pixels (plain sky), so there is no seam
      if (dx + w < 1920) x.drawImage(im, L + sw - 2, T, 1, sh, dx + w - 1, dy, 1920 - dx - w + 1, h);
      if (dx > 0) x.drawImage(im, L + 1, T, 1, sh, 0, dy, dx + 1, h);
      if (dy > 0) { // top and bottom rows cross the HUD and buttons: use the sky colour at the right edge
        const t = document.createElement('canvas'); t.width = im.width; t.height = im.height; const tx = t.getContext('2d'); tx.drawImage(im, 0, 0);
        const px = (a, b) => { const d = tx.getImageData(a, b, 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; };
        x.fillStyle = px(L + sw - 3, T + 1); x.fillRect(0, 0, 1920, dy + 1);
        x.fillStyle = px(L + sw - 3, T + sh - 2); x.fillRect(0, dy + h - 1, 1920, 1080 - dy - h + 1);
      }
      x.drawImage(im, L, T, sw, sh, dx, dy, w, h);
    }, [img, n]);
    await p.locator('#c').screenshot({ path: `${repo}/mobile/store/screenshot-${n}.png` });
  }
  await b.close();
})();
