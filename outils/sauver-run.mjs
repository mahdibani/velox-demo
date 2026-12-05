// Copies the latest Claude Code transcript recorded in velox/ to runs/<name>.jsonl and prints its figures.
// Usage: node outils/sauver-run.mjs avant|apres
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const outils = dirname(fileURLToPath(import.meta.url));
const kit = resolve(outils, '..');
const velox = join(kit, 'velox');
const name = process.argv[2];
if (!name || !/^[\w-]+$/.test(name)) {
  console.error('Usage : node outils/sauver-run.mjs avant|apres');
  process.exit(1);
}

const norm = (p) => resolve(p).replace(/[\\/]+$/, '').toLowerCase();
const target = norm(velox);
const projects = join(process.env.USERPROFILE || homedir(), '.claude', 'projects');
if (!existsSync(projects)) {
  console.error(`Dossier introuvable : ${projects}`);
  process.exit(1);
}

// every top-level session transcript, newest first
const candidates = [];
for (const d of readdirSync(projects, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  const dir = join(projects, d.name);
  for (const f of readdirSync(dir)) {
    if (!f.endsWith('.jsonl')) continue;
    const p = join(dir, f);
    candidates.push({ p, mtime: statSync(p).mtimeMs });
  }
}
candidates.sort((a, b) => b.mtime - a.mtime);

const sessionCwd = (text) => {
  for (const line of text.split('\n')) {
    if (!line.includes('"cwd"')) continue;
    try {
      const o = JSON.parse(line);
      if (o.cwd) return o.cwd;
    } catch {}
  }
  return null;
};

let found = null, text = '';
for (const c of candidates) {
  const t = readFileSync(c.p, 'utf8');
  const cwd = sessionCwd(t);
  if (cwd && norm(cwd) === target) {
    found = c;
    text = t;
    break;
  }
}
if (!found) {
  console.error(`Aucune session trouvée avec cwd = ${velox}`);
  process.exit(1);
}

mkdirSync(join(kit, 'runs'), { recursive: true });
const dest = join(kit, 'runs', `${name}.jsonl`);
copyFileSync(found.p, dest);

// model calls: assistant messages with usage, one per message.id, main thread only
const calls = new Map();
for (const line of text.split('\n')) {
  if (!line.trim()) continue;
  let o;
  try { o = JSON.parse(line); } catch { continue; }
  if (o.type !== 'assistant' || o.isSidechain || !o.message?.usage) continue;
  if (o.message.model === '<synthetic>') continue;
  calls.set(o.message.id ?? o.uuid, o.message.usage); // last line of a message wins
}
const ctx = (u) => (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0);
const list = [...calls.values()];
const relus = list.reduce((s, u) => s + ctx(u), 0);
const fmt = (n) => n.toLocaleString('fr-FR');

console.log(`Session    : ${found.p}`);
console.log(`Copiée vers: ${dest}`);
console.log(`Appels au modèle        : ${list.length}`);
console.log(`Tokens relus (total)    : ${fmt(relus)}`);
console.log(`Contexte final          : ${fmt(list.length ? ctx(list[list.length - 1]) : 0)}`);
