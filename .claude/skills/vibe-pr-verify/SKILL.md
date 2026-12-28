---
name: vibe-pr-verify
description: Reviews a Vibe PR or branch end to end. Reviews the code, writes a repro snippet, opens it in the live playground to confirm the bug before the fix, opens the same snippet in a local playground on the branch to confirm the fix, reviews breaking changes, and checks that no prop was added unnecessarily. Use when asked to verify, test locally, or code review a Vibe component PR, branch, or diff.
---

# Vibe PR Verify

Input: a PR number or URL, a branch, or the current working tree. Output: a short report (template at the end) with the snippet and before and after evidence.

Set `SKILL_DIR` to this skill's folder (the main checkout's `.claude/skills/vibe-pr-verify`); the worktree may not contain the skill. Never change the code under review; if you find a problem, report it. Only write fixes if the user asks.

## 1. Get the change

```bash
gh pr view <n> --json title,body,baseRefName,headRefName,files
gh pr diff <n>
git worktree add /tmp/vibe-verify/<n> $(gh pr view <n> --json headRefName -q .headRefName)   # keeps your tree clean
```

No PR: use `git diff origin/master...HEAD`. Use the PR's `baseRefName`, not master, for stacked PRs. Read the linked task or PR body to learn the intended behavior. If there is none, state your assumption.

## 2. Code review

Read every changed file in full, not only the hunks. Check:
- Does the diff do what the PR says, and nothing else? Flag unrelated edits.
- Component rules (see CLAUDE.md): `[data-vibe]` on the root, `forwardRef`, CSS Modules with tokens, string unions instead of new enums, no static properties.
- Accessibility: roles, `aria-*`, focus order, keyboard behavior, and that tests assert them.
- Tests: do they fail without the fix? Check by running them against master source.
- Snapshots: plain CSS-module class names only (no hashes like `link_8c260d6ee3`).
- Docs and stories updated when behavior or API changed.
- No code comments added, since rationale belongs in the PR.

## 3. Unnecessary-prop check

Diff the public API surface:

```bash
git -C /tmp/vibe-verify/<n> diff origin/<baseRefName>...HEAD -- '*.types.ts' '*.d.ts' 'index.ts'
```

For each new or changed prop, answer:
1. Is it exported or reachable through the component's `Props` type? If yes, it is public API.
2. Could the behavior be the default, or derived from existing props or context? If yes, the prop is unnecessary.
3. Is it only used internally? Then it should not be on the public type.
4. Do tests, stories, and docs mention it? An undocumented new prop is suspect.
5. Does it duplicate an existing prop, or is it a boolean toggle for a bug fix? Bug fixes should not need an opt-in or opt-out.

Verdict per prop: **keep**, **remove**, or **make internal**, with the reason.

## 4. Breaking-change review

Look for anything that changes what existing consumers see:
- Removed or renamed props, props that went from optional to required, narrowed types.
- Changed defaults, DOM structure, roles, class names, or `data-testid` values.
- Changed event signatures or the timing of callbacks.
- Changed exports (barrel files, `typesVersions`, the `exports` map).
- Behavior changes that are visible to users, such as focus, keyboard, and announced text.

Classify each as **none**, **behavioral (non-breaking bugfix)**, or **breaking**. If breaking, check the Vibe 4 docs per the `vibe-breaking-change` skill: `VIBE4_CHANGELOG.md`, `VIBE4_MIGRATION_GUIDE.md`, and a codemod when deterministic. Both docs must be updated. A bugfix PR that turns out to be breaking should be flagged for a decision, not waved through.

## 5. Repro snippet

The playground does not take imports. A snippet is a single arrow function that returns JSX. Every `@vibe/core` and `@vibe/core/next` component is already in scope, plus `VibeIcons`, `VibeLegacy`, `useState`, `useEffect`, `useCallback`, `useMemo` and `useRef` (see `packages/docs/src/pages/playground/playground-helpers.ts`).

Write one self-contained snippet to `/tmp/vibe-verify/<n>/snippet.jsx`:

```jsx
() => {
  const [log, setLog] = useState([]);
  return (
    <Flex direction="column" gap="small">
      <Text>Expected: focus moves to the input after removing a chip</Text>
      <Dropdown multi options={[{ value: 1, label: "One" }]} onChange={() => setLog(l => [...l, "change"])} />
      <Text>Events: {log.join(", ")}</Text>
    </Flex>
  );
}
```

Rules:
- Use only props that exist on master, so the same snippet runs before and after the fix.
- Make the bug visible on the page: render an "Expected: ..." line and print events or state with `useState`, since the viewer cannot see the console.
- Do not put code comments in the snippet.
- If the fix adds a prop the snippet must use, the before-fix run cannot use it. Write a before snippet without it and an after snippet with it, and say so in the report.

## 6. Before the fix: live playground

The live site (https://vibe.monday.com/playground) runs the latest published `@vibe/core`, so it shows the bug unless the fix is already released.

The playground has no working `?snippet=` share link (the addon's `share` option is off in Vibe). It loads code from the browser's localStorage key `storybook-playground-v1`, so the skill injects the snippet there.

Automated (headless Chrome, prints the rendered page text and saves a screenshot):

```bash
node $SKILL_DIR/scripts/playground.js shot /tmp/vibe-verify/<n>/snippet.jsx prod /tmp/vibe-verify/<n>/before.png
```

Manual (for a person, or when headless Chrome is unavailable): open the playground, paste the output of `node $SKILL_DIR/scripts/playground.js console /tmp/vibe-verify/<n>/snippet.jsx` into the DevTools console. It stores the snippet and reloads. Pasting the snippet into the JSX tab works too.

Record what you see. If the bug does not reproduce, the snippet or the diagnosis is wrong; fix the snippet before going on. Show the user the snippet and the before screenshot.

Caveat: if the fix was already released, prod no longer shows the bug. Run step 7 on a worktree of the PR's base branch instead, and call that run "before".

## 7. After the fix: local playground on the branch

```bash
cd /tmp/vibe-verify/<n>        # worktree from step 1
yarn install                   # slow on first run (about 1-2 min); postinstall builds shared, icons, hooks
yarn workspace @vibe/docs storybook --ci      # serves http://localhost:7008
```

If the branch is already checked out in your main tree, skip the worktree and run Storybook there. Run Storybook in the background and wait for port 7008. The docs Storybook aliases `@vibe/*` to workspace sources (`packages/docs/.storybook/main.ts`), so the branch code is what runs. If a package does not resolve, run `sh scripts/build-dependencies.sh @vibe/core` once.

Run the same snippet against it:

```bash
node $SKILL_DIR/scripts/playground.js shot /tmp/vibe-verify/<n>/snippet.jsx local /tmp/vibe-verify/<n>/after.png
```

If the run fails with "browser has been closed" right after Storybook starts, Vite is re-optimizing dependencies and reloading the page. Wait about 20 seconds and run it again.

For manual use, open `http://localhost:7008/?path=/story/playground--playground`, then paste the `console` output as in step 6. localStorage is per origin, so prod and local do not interfere.

Compare the before and after output side by side. Also open the changed component's own stories on `http://localhost:7008` and try them with the keyboard (tab order, arrow keys, `Esc`).

Stop Storybook and remove the worktree when done: `git worktree remove --force /tmp/vibe-verify/<n>`.

## 8. Automated checks

```bash
yarn workspace <package> test
yarn workspace <package> lint
yarn workspace @vibe/core build    # when core or a type changed
```

Report failures with the output. Say when a failure also happens on master.

## Report template

```markdown
## Verification: <PR title / #n>
**Verdict:** approve / approve with nits / changes requested

**Snippet:** <path or inline>
**Before (live playground):** <what happened; screenshot path>
**After (local, branch):** <what happened; screenshot path>

**Code review:** <findings, file:line>
**Props added:** <prop> — keep / remove / make internal — <reason>   (or "none")
**Breaking changes:** none / behavioral / breaking — <details, docs and codemod status>
**Checks:** tests ✅/❌, lint ✅/❌, build ✅/❌
```

Do not post the report as a PR comment unless the user asks.
