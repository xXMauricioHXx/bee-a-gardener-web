// PROTOTYPE - NOT FOR PRODUCTION
// Languages. The game is written in Portuguese (pt-BR): every text it shows goes through tr(pt, ...values), which
// gives that text in the chosen language, or the Portuguese one when a language has no line for it. {0}, {1}... in
// a line take the values, in order. Each language is a file in assets/lang/ (LANG_PACKS.xx = { pt: xx }).
// The language: the one chosen in Ajustes > Idioma (kept on this device), else the device's, else English.
window.LANG_PACKS = window.LANG_PACKS || {};
window.LANGS = [ // id, the name each language calls itself
  ['pt', 'Português'], ['en', 'English'], ['es', 'Español'], ['fr', 'Français'], ['it', 'Italiano'], ['de', 'Deutsch'],
];
window.LANG_KEY = 'bee-a-gardener-lang';
window.LANG = (function () {
  const ok = id => LANGS.some(l => l[0] === id);
  try { const v = localStorage.getItem(LANG_KEY); if (ok(v)) return v; } catch (e) { /* private mode */ }
  const q = new URLSearchParams(location.search).get('lang'); if (ok(q)) return q;
  for (const l of navigator.languages || [navigator.language || '']) { const id = String(l).slice(0, 2).toLowerCase(); if (ok(id)) return id; }
  return 'en';
})();
document.documentElement.lang = LANG === 'pt' ? 'pt-BR' : LANG;
/** The text pt in the game's language, with {0}, {1}... filled by the values. */
window.tr = function (pt, ...v) {
  const pack = LANG_PACKS[LANG], s = (pack && pack[pt]) || pt;
  return v.length ? s.replace(/\{(\d+)\}/g, (m, i) => v[i]) : s;
};
/** Picks a language for this device; the page reloads in it. */
window.setLang = function (id) {
  try { localStorage.setItem(LANG_KEY, id); } catch (e) { /* private mode: only this visit */ }
  location.reload();
};
