# Vibe configuration and Storybook conventions

Everything Vibe-specific lives here. Paths are relative to the repository root. If a path below does not exist, search for the equivalent rather than guessing; mention the discrepancy only if it blocks the work.

## Local configuration

Private Figma identifiers live in `.claude/orbit.local.json`. It is separate from the handoff file under `.orbit-local/`, which is not part of Orbit's behaviour and is never read as configuration.

```json
{ "figma": { "fileKey": "<key from figma.com/design/<fileKey>/...>" } }
```

1. Read the file. If it has `figma.fileKey`, use it.
2. If it is missing: run `git check-ignore -q .claude/orbit.local.json`. **Only if that succeeds (exit 0) may a key be written.** If it fails, write nothing, tell the requester the exclusion is missing and that it needs fixing first, and continue from code without Figma.
3. Once ignored, ask the requester once for the link to their Vibe UI Kit Figma library, extract `<fileKey>`, and write the file.
4. Never print the key in replies, docs, stories or commits.
5. Before any Figma call, call `create_session` with the file key and a short task description, then pass the returned session id on later Figma calls. Load the `figma-use` skill before `use_figma`.

## Source locations

| Source | Where |
|---|---|
| Public API | `packages/core/src/components/index.ts`, which re-exports each `@vibe/*` package under `packages/components/*` |
| Implementation | `packages/components/<package>/src/<Name>/`; some components still in `packages/core/src/components/<Name>/` |
| Documentation and stories | `packages/docs/src/pages/components/<Name>/` (`<Name>.mdx`, `<Name>.stories.tsx`, optional helpers and assets). Storybook picks up any `*.mdx`/`*.stories.tsx` under `packages/docs/src/`, so a new folder needs no registration. |
| Tokens | Definitions in `packages/style/src/themes/*.scss`; generated `tokens.json` after a build. Component styles are the `*.module.scss` beside the implementation. |
| Documentation blocks | `packages/storybook-blocks/src/components/` (package `vibe-storybook-components`) |
| Related-components registry | `packages/docs/src/layout/related-components/component-description-map.tsx` |
| Resolved props (aid) | `packages/core/dist/metadata.json`, only if the package has been built |

## Resolving a component

**A component is public if `@vibe/core` exports it**, not if it has a docs folder. Discover candidates from all of these and combine them:

1. **Public exports.** Read `packages/core/src/components/index.ts`. Follow each `export * from "@vibe/<pkg>"` into that package's `src/index.ts`. Honour explicit named exports and comments that say something is intentionally not exported. A React component (PascalCase) reachable this way is public; hooks, contexts and utilities are not components for this purpose.
2. **Implementation folders** under `packages/components/*/src/` and `packages/core/src/components/`.
3. **Documentation folders and story titles** under `packages/docs/src/pages/components/`.
4. **`dist/metadata.json`** when present: `displayName`, `filePath`, resolved `props`, `storyUrl`. Use it as a hint only. It lists some things that are not public (for example a component that the core index deliberately omits), so confirm against step 1.

Classify:
- **Public component:** documentable even with no docs folder or stories.
- **Sub-component** (parts exported alongside a parent, such as a list item, header, tab or footer): documented on the parent's page unless it already has its own page.
- **Internal helper** (not exported from `@vibe/core`, or a hook, context, wrapper or utility): not documentable on request; tell the requester it is internal.

Matching the requested name: lowercase both sides, remove spaces, hyphens and underscores, drop a trailing "component" and a trailing plural "s". "text field", "Text-Field" and "textfield" all match `TextField`; "buttons" matches `Button`. Exactly one public match: proceed. Several (for example "input": `TextField`, `NumberField`, ...) or none: ask a one-line question listing the closest options. A name that resolves only to an internal helper or sub-component gets the explanation above, not a guess.

A folder can hold several pages (Dropdown has a parent, a Basic and a Box mode page). Treat the folder as the unit and read all its pages. A public component with no folder gets a new `packages/docs/src/pages/components/<Name>/` folder.

## The component's public interface

Do not assume a dedicated `<Name>.types.ts`. Props may be declared in a types file, inline in the component file, or inherited (`extends` other props interfaces, native element attributes, shared base props such as `VibeComponentProps`, or ARIA attribute types). Follow the chain from the exported name through re-exports to the source, and include inherited props that are meaningful to users. If `dist/metadata.json` exists, its `props` list is the resolved set; otherwise read the interfaces. Use exact prop names as declared (for example `aria-label`, not `ariaLabel`).

## Retrieving Figma data (read-only, targeted)

1. **Page names first.** `figma.root.children` gives page names and ids without loading pages. Pages in this library are named after components or groups, often with a decorative prefix. Normalize names (lowercase, keep letters and digits only) and prefer a page whose normalized name equals the component's; use a substring match only when there is no exact one, since several pages can contain the same word. Load only the matching page.
2. **Scan only a matched page** with `findAllWithCriteria({ types: ["COMPONENT_SET", "COMPONENT"] })`, returning id, name and variant count. Only if nothing matches, widen to pages whose names suggest a group (for example inputs, navigation, feedback), then to a name search across remaining pages, one `use_figma` call per page. `search_design_system` does not index this library.
3. **Read what you need.** From the set: property definitions (on the set only, never on a variant) and its description. From variants: pick those that answer the question at hand. Typical needs are the default variant for specifications, and the specific size, state or colour variant when documenting that detail. Read dimensions, padding, radius and `boundVariables`, resolving ids with `figma.variables.getVariableByIdAsync` (name, collection, value per mode, literal or alias).
4. If no page matches after widening, treat Figma as unavailable for this component: document from implementation, tests and tokens, and say there is no design source.
5. Return small structures (names, ids, counts). Keep every call read-only.

## Documentation page structure

Existing pages follow: `<Meta of>` → `# Name` + intro → Overview `Canvas` → Import → `## Props` → `## Usage` → `## Accessibility` → `## Variants` → `## Do's and Don'ts` → `## Use cases and examples` → `## Related components`. **Do not reorder existing pages.**

For new pages, map the standard's reading order to MDX:

| Standard section | MDX |
|---|---|
| Overview and preview | `<Meta of={Stories} />`, `# Name`, intro, `<Canvas of={Stories.Overview} />` |
| Usage | `## Usage` with `<UsageGuidelines guidelines={[...]} />`; optional `<Tip>` |
| Anatomy, Variants and states, Behaviour | `## Anatomy`, `## Variants` (`###` per distinction, with a `Canvas`), `## Behaviour` |
| Design specifications and tokens | `## Design specifications` (see TokenTable below) |
| Content guidelines | `## Content guidelines` |
| Accessibility | `## Accessibility` (below) |
| Do's and don'ts | `## Do's and Don'ts` with `<ComponentRules>` |
| Use cases | `## Use cases and examples` |
| Implementation and import | `## Import` with a `js` code block |
| Properties and API | `## Props` with `<PropsTable />` |
| Related components | `## Related components` with `<RelatedComponents componentsNames={[...]} />` |

Use `### Import` under the overview only when editing an existing page that already does.

### Accessibility format (load-bearing)

The metadata extractor (`packages/core/src/scripts/extract-accessibility.ts`) reads the exact heading `## Accessibility` followed by a `<UsageGuidelines guidelines={[ ... ]} />` array. Keep that heading and array shape exactly. Items are strings or JSX fragments with `<code>` for prop names.

### Documentation blocks

The authority is `docs.components` in `packages/docs/.storybook/preview.tsx`; re-read it if in doubt.

- **Globally available in MDX (no import):** `Canvas`, `PropsTable`, `Controls`, `ComponentName`, `SectionName`, `Link`, `ComponentRules`, `UsageGuidelines`, `FunctionArguments`, `FunctionArgument`, `RelatedComponent`, `RelatedComponents`, `Frame`, `StorybookLink`, `Tip`, `UnstyledList`, `UnstyledListItem`, `AlphaWarning`, `DeprecatedWarning`.
- **Imported explicitly:** `Meta` from `@storybook/blocks`; the component and its icons from `@vibe/core` / `@vibe/icons`; the page's stories; `createComponentTemplate` and any other block not listed above from `vibe-storybook-components`.
- **`TokenTable` is not globally registered.** It is exported by `vibe-storybook-components` and takes `theadData: string[]` and `tbodyData: { id: string; items: string[] }[]`. Cells are plain strings, with no code formatting, links or captions. It is currently used only by foundations pages, through a small wrapper component. For a specifications table in MDX, add `import { TokenTable } from "vibe-storybook-components";` (the same package other component pages already import from) and verify it renders. Use it only for a compact table of three or more rows (for example property, value, token). For one or two facts, write a sentence.

Existing Do's and Don'ts use `<ComponentRules rules={[{ positive: { component, description }, negative: { component, description } }]} />` with live components, often wrapped in `DialogContentContainer` and styled by a page-scoped `<Name>.stories.scss`. Keep those supporting files and helpers (for example a `Tip` helper in `<Name>.stories.helpers.tsx`) while the page still uses them. Remove only what no longer has a reference.

`PropsTable` and `Canvas` render from story metadata; the props table comes from TypeScript and JSDoc, so a prop with no description is a source gap to report, not something to fix in MDX or JSDoc.

`RelatedComponents` renders an **empty section** for any name missing from `component-description-map.tsx`, with no error. Only list names that are keys in that map. If a useful related component is missing, leave it out and mention it; adding it means changing shared infrastructure.

### Stories

- Follow the component's existing story file and similar components, not `.cursor/rules/storybook-stories.mdc` where they conflict (that rule file is partly out of date; background only).
- Pattern: default export with `title: "Components/<Name>"`, `component`, and `argTypes`/`decorators` from `createStoryMetaSettingsDecorator`; an interactive `Overview` story; one concept per story; string-literal prop values.
- A story shown in a live `Canvas` must be operable. Controlled props such as `checked` or `value` need a state handler, or use the uncontrolled form (`defaultChecked`, `defaultValue`); a controlled prop with no handler makes the example read-only. Static illustrations, such as `ComponentRules` contrasts, are exempt. This applies to examples you reuse or restore, not only ones you write: if an existing live example does not respond, fix its wiring and leave its content and wording unchanged.
- Add a story only when a supported capability has no example. Do not add an `aria-label` that repeats the visible text.

## Validation

Run what is proportionate and say which checks actually ran.

1. **Names:** every prop, value and token named in prose or `guidelines` exists in the public interface or token source (grep each).
2. **References:** every `Stories.X` used in MDX is exported; every `RelatedComponents` name is a key in the map; imports resolve; any non-global block used is imported.
3. **Format:** the Accessibility heading and `guidelines` array are intact.
4. **Storybook:** if running (`curl -s -o /dev/null -w "%{http_code}" http://localhost:7008/`), fetch `http://localhost:7008/index.json`, confirm the docs entry and story ids exist, then open the docs page in whatever browser tooling is available and confirm it renders without an error overlay. If not running, start it in the background with `yarn workspace @vibe/docs storybook --ci --no-open` using the Node version in `.nvmrc`. If it cannot start, say rendering was not verified. Do not run production builds.
5. **Interaction:** for every example presented in a live `Canvas` (reused and restored ones included), operate it in the browser with mouse and keyboard and confirm the visible state changes as the text beside it says. Rendering without errors does not show this. If no browser tooling is available, report that interaction was not verified.
6. **Lint/format:** run the repository's configured formatter or linter on changed files if it covers MDX and stories; otherwise skip and say so.

Storybook link for the requester: `http://localhost:7008/?path=/docs/components-<name-lowercase>--docs`, confirmed against `index.json`.
