---
name: orbit-document
description: Generates or improves design-system documentation for a component (Storybook MDX and stories), grounded in the Figma library, implementation, tests, tokens and existing docs. Use when someone asks to document, write docs for, or fill gaps in the documentation of a component, for example "Document the Button component" or "write the docs for Tooltip". The requester does not need to supply paths, Figma links or commands.
---

# Orbit: document a component

Workflow only. Rules live in one place each:
- Content, authority and editorial rules: [references/standard.md](references/standard.md)
- Vibe paths, Figma file layout, Storybook blocks, validation: [references/vibe.md](references/vibe.md)

The requester is usually a designer. They name a component; you do the rest. Never ask them for paths, URLs, commands or file names, except the one-time Figma link in step 1 if the local config is missing.

## Boundaries

- **May change:** the requested component's documentation (MDX) and its stories.
- **Must not change:** component implementation, source JSDoc, design tokens, Figma (all Figma calls are read-only), unrelated docs, shared infrastructure (blocks, description map, Storybook config, other skills, Cursor rules).
- **Never** commit, push, publish, merge or open a pull request. Never revert, restore, stash or discard working-tree changes (no `git checkout`, `restore`, `stash` or `reset` on documentation or stories); edit in place.
- Do not do change detection, maintenance sweeps, impact analysis or visual generation. This skill documents one component per request.

## Workflow

1. **Load configuration.** Follow "Local configuration" in vibe.md. If the Figma file key is missing, ask once for the Figma library link, save it as described there, and continue. If Figma is unreachable, continue from code and say so in the result.
2. **Resolve the component.** Follow "Resolving a component" in vibe.md. Accept spacing, casing and plural variations when exactly one component matches. If several match or none do, ask a one-line question.
3. **Gather evidence, targeted.** Read only what the documentation needs:
   - *Implementation:* the component's public interface (including inherited properties), its implementation, tests, and how stories use it.
   - *Existing docs and stories:* whatever exists for the component in the working tree. There may be none. Run `git diff HEAD` on the component's documentation folder to see which parts are uncommitted. They are recent intentional work, not drift to correct (standard.md, "Existing documentation").
   - *Tokens:* only the ones the component's styles reference, resolved to values and traced to their definition.
   - *Figma (read-only):* find the component by page name first and expand only if needed (vibe.md). Read just the variants and properties required for what you will document, for example the default variant for specifications, plus the specific variants needed to establish a state, size or token binding. Never extract a whole large component set, never use `get_context_for_code_connect`, never edit anything.
4. **Reconcile sources.** Apply "Source authority" and "Comparing sources" in standard.md. Keep a short private list of: facts to document, consequential conflicts, and guidance that would be a new design decision.
5. **Decide what is needed.** Compare existing docs with the standard.
   - Existing page adequate: change nothing and say so. A repeat request with unchanged sources must also change nothing.
   - Existing page with gaps or demonstrably wrong content: make targeted edits only (standard.md, "Existing documentation").
   - No documentation yet (including a public component that has never been documented): write new documentation in the designer-first order, mapped to MDX in vibe.md.
6. **Write.** Edit MDX and, only if a supported capability has no demonstrating example, a story. Reuse existing blocks, decorators and stories. Do not hand-write what the generated props table already shows, and do not enumerate every option: document what helps someone decide or implement.
7. **Validate** proportionately (vibe.md, "Validation"). Review your own diff against the page as you found it at the start: every removed or reworded line of approved guidance needs a reason that standard.md allows. Separate what a command or check confirmed from what you observed. If a check could not run, say it was not verified.
8. **Respond** as below.

## Response to the requester

Write a short message a designer can act on.
- **Lead with the outcome** ("Checkbox documentation is updated", or "Tooltip documentation was already complete; no changes").
- **Summarize meaningful changes** in a few plain sentences, in design terms: what was added, corrected or preserved.
- **Surface only consequential decisions** that need a human, each with your recommendation: a Figma/code conflict that changes what someone would do, guidance that needs a design owner, a link that could not be added, an intended change you held back because it would overwrite existing edits. Leave out minor discrepancies.
- **Do not repeat** a discrepancy or decision already raised in this conversation unless something about it changed.
- **Say what was and wasn't rechecked** when it matters, for example "Accessibility claims confirmed in the browser; Figma was not rechecked because nothing changed." Do not imply verification you did not do.
- Give the local Storybook link when Storybook is available.
- Omit routine Git status, file lists, logs, validation matrices and process narration. Give technical details when asked.
