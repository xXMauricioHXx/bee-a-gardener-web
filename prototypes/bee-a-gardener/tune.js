// PROTOTYPE - NOT FOR PRODUCTION
// Question: dá vontade de voltar ao jardim para comprar o próximo upgrade e ver mais abelhas voando?
// Date: 2026-12-14
// The tweak panel. The backquote key (left of 1), or ?tune in the address, opens a slider for
// each config.js value that has value, min, max and step, and a button for each option of a
// switch (a word value with options), in the file's order; the game reads them live through
// tune.<name>. Save keeps them in this browser and copies them as a block the person pastes to
// Claude, who writes them into config.js (one-shot-tune.sh); Reset goes back to the last saved
// values. On this computer only: a shared build leaves this file out (one-shot-share.sh), and
// on a page served from anywhere else it does nothing.
//
// An add-on, never in the first build: one-shot-new.sh <name> --add tune.js copies it in. Wire
// it with one line in index.html, right after the config.js script tag and before the game's
// own script:
//     <script src="tune.js"></script>
(() => {
  'use strict';
  const local = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (!local || !window.CONFIG) return;
  const params = new URLSearchParams(location.search);
  const checked = !!(window.GAME_CLOCK || navigator.webdriver) || /Headless/.test(navigator.userAgent);
  const page = decodeURIComponent(location.pathname);
  const NAME = page.split('/').slice(-2, -1)[0] || 'game'; // the game's folder
  const STORE = 'tune:' + page;
  const isNum = c => ['value', 'min', 'max', 'step'].every(f => typeof c[f] === 'number');
  // A switch: a word value with two or more options, shown as a button each.
  const isPick = c => typeof c.value === 'string' && Array.isArray(c.options) && c.options.length > 1 && c.options.includes(c.value);
  const keys = Object.keys(CONFIG).filter(k => {
    const c = CONFIG[k];
    return c && typeof c === 'object' && (isNum(c) || isPick(c));
  });
  const picks = keys.filter(k => isPick(CONFIG[k]));
  const fits = (k, v) => picks.includes(k) ? CONFIG[k].options.includes(v) : typeof v === 'number';
  const base = {}; // config.js as written
  keys.forEach(k => { base[k] = CONFIG[k].value; });
  const snap = (k, v) => Number(Number(v).toFixed((String(CONFIG[k].step).split('.')[1] || '').length));
  const moved = k => dispatchEvent(new CustomEvent('tune', { detail: { key: k } })); // for a value the game reads once

  // A saved value stands only while config.js still holds the value it replaced: once Claude
  // writes it in, or config.js changes another way, this browser's copy is dropped.
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { saved = {}; }
  Object.keys(saved).forEach(k => {
    const s = saved[k];
    if (keys.includes(k) && s && s.was === base[k] && fits(k, s.value)) CONFIG[k].value = s.value;
    else delete saved[k];
  });
  const store = () => { try { localStorage.setItem(STORE, JSON.stringify(saved)); return true; } catch (e) { return false; } };
  store();

  // ---- The panel ------------------------------------------------------------------------
  const FONT = 'font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;color:#eee;';
  const el = (tag, css, text) => {
    const e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (text != null) e.textContent = text;
    return e;
  };
  const hint = el('div', FONT + 'position:fixed;right:6px;bottom:4px;opacity:.45;pointer-events:none;z-index:2147483647', '` tune');
  hint.id = 'tune-hint';
  if (!checked) document.body.appendChild(hint);
  let panel = null, out = null, note = null, open = false;
  const rows = {};
  function show(k) {
    const v = CONFIG[k].value;
    if (rows[k].buttons) rows[k].buttons.forEach(b => { b.style.background = b.dataset.value === v ? '#357' : '#333'; });
    else rows[k].input.value = v;
    rows[k].num.textContent = v === base[k] ? String(v) : `${v} (was ${base[k]})`;
  }
  function block() { // what Save copies: the game, then each value that differs from config.js
    const lines = keys.filter(k => CONFIG[k].value !== base[k]).map(k => `${k} ${base[k]} → ${CONFIG[k].value}`);
    return lines.length ? [`Tuned in the panel: ${NAME}`].concat(lines).join('\n') : '';
  }
  function save() {
    saved = {};
    keys.forEach(k => { if (CONFIG[k].value !== base[k]) saved[k] = { value: CONFIG[k].value, was: base[k] }; });
    const kept = store() ? 'Saved in this browser. ' : 'Not saved: this browser keeps nothing. ';
    out.value = block();
    out.style.display = out.value ? 'block' : 'none';
    if (!out.value) { note.textContent = kept + 'Nothing differs from config.js.'; return; }
    const said = ok => { note.textContent = kept + (ok ? 'Copied: paste it to Claude and say keep.' : 'Press Ctrl+C to copy it, then paste it to Claude and say keep.'); };
    out.focus(); out.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (e) { copied = false; }
    if (copied || !navigator.clipboard) said(copied);
    else navigator.clipboard.writeText(out.value).then(() => said(true), () => said(false));
  }
  function reset() {
    keys.forEach(k => { CONFIG[k].value = saved[k] ? saved[k].value : base[k]; show(k); moved(k); });
    note.textContent = Object.keys(saved).length ? 'Back to the saved values.' : 'Back to config.js.';
  }
  function build() {
    panel = el('div', FONT + 'position:fixed;top:8px;right:8px;width:290px;max-height:calc(100vh - 16px);overflow:auto;box-sizing:border-box;padding:8px 10px;background:rgba(10,10,10,.88);border:1px solid #555;border-radius:4px;z-index:2147483647');
    panel.id = 'tune';
    panel.appendChild(el('div', 'font-weight:bold;margin-bottom:6px', `Tune ${NAME} · \` to close`));
    if (L()) { // Mover objetos: this game's scenery can be dragged on the island
      moverBtn = el('button', FONT + 'width:100%;background:#333;border:1px solid #666;border-radius:3px;padding:4px;margin-bottom:4px', 'Mover objetos');
      moverBtn.id = 'tune-move'; moverBtn.addEventListener('click', () => { setMoving(!moving); moverBtn.blur(); });
      panel.append(moverBtn, el('div', 'color:#bbb;margin-bottom:8px', 'Arraste um objeto. Setas: ajuste fino (Shift: maior); num prédio, movem só a imagem dentro das casas. [ ]: tamanho. Esc: soltar. Save copia tudo.'));
    }
    if (window.game && window.game.grid) { // Mostrar grade: the land's cells and the room each thing takes, drawn by the game
      const gridBtn = el('button', FONT + 'width:100%;background:#333;border:1px solid #666;border-radius:3px;padding:4px;margin-bottom:4px', '');
      const showGrid = () => { const on = window.game.grid.on; gridBtn.style.background = on ? '#357' : '#333'; gridBtn.textContent = on ? 'Mostrar grade: ligado' : 'Mostrar grade'; };
      gridBtn.id = 'tune-grid'; gridBtn.addEventListener('click', () => { window.game.grid.on = !window.game.grid.on; showGrid(); gridBtn.blur(); }); showGrid();
      panel.append(gridBtn, el('div', 'color:#bbb;margin-bottom:8px', 'Casas do terreno. Laranja: canteiros. Azul: estruturas (casas inteiras). Vermelho: colmeia, estufa e ninho (as casas que ocupam). Verde: decorações (pé e, tracejado, metade da distância entre duas).'));
    }
    if (SH()) { // Editar sombras: this game's shadows can be moved and resized by hand
      shadeBtn = el('button', FONT + 'width:100%;background:#333;border:1px solid #666;border-radius:3px;padding:4px;margin-bottom:4px', 'Editar sombras');
      shadeBtn.id = 'tune-shadows'; shadeBtn.addEventListener('click', () => { setShading(!shading); shadeBtn.blur(); });
      panel.append(shadeBtn, el('div', 'color:#bbb;margin-bottom:8px', 'Arraste a sombra para mover; puxe a alça da direita (largura) ou de baixo (altura). Setas movem, [ ] largura, - = altura (Shift: maior). Vale para todas do mesmo tipo. Save copia tudo.'));
    }
    if (!keys.length) panel.appendChild(el('div', '', 'config.js has no values with min, max and step.'));
    keys.forEach(k => {
      const c = CONFIG[k], row = el(isPick(c) ? 'div' : 'label', 'display:block;margin:4px 0');
      const top = el('div', 'display:flex;justify-content:space-between'), num = el('span', 'color:#9cf');
      top.append(el('span', '', k), num);
      if (isPick(c)) {
        const bar = el('div', 'display:flex;gap:6px;margin-top:2px'), buttons = [];
        bar.dataset.pick = k;
        c.options.forEach(o => {
          const b = el('button', FONT + 'flex:1;border:1px solid #666;border-radius:3px;padding:2px', o);
          b.type = 'button'; b.dataset.value = o;
          b.addEventListener('click', () => { CONFIG[k].value = o; show(k); moved(k); b.blur(); });
          buttons.push(b);
        });
        bar.append(...buttons);
        row.append(top, bar);
        panel.appendChild(row);
        rows[k] = { buttons, num };
        show(k);
        return;
      }
      const input = el('input', 'width:100%;margin:2px 0 0');
      Object.assign(input, { type: 'range', min: c.min, max: c.max, step: c.step });
      input.dataset.key = k;
      input.addEventListener('input', () => { CONFIG[k].value = snap(k, input.value); show(k); moved(k); });
      input.addEventListener('pointerup', () => input.blur()); // the arrow keys go back to the game
      row.append(top, input);
      panel.appendChild(row);
      rows[k] = { input, num };
      show(k);
    });
    const button = (id, text, fn) => {
      const b = el('button', FONT + 'flex:1;background:#333;border:1px solid #666;border-radius:3px;padding:3px', text);
      b.id = id; b.addEventListener('click', fn);
      return b;
    };
    const bar = el('div', 'display:flex;gap:6px;margin-top:8px');
    bar.append(button('tune-save', 'Save', save), button('tune-reset', 'Reset', reset));
    note = el('div', 'margin-top:6px;color:#bbb');
    out = el('textarea', FONT + 'display:none;width:100%;box-sizing:border-box;margin-top:6px;background:#111;border:1px solid #555');
    out.id = 'tune-out'; out.readOnly = true; out.rows = 4;
    panel.append(bar, note, out);
    panel.addEventListener('keydown', e => e.stopPropagation()); // keys typed here stay out of the game
    document.body.appendChild(panel);
  }
  // ---- Mover objetos: drag the game's scenery (window.game.layout) and write its config values ----
  // Each item's position and width are <key>I, <key>J and <key>Width in config.js; Save copies them
  // with the rest. The game draws the outlines through window.DEV_OVERLAY, set only while this is on.
  const L = () => window.game && window.game.layout;
  let moving = false, sel = null, selIt = null, drag = null, moverBtn = null;
  const pre = it => it.cfg || it.key; // the config prefix of an item (several structures of a kind share theirs)
  const trio = key => [key + 'I', key + 'J', key + 'Width'];
  const hasArt = key => !!(CONFIG[key + 'ArtX'] && CONFIG[key + 'ArtY']); // a building on the grid: the arrows move its art on its cells
  const setv = (k, v) => { const c = CONFIG[k]; c.value = snap(k, Math.min(c.max, Math.max(c.min, v))); if (rows[k]) show(k); moved(k); };
  const inside = (p, b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
  function pick(p) { const items = L().items(); for (let n = items.length - 1; n >= 0; n--) if (inside(p, items[n].box())) return items[n]; return null; }
  function setMoving(on) {
    if (on && shading) setShading(false);
    moving = on && !!L(); sel = null; selIt = null; drag = null;
    window.DEV_OVERLAY = moving ? overlay : null;
    if (moverBtn) { moverBtn.style.background = moving ? '#357' : '#333'; moverBtn.textContent = moving ? 'Mover objetos: ligado' : 'Mover objetos'; }
  }
  function overlay(g) { // drawn by the game after each frame, in its logical pixels (1280 × 720)
    g.save(); g.font = 'bold 14px ui-monospace,Consolas,monospace'; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    L().items().forEach(it => {
      const b = it.box(), on = sel === it.key;
      g.setLineDash(on ? [] : [6, 4]); g.lineWidth = on ? 3 : 1.5; g.strokeStyle = on ? '#ff3d7f' : 'rgba(255,255,255,0.9)'; g.strokeRect(b.x, b.y, b.w, b.h);
      const k = pre(it), [ki, kj, kw] = trio(k), at = it.at && it.at();
      const where = CONFIG[ki] && CONFIG[kj] ? `  i ${CONFIG[ki].value}  j ${CONFIG[kj].value}` : at ? `  casa ${at.i}, ${at.j}` : '';
      const size = CONFIG[kw] ? `  largura ${CONFIG[kw].value}` : '', art = hasArt(k) ? `  arte ${CONFIG[k + 'ArtX'].value}, ${CONFIG[k + 'ArtY'].value}` : '';
      const t = on ? `${it.name}${where}${size}${art}` : it.name;
      const w = g.measureText(t).width + 12; g.setLineDash([]); g.fillStyle = on ? 'rgba(160,20,70,0.9)' : 'rgba(20,20,20,0.6)'; g.fillRect(b.x, b.y - 22, w, 20); g.fillStyle = '#fff'; g.fillText(t, b.x + 6, b.y - 7);
    });
    g.fillStyle = 'rgba(20,20,20,0.8)'; g.fillRect(8, 690, 640, 24); g.fillStyle = '#fff';
    g.fillText('Mover objetos · arraste · setas ajustam · [ ] tamanho · Esc solta · Save copia', 16, 707);
    g.restore();
  }
  addEventListener('pointerdown', e => {
    if (!moving || (panel && panel.contains(e.target))) return;
    const p = L().toLogical(e.clientX, e.clientY);
    if (p.x < 0 || p.y < 0 || p.x > 1280 || p.y > 720) return;
    e.stopPropagation(); e.preventDefault(); // the game never sees a tap while moving
    const it = pick(p); sel = it ? it.key : null; selIt = it;
    if (it && it.move) { const a = it.at(); drag = { p, i: a.i, j: a.j, it }; } // a structure: moved in this save, by whole cells
    else if (it) { if (L().free) L().free(it.key); const [ki, kj] = trio(it.key); drag = { p, i: CONFIG[ki].value, j: CONFIG[kj].value }; }
  }, true);
  addEventListener('pointermove', e => {
    if (!moving || !drag) return;
    e.stopPropagation();
    const p = L().toLogical(e.clientX, e.clientY), d = L().toIJ(p.x - drag.p.x, p.y - drag.p.y), [ki, kj] = trio(sel);
    if (drag.it) { drag.it.move(drag.i + d.i, drag.j + d.j); return; }
    setv(ki, drag.i + d.i); setv(kj, drag.j + d.j);
  }, true);
  addEventListener('pointerup', e => { if (drag) { drag = null; e.stopPropagation(); } }, true);
  addEventListener('keydown', e => {
    if (!moving || !sel || (panel && panel.contains(e.target))) return;
    const k = selIt ? pre(selIt) : sel, [ki, kj, kw] = trio(k), f = e.shiftKey ? 10 : 1;
    const nudge = (dx, dy) => {
      if (hasArt(k)) { setv(k + 'ArtX', CONFIG[k + 'ArtX'].value + dx * f); setv(k + 'ArtY', CONFIG[k + 'ArtY'].value + dy * f); return; }
      if (!CONFIG[ki] || !CONFIG[kj]) return;
      const d = L().toIJ(dx * 2 * f, dy * 2 * f); setv(ki, CONFIG[ki].value + d.i); setv(kj, CONFIG[kj].value + d.j);
    };
    const size = dw => { if (CONFIG[kw]) setv(kw, CONFIG[kw].value + dw); };
    const act = { ArrowLeft: () => nudge(-1, 0), ArrowRight: () => nudge(1, 0), ArrowUp: () => nudge(0, -1), ArrowDown: () => nudge(0, 1),
      BracketLeft: () => size(-f), BracketRight: () => size(f), Escape: () => { sel = null; selIt = null; } }[e.code];
    if (!act) return;
    e.preventDefault(); e.stopPropagation(); act();
  }, true);
  // ---- Editar sombras: move and resize the game's shadows (window.game.shadows) and write sh<Kind>X/Y/W/H ----
  // Every shadow of a kind (all the flower decorations, say) shares its four values: editing one edits them all.
  const SH = () => window.game && window.game.shadows;
  let shading = false, shSel = null, shDrag = null, shadeBtn = null;
  const four = k => ['X', 'Y', 'W', 'H'].map(a => 'sh' + k + a);
  const shHas = k => four(k).every(n => CONFIG[n]);
  const handles = it => ({ w: { x: it.x + it.rx, y: it.y }, h: { x: it.x, y: it.y + it.ry } });
  function shPick(p) { // a handle of the chosen kind first, then the smallest shadow under the point
    const items = SH().items().filter(it => shHas(it.key));
    if (shSel) for (const it of items) { if (it.key !== shSel) continue; const hd = handles(it); for (const m of ['w', 'h']) if (Math.hypot(p.x - hd[m].x, p.y - hd[m].y) < 12) return { it, mode: m }; }
    let best = null;
    for (const it of items) { const dx = (p.x - it.x) / Math.max(1, it.rx), dy = (p.y - it.y) / Math.max(1, it.ry); if (dx * dx + dy * dy <= 1 && (!best || it.rx * it.ry < best.rx * best.ry)) best = it; }
    return best && { it: best, mode: 'move' };
  }
  function setShading(on) {
    if (on) setMoving(false);
    shading = on && !!SH(); shSel = null; shDrag = null;
    window.DEV_OVERLAY = shading ? shOverlay : (moving ? overlay : null);
    if (shadeBtn) { shadeBtn.style.background = shading ? '#357' : '#333'; shadeBtn.textContent = shading ? 'Editar sombras: ligado' : 'Editar sombras'; }
  }
  function shOverlay(g) { // drawn by the game after each frame, in its logical pixels (1280 × 720)
    g.save(); g.font = 'bold 14px ui-monospace,Consolas,monospace'; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    const items = SH().items().filter(it => shHas(it.key));
    items.forEach(it => {
      const on = it.key === shSel; g.setLineDash(on ? [] : [6, 4]); g.lineWidth = on ? 3 : 1.5; g.strokeStyle = on ? '#ff3d7f' : 'rgba(255,255,255,0.9)';
      g.beginPath(); if (it.diamond) { g.moveTo(it.x, it.y - it.ry); g.lineTo(it.x + it.rx, it.y); g.lineTo(it.x, it.y + it.ry); g.lineTo(it.x - it.rx, it.y); g.closePath(); } else g.ellipse(it.x, it.y, Math.max(1, it.rx), Math.max(1, it.ry), 0, 0, Math.PI * 2); g.stroke();
      if (on) { g.setLineDash([]); g.fillStyle = '#ff3d7f'; const hd = handles(it); for (const m of ['w', 'h']) g.fillRect(hd[m].x - 6, hd[m].y - 6, 12, 12); }
    });
    const it = items.find(q => q.key === shSel);
    if (it) {
      const [kx, ky, kw, kh] = four(it.key), t = `${it.name}  X ${CONFIG[kx].value}  Y ${CONFIG[ky].value}  L ${CONFIG[kw].value}  A ${CONFIG[kh].value}`;
      const w = g.measureText(t).width + 12; g.setLineDash([]); g.fillStyle = 'rgba(160,20,70,0.9)'; g.fillRect(it.x - w / 2, it.y - it.ry - 30, w, 20); g.fillStyle = '#fff'; g.fillText(t, it.x - w / 2 + 6, it.y - it.ry - 15);
    }
    g.setLineDash([]); g.fillStyle = 'rgba(20,20,20,0.8)'; g.fillRect(8, 690, 760, 24); g.fillStyle = '#fff';
    g.fillText('Editar sombras · arraste move · alças: largura e altura · [ ] largura · - = altura · Esc solta · Save copia', 16, 707);
    g.restore();
  }
  addEventListener('pointerdown', e => {
    if (!shading || (panel && panel.contains(e.target))) return;
    const p = SH() && window.game.layout.toLogical(e.clientX, e.clientY);
    if (!p || p.x < 0 || p.y < 0 || p.x > 1280 || p.y > 720) return;
    e.stopPropagation(); e.preventDefault(); // the game never sees a tap while editing
    const hit = shPick(p); shSel = hit ? hit.it.key : null;
    if (hit) { const [kx, ky, kw, kh] = four(shSel); shDrag = { p, mode: hit.mode, it: hit.it, x: CONFIG[kx].value, y: CONFIG[ky].value, w: CONFIG[kw].value, h: CONFIG[kh].value }; }
  }, true);
  addEventListener('pointermove', e => {
    if (!shading || !shDrag) return;
    e.stopPropagation();
    const p = window.game.layout.toLogical(e.clientX, e.clientY), d = shDrag, it = d.it, u = Math.max(1e-3, it.unit), [kx, ky, kw, kh] = four(shSel);
    if (d.mode === 'move') { setv(kx, d.x + (p.x - d.p.x) / u); setv(ky, d.y + (p.y - d.p.y) / u); } // unit: screen pixels per world point
    else if (d.mode === 'w') setv(kw, d.w * Math.abs(p.x - it.x) / Math.max(1, it.rx)); // the handle follows the pointer: the stretch grows with it
    else setv(kh, d.h * Math.abs(p.y - it.y) / Math.max(1, it.ry));
  }, true);
  addEventListener('pointerup', e => { if (shDrag) { shDrag = null; e.stopPropagation(); } }, true);
  addEventListener('keydown', e => {
    if (!shading || !shSel || (panel && panel.contains(e.target))) return;
    const [kx, ky, kw, kh] = four(shSel), f = e.shiftKey ? 10 : 1, s = 0.01 * f, add = (k, v) => setv(k, CONFIG[k].value + v);
    const act = { ArrowLeft: () => add(kx, -f), ArrowRight: () => add(kx, f), ArrowUp: () => add(ky, -f), ArrowDown: () => add(ky, f),
      BracketLeft: () => add(kw, -s), BracketRight: () => add(kw, s), Minus: () => add(kh, -s), Equal: () => add(kh, s), Escape: () => { shSel = null; } }[e.code];
    if (!act) return;
    e.preventDefault(); e.stopPropagation(); act();
  }, true);
  function toggle(on) {
    if (!on) { setMoving(false); setShading(false); }
    if (on && !panel) build();
    if (panel) panel.style.display = on ? 'block' : 'none';
    hint.style.display = on ? 'none' : '';
    open = on;
  }
  // On the window's capture, so it runs before the game's keys and the panel's own. A key with no
  // code (an on-screen or remote keyboard) is read by its character.
  addEventListener('keydown', e => { if ((e.code === 'Backquote' || (!e.code && e.key === '`')) && !e.repeat) { e.preventDefault(); toggle(!open); } }, true);
  if (params.has('tune')) { if (document.readyState === 'complete') toggle(true); else addEventListener('load', () => toggle(true)); } // after the game's script, so Mover objetos finds it
})();
