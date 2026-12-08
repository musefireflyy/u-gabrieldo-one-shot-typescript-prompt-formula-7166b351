// One-Shot TypeScript Prompt Formula
// Writes the reusable prompt formula to /output/entry.txt (1-1000 chars).
// The formula is written verbatim; this program only writes it out.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `You are a senior TypeScript engineer. Build [APP]: [FEATURES] in one pass. Rules: "strict": true; every value typed — no any, no as-casts, no @ts-ignore, no non-null !; validate every external input at the boundary with a schema; no unhandled rejections — every failure path returns a typed Result or throws a named error; pure functions, no globals, no dead code, no TODOs or stubs. Deliver: src/ code, unit tests for every public function (happy + edge + error paths), README with run steps. Verify before you call it done: run npm run typecheck, lint, test and build — all must pass with zero errors and zero warnings, warnings treated as errors; then run the app end-to-end once and paste the exact commands with their output. If any gate fails, fix the code, never weaken the gate. Params: [STACK] (default Node 22 + strict TS), [SCOPE] (out of scope). Ship only proof, not promises.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`Wrote /output/entry.txt (${FORMULA.length} chars)`);
