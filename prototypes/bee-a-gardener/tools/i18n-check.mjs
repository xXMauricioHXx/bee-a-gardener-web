// PROTOTYPE - NOT FOR PRODUCTION
// checks assets/lang/*.js against the texts index.html passes to tr()
import { parseAst } from 'rolldown/parseAst';
import fs from 'fs'; import vm from 'vm';
import { fileURLToPath } from 'url'; const DIR = fileURLToPath(new URL('../', import.meta.url));
const html = fs.readFileSync(DIR + 'index.html', 'utf8');
const src = html.slice(html.indexOf('<script>\n') + 9, html.lastIndexOf('</script>'));
const keys = new Set();
(function w(n) { if (!n || typeof n.type !== 'string') return;
  if (n.type === 'CallExpression' && n.callee.name === 'tr' && n.arguments[0]?.type === 'Literal') keys.add(n.arguments[0].value);
  for (const k in n) { if (k === 'start' || k === 'end') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(w); else if (v && typeof v === 'object') w(v); } })(parseAst(src));
const DEV = /preview=login|dev-server|fundo do login|ads=fake|Anúncio de teste|figuras|^Sombra: $/;
const ph = s => (s.match(/\{\d+\}/g) || []).sort().join('');
for (const l of process.argv.slice(2)) {
  const ctx = { LANG_PACKS: {} }; vm.runInNewContext(fs.readFileSync(`${DIR}assets/lang/${l}.js`, 'utf8'), ctx);
  const p = ctx.LANG_PACKS[l], missing = [...keys].filter(k => !(k in p) && !DEV.test(k)), extra = Object.keys(p).filter(k => !keys.has(k));
  const bad = Object.keys(p).filter(k => keys.has(k) && ph(p[k]) !== ph(k)).map(k => `${JSON.stringify(k)} -> ${JSON.stringify(p[k])}`);
  console.log(`== ${l}: ${Object.keys(p).length} lines, missing ${missing.length}, extra ${extra.length}, placeholder diffs ${bad.length}`);
  missing.forEach(k => console.log('  missing', JSON.stringify(k))); extra.forEach(k => console.log('  extra', JSON.stringify(k))); bad.forEach(b => console.log('  ph', b));
}
