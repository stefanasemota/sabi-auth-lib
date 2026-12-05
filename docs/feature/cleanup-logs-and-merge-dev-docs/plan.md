# Implementation Plan: Cleanup Vitest Logs & Merge Dev Docs

**Branch:** `chore/aos-project-audit` (or new `chore/cleanup-logs-and-merge-dev-docs` if preferred)
**Scope:** Remove tracked scratch test output logs and consolidate duplicate developer guides into a single canonical `dev.md`.

## Affected Files
- **Delete:**
  - `vitest_out.txt`
  - `vitest_out2.txt`
  - `vitest_out3.txt`
  - `readMe-dev.md`
- **Modify:**
  - `dev.md` — Merge unique sections from `readMe-dev.md` (release workflow details, testing/mocking notes, POJO serialization & standalone logger tips).

## Key Trade-offs & Edge Cases
- `vitest_out*.txt` is already excluded in `.gitignore` (line 15), so removing them from Git tracking via `git rm` prevents them from ever being re-tracked while keeping the repo clean.
- No files in the codebase import or link to `vitest_out*.txt` or `readMe-dev.md`.
- Keeping `dev.md` as the single canonical guide aligns with the Vibe-Coder architectural standard (`dev.md` vs ad-hoc `readMe-dev.md`).
- Current branch `chore/aos-project-audit` already has uncommitted changes (`AGENTS.md`, `ai-rules.json`, `src/SabiAuthProvider.tsx`, `dist/SabiAuthProvider.js`); we will keep those untouched unless instructed otherwise.

## Verification Commands
- `npm run lint` (`tsc --noEmit`)
- `npm test` (`npx jest --coverage`)
- `npm run test:bdd` (`vitest run tests/bdd`)
- `git status` & `git ls-files vitest_out*.txt` (confirm files are untracked/deleted)
