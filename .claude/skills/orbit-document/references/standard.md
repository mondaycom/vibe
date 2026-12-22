# Documentation and editorial standard

Reusable across design systems. Nothing here depends on Vibe; how it renders in Vibe is in vibe.md.

## Principles

- Include a section only when it holds meaningful, supported information. No empty sections, placeholder text, quotas (for example "three examples"), or exhaustive property descriptions.
- Every statement traces to a source (below). If it cannot, omit it, or surface it as a decision for the design owner.
- Say each thing once, in the section where it belongs.
- An example presented as live must behave as the surrounding text implies. Illustrations meant to be static (such as do/don't contrasts) need only look right.
- Document supported capabilities without inventing recommendations. Prioritize the options and distinctions that drive a design or implementation decision. Do not mirror the full API: the generated properties table already does that.
- Write for a designer first, then an engineer.

## Reading order for new documentation

A flexible order. Skip any section that would not add supported information.

1. **Overview and interactive preview**: what the component is and what it is for, in one or two sentences, with the primary interactive example.
2. **Usage**: when to use it, when not to, and which component to use instead.
3. **Anatomy**: only for multi-part components, when naming the parts helps.
4. **Variants and states**: the options and states that help someone decide (for example size, emphasis, state). Show what is supported; add a sentence on when to choose one only where a source supports the distinction. Not every option needs an entry.
5. **Behaviour and interaction**: keyboard, focus, loading, disabled, error, controlled/uncontrolled, where the component has them.
6. **Design specifications and tokens**: sizes, spacing, radius and token names with values, only where sourced.
7. **Content guidelines**: label length, casing, tone, error wording, where there is supported guidance.
8. **Accessibility**: accessible name, keyboard, state announcement, exact prop names.
9. **Do's and don'ts**: include when an authoritative source supports the rule: approved existing guidance, a design annotation, or behaviour the implementation enforces. Prefer a practical visual contrast built from existing Storybook capabilities (live components rather than screenshots); a short written rule is fine where no visual helps. Never invent a rule or manufacture an example to fill the section. If nothing is supported, omit it. Do not restate Usage.
10. **Use cases and examples**: realistic compositions.
11. **Implementation and import**.
12. **Properties and API**: generated, never hand-written.
13. **Related components**: only real, resolvable ones.

## Kinds of content

| Kind | Rule |
|---|---|
| Generated (props, types, defaults, controls, example source) | Reuse the generator. Never retype it. A missing description is a source gap: report it, do not paper over it in prose. |
| Supported fact (value, behaviour, token binding, existing documented rule) | State it, citing the source in your own working. |
| Synthesized guidance (a recommendation clearly implied by several consistent sources) | May be written. Keep it modest, phrased as the evidence supports, and additive: it never replaces or restates approved guidance. |
| New design decision (a rule no source establishes: hierarchy, tone, when-not-to) | Do not invent. Leave it out and surface it concisely with a recommended wording. |

## Source authority

Authority depends on what is being established. There is no universal Figma-over-code or code-over-Figma ranking.

| Establishes | Authority |
|---|---|
| Documented design intent, design specifications, design-side token bindings | Figma |
| Shipped behaviour (including accessibility behaviour, defaults, states) | Implementation and tests |
| Token values and relationships | Token definitions |
| Editorial guidance and intentional design decisions | Approved existing documentation |
| Existing implementation examples | Stories |

## Comparing sources

- **Matching values are not matching bindings.** Two sources can show the same pixel value or colour while referencing different tokens. Document the binding from the source that owns it. Do not claim sources are "the same token" because values agree.
- **Equivalent visual results are not identical specifications.** A radius that looks the same may come from different tokens or units. State what each source specifies when it matters.
- **When sources disagree, ask whether it affects the documentation.** Many differences (naming, internal structure, unused variants) do not. Ignore those.
- **Preserve valid documented behaviour.** Do not overwrite a correct existing statement because another source phrases it differently.
- **A capability does not contradict guidance.** Implementation shows what the component can do; approved guidance says what the design recommends. Because a prop permits something, a rule advising against it is not wrong. Keep the guidance as written and, if the capability matters, document it separately. Only a statement that misdescribes what shipped (a prop that does not exist, a wrong default) is a demonstrable error. If guidance and product seem genuinely at odds, surface it as a decision; do not resolve it by editing the guidance.
- **Surface consequential conflicts** (a designer would pick the wrong option, or an engineer would write wrong code) in one or two sentences with a recommendation. Document only what is certain meanwhile. Never silently choose a winner.
- Independently synthesizing guidance from existing evidence is fine. A genuinely new decision is escalated, not written.

## Existing documentation

- **The page as you find it in the working tree is the baseline**, committed or not. Git history cannot show who approved wording or who wrote it, so the last commit is not the approved version, and uncommitted edits are treated as intentional. Use history only to understand a page, never to restore from it, unless the requester asks for that.
- **Safe to do** on any existing content, including uncommitted lines: add what is missing, fix factual errors (a nonexistent prop, a wrong default), and fix how an example works. **Not safe without a conflict decision:** rewording, reordering, removing or reverting anything the page already says, in particular lines that differ from the last commit. If your intended change would do that, leave the existing text, make the rest of the improvements, and surface the conflict in the reply with a recommendation. Otherwise proceed without asking.
- Preserve unrelated content, approved wording and the existing section order, unless restructuring was explicitly requested.
- Before replacing or restructuring a page, account for every approved editorial item: usage rules, do/don't pairs, content guidance, tips and examples. Carry each over (moving it to its new section if needed) or drop it only with a stated reason, such as the thing it describes no longer exists.
- Approved editorial guidance (usage rules, recommendations, content guidance, do/don't pairs) keeps its wording, scope and strength ("always", "never", "should"). Fix only typos. Do not soften, qualify, generalize, merge or paraphrase it: a reworded recommendation is a new recommendation and can change what it means. Moving it between sections is fine if it still applies to the same thing.
- Fill meaningful gaps. Correct factual errors (for example a prop name that does not exist). Leave the rest.
- No wholesale rewrites, formatting churn, punctuation normalization or reordering for taste.
- If the page already meets this standard for the component, change nothing.
- Apply the reading order above to new pages, not to existing ones.

## Language

Plain, concise, professional. Imperative or declarative sentences. Sentence-case headings. Name props, values and tokens exactly as the source spells them, in code formatting. No marketing language ("powerful", "seamless"), no filler ("it is important to note"), no unsupported superlatives, no placeholder copy.
