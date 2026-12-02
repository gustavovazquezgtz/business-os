@AGENTS.md

# Fixing PR review comments

For every review comment you decide is valid and fix:
1. Add or update an automated test that fails without the fix (`src/**/__tests__/*.test.ts(x)`, Vitest).
2. Run `npm run verify` (typecheck, lint, tests, build) and only report "tested" if it passes.
3. In your summary, list per comment which test covers it. If a fix can't be covered by an automated test, say so explicitly instead of claiming it was tested.
