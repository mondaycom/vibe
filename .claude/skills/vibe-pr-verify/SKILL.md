---
name: vibe-pr-verify
description: Reviews a Vibe PR or branch end to end. Reviews the code, checks that no prop was added unnecessarily (turning any opt-in on by default and running every package's tests), reviews breaking changes, writes a repro snippet, confirms the bug in the live playground and the fix in a local playground on the branch, pixel-diffs the two, checks the result with a screen reader, and prepares before and after screenshots with accessibility trees for the PR. Use when asked to verify, test locally, or code review a Vibe component PR, branch, or diff.
---

# Vibe PR Verify

Input: a PR number or URL, a branch, or the current working tree. Output: a short report (template at the end) with the snippet and before and after evidence.

Set `SKILL_DIR` to this skill's folder (the main checkout's `.claude/skills/vibe-pr-verify`); the worktree may not contain the skill. Set `VERIFY_DIR` to a folder outside `/tmp`; macOS deletes old files in `/tmp`, and a PR can take days. Never change the code under review; if you find a problem, report it. Only write fixes if the user asks (see "If asked to fix"). After changing the scripts, run their tests from a Vibe checkout: `node --test $SKILL_DIR/scripts/*.test.js` (the axtree test needs `yarn install` and Chrome, and skips without them).

## 1. Get the change

```bash
gh pr view <n> --json title,body,baseRefName,headRefName,files,mergeable
gh pr diff <n>
git worktree add $VERIFY_DIR/<n> $(gh pr view <n> --json headRefName -q .headRefName)   # keeps your tree clean
```

No PR: use `git diff origin/master...HEAD`. Use the PR's `baseRefName`, not master, for stacked PRs. Read the linked task or PR body to learn the intended behavior. If there is none, state your assumption. If `mergeable` is `CONFLICTING`, say so: the PR workflows do not run until the conflict is resolved.

## 2. Code review

Read every changed file in full, not only the hunks. Check:
- Does the diff do what the PR says, and nothing else? Flag unrelated edits.
- Component rules (see CLAUDE.md): `[data-vibe]` on the root, `forwardRef`, CSS Modules with tokens, string unions instead of new enums, no static properties.
- Accessibility: roles, `aria-*`, focus order, keyboard behavior, and that tests assert them. An accessibility fix should not change how the component looks or behaves; prefer hidden text or attributes over new visible UI.
- Reuse: no styles or helpers that duplicate an existing package (for example `HiddenText` from `@vibe/a11y`).
- Tests: do they fail without the fix? Check by running them against master source.
- Snapshots: plain CSS-module class names only (no hashes like `link_8c260d6ee3`).
- Docs and stories updated when behavior or API changed.
- No code comments added, since rationale belongs in the PR.

## 3. Unnecessary-prop check

Diff the public API surface:

```bash
git -C $VERIFY_DIR/<n> diff origin/<baseRefName>...HEAD -- '*.types.ts' '*.d.ts' 'index.ts'
```

For each new or changed prop, answer:
1. Is it exported or reachable through the component's `Props` type? If yes, it is public API.
2. Could the behavior be the default, or derived from existing props or context? If yes, the prop is unnecessary.
3. Is it only used internally? Then it should not be on the public type.
4. Do tests, stories, and docs mention it? An undocumented new prop is suspect.
5. Does it duplicate an existing prop, or is it a boolean toggle for a bug fix? Bug fixes should not need an opt-in or opt-out.

A bug fix behind an opt-in prop reaches no consumer, including the Vibe components that render it internally. Test whether it can be the default instead of guessing:

```bash
# in $VERIFY_DIR/<n>: change the prop's default to the fixed value, then
$SKILL_DIR/scripts/test-all.sh $VERIFY_DIR/<n> $VERIFY_DIR/<n>-default-on     # every package, one at a time, 10 min limit each
git -C $VERIFY_DIR/<n> checkout -- <file>                                       # revert the flip
```

The script sets `CI=true`: `icons`, `codemod` and `mcp` run watch-mode `vitest`, so a plain `lerna run test` never exits. Narrow the run with `ONLY_PACKAGES="tooltip avatar"` or `SKIP_PACKAGES`. Read `summary.txt`:
- Only snapshot mismatches plus the PR's own test of the old default fail: the fix is non-breaking. **Remove** the prop and make the fix the default. When the prop changes markup, also run step 8 with the flip in place.
- Other failures (queries that now find two elements, `waitFor` resolving early, changed roles): read each one. Look for a design that is non-breaking by default, and prototype it the same way. Keep an opt-in only if every working design breaks consumers, and flag that for a decision.

Verdict per prop: **keep**, **remove**, or **make internal**, with the reason and the default-on result.

## 4. Breaking-change review

Look for anything that changes what existing consumers see:
- Removed or renamed props, props that went from optional to required, narrowed types.
- Changed defaults, DOM structure, roles, class names, or `data-testid` values.
- Changed event signatures or the timing of callbacks.
- Changed exports (barrel files, `typesVersions`, the `exports` map).
- Behavior changes that are visible to users, such as focus, keyboard, and announced text.

Classify each as **none**, **behavioral (non-breaking bugfix)**, or **breaking**. If breaking, check the Vibe 4 docs per the `vibe-breaking-change` skill: `VIBE4_CHANGELOG.md`, `VIBE4_MIGRATION_GUIDE.md`, and a codemod when deterministic. Both docs must be updated. A bugfix PR that turns out to be breaking should be flagged for a decision, not waved through. For a behavioral change, list what consumer tests or CSS could notice (snapshots, `getByText` finding hidden text, `ol > svg` selectors), so the PR body can say so.

## 5. Repro snippet

The playground does not take imports. A snippet is a single arrow function that returns JSX. Every `@vibe/core` and `@vibe/core/next` component is already in scope, plus `VibeIcons`, `VibeLegacy`, `useState`, `useEffect`, `useCallback`, `useMemo` and `useRef` (see `packages/docs/src/pages/playground/playground-helpers.ts`).

Write one self-contained snippet to `$VERIFY_DIR/<n>-evidence/snippet.jsx`:

```jsx
() => {
  const [log, setLog] = useState([]);
  return (
    <Flex direction="column" gap="small">
      <Text>Expected: focus moves to the input after removing a chip</Text>
      <Button id="probe-start" kind="tertiary" size="small">Start</Button>
      <Dropdown id="probe-dropdown" multi options={[{ value: 1, label: "One" }]} onChange={() => setLog(l => [...l, "change"])} />
      <Text>Events: {log.join(", ")}</Text>
    </Flex>
  );
}
```

Rules:
- Use only props that exist on master, so the same snippet runs before and after the fix.
- Make the bug visible on the page: render an "Expected: ..." line and print events or state with `useState`, since the viewer cannot see the console.
- Give each element under test an `id` (`probe-*`) and put a focusable `probe-start` before them, so the focus, tree and screen reader steps can target them.
- Cover the variants the fix touches (for example disabled, clickable, with a tooltip, a narrow container).
- Do not put code comments in the snippet.
- If the fix adds a prop the snippet must use, the before-fix run cannot use it. Write a before snippet without it and an after snippet with it, and say so in the report.

## 6. Before the fix: live playground

The live site (https://vibe.monday.com/playground) runs the latest published `@vibe/core`, so it shows the bug unless the fix is already released.

The playground has no working `?snippet=` share link (the addon's `share` option is off in Vibe). It loads code from the browser's localStorage key `storybook-playground-v1`, so the skill injects the snippet there.

Automated (headless Chrome; prints the rendered text, saves a screenshot of the preview grown to the snippet's full height, and with `--tree` an axe-core accessibility tree that respects `aria-hidden`):

```bash
E=$VERIFY_DIR/<n>-evidence
VIBE_ROOT=$VERIFY_DIR/<n> node $SKILL_DIR/scripts/playground.js shot $E/snippet.jsx prod $E/before.png \
  --focus probe-dropdown --tree "#storybook-root" [--dom "<js using d, the preview document>"]
```

The preview is 1000 px wide, so content wider than that is cut off; keep snippets narrower. `--focus` gives the element real keyboard focus before the capture. `--tree` writes `before.ax.txt` (role, name, description, focus). Use `--dom` when the markup itself is the fix, for example `"[...d.querySelector('nav ol').children].map(c => c.tagName).join(', ')"`; it writes `before.dom.txt`. `PW_CHANNEL=` (empty) uses Playwright's bundled Chromium instead of installed Chrome.

Manual (for a person, or when headless Chrome is unavailable): open the playground, paste the output of `node $SKILL_DIR/scripts/playground.js console $E/snippet.jsx` into the DevTools console. It stores the snippet and reloads. Pasting the snippet into the JSX tab works too.

Record what you see. If the bug does not reproduce, the snippet or the diagnosis is wrong; fix the snippet before going on. Show the user the snippet and the before screenshot.

Caveat: if the fix was already released, prod no longer shows the bug. Run step 7 on a worktree of the PR's base branch instead, and call that run "before".

## 7. After the fix: local playground on the branch

```bash
cd $VERIFY_DIR/<n>             # worktree from step 1
yarn install                   # slow on first run (about 1-2 min); postinstall builds shared, icons, hooks
yarn workspace @vibe/docs storybook --ci      # serves http://localhost:7008
```

If the branch is already checked out in your main tree, skip the worktree and run Storybook there. Run Storybook in the background and wait for its ready line. If 7008 is taken, Storybook picks another port; pass the full URL instead of `local`. The docs Storybook aliases `@vibe/*` to workspace sources (`packages/docs/.storybook/main.ts`), so the branch code is what runs. If a package does not resolve, run `sh scripts/build-dependencies.sh @vibe/core` once.

Run the same snippet and flags against it:

```bash
VIBE_ROOT=$VERIFY_DIR/<n> node $SKILL_DIR/scripts/playground.js shot $E/snippet.jsx local $E/after.png --focus probe-dropdown --tree "#storybook-root"
```

The script waits for the preview to render and retries when Vite re-optimizes dependencies and reloads the page right after Storybook starts.

For manual use, open `http://localhost:7008/?path=/story/playground--playground`, then paste the `console` output as in step 6. localStorage is per origin, so prod and local do not interfere.

Compare the before and after output and trees side by side. Also open the changed component's own stories on `http://localhost:7008` and try them with the keyboard (tab order, arrow keys, `Esc`).

## 8. Visual check

```bash
node $SKILL_DIR/scripts/pixdiff.js $E/before.png $E/after.png     # exit 1 when any pixel changed or the sizes differ
```

Diff two captures taken with the same flags. Any colour difference counts. Raise `--threshold` (for example `--threshold 16`) only to ignore antialiasing noise, and say so in the report. A size difference fails; to compare one region anyway, pass `--crop x,y,w,h` inside both images. If a focused capture differs only by tooltip position or timing, diff an unfocused pair. For an accessibility or markup fix the bar is 0 changed pixels; explain every changed region otherwise. If the PR changes visuals on purpose, say which change is intended.

## 9. Screen reader check (macOS, VoiceOver)

The accessibility tree shows what the browser exposes; a screen reader shows what users hear. Run this for every accessibility fix, in Safari and Chrome, live playground and local. If it can't run (no Mac, or a browser can't be automated), say which part was skipped and why in the report.

VoiceOver speaks aloud and takes over the keyboard. Never start it without the user's explicit OK for that run: prepare the snippet and cases, ask, and wait. The user starts it (Cmd+F5) and stops it afterwards.

One-time setup: VoiceOver Utility > General > "Allow VoiceOver to be controlled with AppleScript"; Safari > Develop > "Allow JavaScript from Apple Events"; Chrome > View > Developer > "Allow JavaScript from Apple Events".

```bash
cat > $E/vo-cases.json <<'EOF'
[{"name": "Save", "from": "probe-start"}, {"name": "activate", "from": "probe-start", "keys": ["tab", "return"], "result": "d.body.innerText.match(/Clicks: \\d+/)"}]
EOF
for b in Safari "Google Chrome"; do for t in prod local; do
  python3 $SKILL_DIR/scripts/voiceover.py "$b" $t $E/snippet.jsx $E/vo-cases.json "$E/vo-${b// /}-$t.json"
done; done
```

Each case focuses `from`, presses the keys (`tab`, `return`, `space`, `escape`, `left`, `right`, `down`, `up`), and records what VoiceOver says and which element has focus. Run a flaky result again before reporting it. If prod already reads correctly, say that the fix changes the markup, not what is announced. axe passing is not proof: it may not flag the bug at all.

## 10. Automated checks

```bash
yarn workspace <package> test
yarn workspace <package> lint
yarn workspace @vibe/core build    # when core or a type changed
```

Report failures with the output. Say when a failure also happens on master. Fix formatting with the repo's ESLint (`npx eslint --fix <files>`), not standalone prettier; they can disagree, and CI runs ESLint.

On the PR, `gh pr checks <n> --watch`. "UI Tests" (Chromatic) stays pending until a person accepts the new baselines; report it with the build link, it is not a failure.

## 11. Evidence for the PR

Every verification that goes on a PR includes before and after screenshots, each followed by its accessibility tree, plus the DOM summary when the markup is the fix. Reviewers should not need to run anything.

`gh` cannot upload images. Attach the PNGs through the PR's comment box on GitHub (drag or paste); GitHub turns each into a `https://github.com/user-attachments/assets/...` URL. Copy the URLs, clear the box, and post the comment with `gh pr comment <n> --body-file`. Do not commit images to a branch or create a release for them: the repo is public.

```markdown
## Evidence: screenshots and accessibility tree (#<n>)
<what the snippet renders, which element is focused, how the tree was computed>

### Before (vibe.monday.com, master)
<img width="700" alt="Before: <state>" src="<url>" />

<before.ax.txt in a code block, then before.dom.txt if any>
<one line: what is wrong>

### After (this branch, <sha>)
<img width="700" alt="After: <state>" src="<url>" />

<after.ax.txt in a code block, then after.dom.txt if any>
<one line: what changed; pixel diff result>
```

## If asked to fix

Make the change in the worktree and follow the step 2 rules. Run step 3's default-on check before you remove an opt-in, and repeat steps 7 to 10 on the result. Show the user the diff and results.

Each of these is visible to others; do it only when the user asks for that step:
- Push to the PR branch, then watch CI as in step 10.
- Update the PR title and body to the shipped behavior: Description, Verified with (screen reader and browsers, with the phrases heard), Behavior change for consumers, Tests.
- Post the report as a comment, then the evidence comment.

Do not approve or merge unless the user asks. A Vibe code-owner review is still required to merge.

Stop Storybook and remove the worktree when done: `git worktree remove --force $VERIFY_DIR/<n>`.

## Report template

```markdown
## Verification: <PR title / #n>
**Verdict:** approve / approve with nits / changes requested

**Snippet:** <path or inline>
**Before (live playground):** <what happened; screenshot and tree paths>
**After (local, branch):** <what happened; screenshot and tree paths>
**Visual:** <changed pixels in the pixel diff>
**Screen reader:** <browser: phrase heard, before and after> (or "not run in <browser>: reason")

**Code review:** <findings, file:line>
**Props added:** <prop> — keep / remove / make internal — <reason, default-on result>   (or "none")
**Breaking changes:** none / behavioral / breaking — <details, consumer impact, docs and codemod status>
**Checks:** tests ✅/❌, lint ✅/❌, build ✅/❌, CI <state>
```

Do not post the report or the evidence as a PR comment unless the user asks.
