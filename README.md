# Fewer tokens, same fix: a Claude Code before/after demo

> **Rules + guardrails cut the tokens Claude Code re-reads for the same task.**
> This kit lets you prove it: record one session without them, one with them, and compare both in a dashboard.

Everything runs on Windows PowerShell with Node.js (20+). No dependencies, no bash, no jq.

---

## Results

Same task in both sessions: *"Le calcul de remise du module devis est faux, corrige-le."* (the discount calculation in the `devis` module is wrong, fix it). Recorded on 5 Dec 2026 with Claude Opus 5.5.

| | Before | After | Change |
|---|---:|---:|---:|
| Tokens re-read | 289.7 k | 176.8 k | **−39 %** |
| Model calls | 6 | 4 | −33 % |
| Last context size | 54.0 k | 45.0 k | −17 % |
| Cost per task | $0.115 | $0.069 | −40 % |
| Cost × 23,600 tasks / month | $2,704 | $1,619 | −40 % |
| Output tokens (share of all tokens) | 0.50 % | 0.37 % | |

**What changed in the agent's behaviour**

| Before | After |
|---|---|
| 3 greps on the whole repo (`remise`, then `calculerRemise` twice) | 1 grep for `function calculerRemise`, inside `src/devis/` only |
| `ls`, `cat package.json`, `git log` to explore | nothing |
| `sed` on 90 lines of code + 65 lines of tests | `Read` of 40 lines (offset 550) |
| Raw `node --test` output, filtered by hand | `node scripts/test-module.mjs devis`: failures only, one summary line |

**What the numbers say**

- **Output is noise.** Less than 1 % of the tokens are the model writing. The other 99 % is the context being re-read on every call.
- **Every call pays the fixed prefix again.** In both runs, the first call already carried about 43 k tokens (system prompt, tool definitions, MCP connectors, skills, memory) before Claude read a single file. Before: 6 × 43 k ≈ 258 k, so 89 % of everything re-read. Fewer calls is the biggest saving.
- **The hook never fired.** Neither session tried to run the full suite, so the gain here comes from the rules and the quiet test script. The hook is insurance for the runs where the agent does try `npm test`, which can happen on another attempt of the same task.
- **Next lever: the prefix.** 43 k of fixed overhead to fix one line is the biggest remaining cost. See [the playbook](#playbook) (`/context`, `/mcp`).

---

## How the kit works

```
velox-demo/
├── velox/                     the fake company repo (the agent works here)
│   ├── src/<module>/          7 modules × ~1,050 lines; "remise" appears in 2,115 lines
│   └── tests/                 1,204 tests, half of them print a log line
├── outils/
│   ├── optimisation/          the "after" config, copied into velox/ by mode.mjs
│   │   ├── CLAUDE.md                          7 short rules
│   │   ├── scripts/test-module.mjs            runs one module, prints failures only
│   │   └── .claude/
│   │       ├── settings.json                  PreToolUse hook on Bash|PowerShell
│   │       └── hooks/block-full-tests.mjs     refuses full test suite runs (exit 2)
│   ├── original/devis.mjs     clean copy of the buggy file
│   ├── mode.mjs               avant | apres: switch config, put the bug back
│   └── sauver-run.mjs         save the latest velox/ session to runs/<name>.jsonl
├── runs/                      recorded transcripts (git-ignored)
└── dashboard.html             before/after comparison, works offline
```

**The planted bug.** `calculerRemise(ligne, client)` adds a volume rate and a loyalty rate, capped at `PLAFOND_REMISE = 0.25`. One line uses `Math.max` instead of `Math.min`, so the 25 % ceiling acts as a floor. 40 devis tests fail; everything else passes.

**The "after" config has three layers:**

1. **Rules** (`CLAUDE.md`): answer briefly; search inside the module by function name; read only the needed function with a line range; test with `node scripts/test-module.mjs <module>`; never run the full suite, because CI does.
2. **A quiet tool** (`test-module.mjs`): the module's tests, first 10 failures as *name / expected / actual*, then one line: `devis : 132 réussis, 40 échoués sur 172`.
3. **A guardrail** (the hook): `npm test`, `npm run test` and `node --test` without a test file are refused with *"Suite complète bloquée… use node scripts/test-module.mjs \<module\>"*. A sentence in CLAUDE.md can be ignored late in a long session; a hook cannot.

---

## Record your own run

From the `velox-demo` folder:

```powershell
# 1. Before
node outils/mode.mjs avant
cd velox
claude
#   paste: Le calcul de remise du module devis est faux, corrige-le.
#   when it is fixed: /exit
cd ..
node outils/sauver-run.mjs avant

# 2. After
node outils/mode.mjs apres
cd velox
claude
#   paste the same prompt, then /exit
cd ..
node outils/sauver-run.mjs apres

# 3. Compare
start dashboard.html
```

In the dashboard, click the **Avant** box and choose `runs\avant.jsonl`, then click **Après** and choose `runs\apres.jsonl`. You can also drag the files from File Explorer onto the boxes. Until you load a file, the page shows the case study's example (6 calls, 22.3 k → 120.3 k), labelled as such.

**For a fair comparison**

- Start a fresh `claude` session each time: no `--continue`, no `/resume`.
- Use the same model and effort in both runs (`/model`).
- Type nothing but the prompt and the permission answers.
- One run per side is an anecdote. Record 3 per side if the numbers go in front of a client.

**Quick checks**

```powershell
cd velox; npm test                    # 1,204 tests, 40 failures (devis)
node scripts/test-module.mjs devis    # "after" mode only: failures + one summary line
```

---

## Reading the dashboard

| Figure | Definition |
|---|---|
| **Context per call** | `input + cache_creation + cache_read` tokens of one model call: everything the model reads before it answers. |
| **Tokens re-read** | Sum of context over all calls. This is the bill, because each call re-sends the whole conversation. |
| **Model calls** | Assistant messages with usage, de-duplicated by `message.id`, subagents (`isSidechain`) excluded. |
| **Cost** | Case-study API prices: input $2/M, cache write $2.50/M, cache read $0.10/M, output $10/M. |
| **Where re-read tokens go** | Each tool result counts once for every later call that re-reads it. A 30 k test log read at call 3 of 6 costs 4 × 30 k. *Prefix* = the first call's context, re-read by every call. |
| **Full suites run / blocked** | Shell calls that ran `npm test` / `node --test` without a file, and the ones the hook refused. |

