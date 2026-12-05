---
description: Write a pull request title and description for the current branch
argument-hint: "[optional base branch (default: main) or a hint about the PR]"
allowed-tools: Bash(git status:*), Bash(git diff:*), Bash(git log:*), Bash(git branch:*), Bash(git rev-parse:*), Bash(git merge-base:*)
---

## Context

- Current branch: !`git branch --show-current`
- Commits on this branch not in main: !`git log --oneline main..HEAD`
- Files changed vs main: !`git diff --stat main...HEAD`
- Uncommitted changes: !`git status --short`

User input (may be empty): $ARGUMENTS

If the user input names a base branch, compare against it instead of `main`.

## Task

Write a pull request title and description for this branch.

1. Read the full diff against the base (`git diff main...HEAD`) and the commit messages (`git log main..HEAD`), not just the stats.
2. Use `CLAUDE.md` for project context (structure, rules, product scope) when it helps explain why a change was made.
3. If there are uncommitted changes, say so at the top of your answer: they are not part of the PR until committed. Do not include them in the description.
4. If the branch has no commits ahead of the base, say so and stop.

Do **not** run `git push`, `gh pr create` or any command that changes the repository or GitHub. Only output the text. Create the PR only if the user explicitly asks for it in their request.

## Title rules

- Same format as commit messages (see `.claude/commands/commit-msg.md`): `<type>: <subject>`, English, imperative, lowercase after the colon, no trailing period, at most 72 characters.
- Choose the type that describes the PR as a whole.

## Description template

Write the description in English, in this structure. Omit a section only if it truly does not apply (for example, no UI changes means no Screenshots section).

```markdown
## Summary

<1–3 sentences: what this PR does and why.>

## Changes

- <grouped, meaningful changes; not a file-by-file list>

## How to test

1. <steps a reviewer can follow, including commands and URLs/routes to open>

## Screenshots

<only for UI changes: placeholder for the author to add before/after images>

## Notes

<follow-ups, known limitations, decisions worth discussing, breaking changes, new env variables or dependencies>

## Checklist

- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] Tests added or updated where it makes sense, and passing
- [ ] `CLAUDE.md` updated if rules or structure changed

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

Only list checklist items for scripts that exist in `package.json` (for example, add `npm run test` and `npm run lint:styles` once they exist). Do not tick boxes you have not verified.

## Output

Print the title on its own line, then the description in a single code block so it can be copied as is.
