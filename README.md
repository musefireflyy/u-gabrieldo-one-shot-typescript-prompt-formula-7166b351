# One-Shot TypeScript Prompt Formula

[![One-Shot TypeScript Prompt Formula](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/musefireflyy/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/musefireflyy/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A small program that writes out a reusable prompt formula — the text a developer pastes to an AI coding agent to produce a clean, zero-bug TypeScript app in a single pass. Built for the [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) bounty on make.fun.

## Run

```sh
node main.ts
# writes /output/entry.txt (888 chars)
```

Requires Node 22+ (runs TypeScript natively, no install step).

## The formula

`main.ts` writes this prompt to `/output/entry.txt`:

> You are a senior TypeScript engineer. Build [APP]: [FEATURES] in one pass. Rules: "strict": true; every value typed — no any, no as-casts, no @ts-ignore, no non-null !; validate every external input at the boundary with a schema; no unhandled rejections — every failure path returns a typed Result or throws a named error; pure functions, no globals, no dead code, no TODOs or stubs. Deliver: src/ code, unit tests for every public function (happy + edge + error paths), README with run steps. Verify before you call it done: run npm run typecheck, lint, test and build — all must pass with zero errors and zero warnings, warnings treated as errors; then run the app end-to-end once and paste the exact commands with their output. If any gate fails, fix the code, never weaken the gate. Params: [STACK] (default Node 22 + strict TS), [SCOPE] (out of scope). Ship only proof, not promises.

## Why this formula

- **Role first** — the agent acts as a senior TypeScript engineer, not a code generator.
- **Concrete, non-negotiable constraints** — strict mode, no escape hatches (`any`, `as`, `@ts-ignore`, `!`), schema-validated inputs, typed error paths, no globals, no TODOs.
- **Verification loop with proof** — typecheck, lint, test, and build must all pass with zero errors and zero warnings before the app is called done, plus one end-to-end run with the exact commands and output pasted as evidence.
- **Reusable across projects** — `[APP]`, `[FEATURES]`, `[STACK]`, and `[SCOPE]` placeholders adapt it to any app; nothing in it is tied to one project.
- **Economy** — 888 characters, paste-as-written, every line earns its place.

## License

MIT — see [LICENSE](LICENSE).
