// Switches velox/ between the "avant" (no config) and "apres" (rules + hook) setups.
// Usage: node outils/mode.mjs avant|apres
// Both modes put back the buggy src/devis/devis.mjs.
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, rmdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outils = dirname(fileURLToPath(import.meta.url));
const velox = join(outils, '..', 'velox');
const optim = join(outils, 'optimisation');

// config files, relative to velox/ and to outils/optimisation/
const FILES = [
  'CLAUDE.md',
  'scripts/test-module.mjs',
  '.claude/settings.json',
  '.claude/hooks/block-full-tests.mjs',
];

const mode = process.argv[2];
if (mode !== 'avant' && mode !== 'apres') {
  console.error('Usage : node outils/mode.mjs avant|apres');
  process.exit(1);
}

const removeIfEmpty = (dir) => {
  if (existsSync(dir) && readdirSync(dir).length === 0) rmdirSync(dir);
};

if (mode === 'avant') {
  for (const f of FILES) rmSync(join(velox, f), { force: true });
  removeIfEmpty(join(velox, '.claude', 'hooks'));
  removeIfEmpty(join(velox, '.claude'));
  removeIfEmpty(join(velox, 'scripts'));
} else {
  for (const f of FILES) {
    mkdirSync(dirname(join(velox, f)), { recursive: true });
    copyFileSync(join(optim, f), join(velox, f));
  }
}

copyFileSync(join(outils, 'original', 'devis.mjs'), join(velox, 'src', 'devis', 'devis.mjs'));

console.log(`Mode « ${mode} » prêt.`);
for (const f of FILES) console.log(`  ${existsSync(join(velox, f)) ? '✓' : '·'} velox/${f}`);
console.log('  ✓ velox/src/devis/devis.mjs restauré (version boguée)');
if (existsSync(join(velox, '.claude', 'settings.local.json')))
  console.log('  ! velox/.claude/settings.local.json existe (permissions accordées pendant une session) : il est conservé.');
