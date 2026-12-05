// Runs one module's tests and prints only the failures (first 10) and a one-line summary.
// Usage: node scripts/test-module.mjs <module>
import { run } from 'node:test';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { inspect } from 'node:util';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const mod = process.argv[2];
// `node --test` picks this file up (default pattern test-*.mjs): do nothing there.
if (!mod && process.env.NODE_TEST_CONTEXT) process.exit(0);
const file = mod && join(root, 'tests', `${mod}.test.mjs`);
if (!file || !existsSync(file)) {
  const dispo = readdirSync(join(root, 'tests')).map((f) => f.replace('.test.mjs', '')).join(', ');
  console.error(`Usage : node scripts/test-module.mjs <module>  (modules : ${dispo})`);
  process.exit(1);
}

const MAX = 10;
const show = (v) => inspect(v, { depth: 3, breakLength: Infinity });
let pass = 0, fail = 0;
const lines = [];

// Test stdout (console.log) arrives as test:stdout events and is ignored on purpose.
for await (const ev of run({ files: [file] })) {
  if (ev.data?.details?.type === 'suite') continue;
  if (ev.type === 'test:pass') pass++;
  else if (ev.type === 'test:fail') {
    fail++;
    if (lines.length < MAX) {
      const err = ev.data.details?.error?.cause ?? ev.data.details?.error;
      if (err && 'expected' in err) lines.push(`✗ ${ev.data.name} | attendu ${show(err.expected)} | obtenu ${show(err.actual)}`);
      else lines.push(`✗ ${ev.data.name} | ${String(err?.message ?? err).split('\n')[0]}`);
    }
  }
}

if (lines.length) console.log(lines.join('\n'));
if (fail > MAX) console.log(`… ${fail - MAX} autres échecs non affichés`);
console.log(`${mod} : ${pass} réussis, ${fail} échoués sur ${pass + fail}`);
process.exitCode = fail ? 1 : 0;
