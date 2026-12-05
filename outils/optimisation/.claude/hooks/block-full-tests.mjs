// PreToolUse hook: blocks running the full test suite.
// Reads the tool call JSON on stdin; exit 2 + stderr message = call refused, message shown to Claude.
let raw = '';
for await (const chunk of process.stdin) raw += chunk;

let cmd = '';
try {
  cmd = JSON.parse(raw)?.tool_input?.command ?? '';
} catch {
  process.exit(0); // not our business: never block on unreadable input
}

// A command may chain several steps: check each one.
const segments = cmd.split(/&&|\|\||;|\||\r?\n/);

// a real test file (no glob): tests/devis.test.mjs, ./x.test.js ...
const hasTestFile = (s) =>
  s.split(/\s+/).some((t) => /\.(m|c)?[jt]s["']?$/.test(t) && !t.includes('*') && !/scripts[\\/]test-module/.test(t));

const isFullSuite = (s) => {
  if (/\b(npm|pnpm|yarn|bun)(\.cmd)?\s+(run\s+|run-script\s+)?(test|t)\b/i.test(s) && !hasTestFile(s)) return true;
  if (/\bnode(\.exe)?\b.*\s--test\b/i.test(s) && !hasTestFile(s)) return true;
  return false;
};

if (segments.some(isFullSuite)) {
  process.stderr.write(
    'Suite complète bloquée : la CI la lance déjà. Utilise node scripts/test-module.mjs <module> (ex. node scripts/test-module.mjs devis).\n'
  );
  process.exit(2);
}
process.exit(0);
