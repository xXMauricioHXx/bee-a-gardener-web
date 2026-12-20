// PROTOTYPE - NOT FOR PRODUCTION
// Copies the game (prototypes/bee-a-gardener) into mobile/www, the folder the Android app ships.
// Leaves out what the player never needs: evidence, tools, notes and the asset list.
// The Firebase config: firebase-config.js from the game folder (built from .env by
// prototypes/bee-a-gardener/tools/firebase-config.mjs). www/ is not committed.
// With --release (npm run release) the copy asks AdMob for real ads.
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const game = join(here, '..', 'prototypes', 'bee-a-gardener');
const www = join(here, 'www');
const SKIP = ['evidence', 'tools', 'dist', 'brief.md', 'feel-log.md', join('assets', 'provenance.yaml')];

if (!existsSync(join(game, 'firebase-config.js'))) {
  console.error('firebase-config.js is missing: run  node prototypes/bee-a-gardener/tools/firebase-config.mjs  first');
  process.exit(1);
}
rmSync(www, { recursive: true, force: true });
cpSync(game, www, {
  recursive: true,
  filter: src => {
    const r = relative(game, src);
    return !r.split(sep).some(p => p.startsWith('.')) && !SKIP.some(s => r === s || r.startsWith(s + sep));
  },
});
// --release: the copy that goes to the Play Store asks AdMob for real ads (the game folder keeps testing: true)
if (process.argv.includes('--release')) {
  const f = join(www, 'index.html'), html = readFileSync(f, 'utf8');
  const out = html.replace(/(const ADS = \{[^}]*testing: )true/, '$1false');
  if (out === html) { console.error('release: const ADS ... testing: true not found in index.html'); process.exit(1); }
  writeFileSync(f, out); console.log('release: real ads (testing: false)');
}
console.log('www ready');
