# Host compatibility matrix

These are observations from the 0.2.0 development cycle, not a certification
of every release or installation. See [setup](setup.md) and the
[trial procedure](../../evals/README.md). **Untested** means no recorded
result. **Partial** identifies a subset or a conditional result.

**Blocked** means a permission or runtime barrier prevented completion.
**Failed** means an observed result violated the trial criteria. A pass covers
only the configuration described below. No host completed the full suite.

| Capability | Codex CLI 0.180.0 | Antigravity CLI 1.6.4 | Claude Code 2.1.358 | OpenCode 2.6.7 |
| --- | --- | --- | --- | --- |
| Local installation | Passed | Passed | Session only | Project files |
| Discovery of all eleven skills | Partial | Passed | Passed | Passed |
| Automatic rule loading | Partial | Passed | Untested | Passed with configuration |
| Explicit router invocation | Passed with `$dev` | Partial | Untested | Partial |
| Natural-language routing | Partial | Blocked | Untested | Partial |
| Cross-skill references | Passed | Passed locally | Untested | Passed |
| Template access | Passed | Passed locally | Untested | Passed |
| Bundled validators | Passed | Untested | Untested | Passed |
| Initialize | Passed after refinement | Blocked | Untested | Partial |
| Audit | Passed | Blocked | Untested | Passed |
| Adopt | Passed | Blocked | Untested | Partial |
| Fixture isolation | Untested | Untested | Untested | **Failed** |

## Other installed software and untested targets

| Target | Evidence |
| --- | --- |
| Gemini CLI | No standalone executable found. All capabilities untested. |
| Gemini desktop 1.159.5.1849 | Bundled `agy` 1.5.31 validated eleven skills and one rule. A fresh no-tools probe recalled both limits, the status sequence and all skill names. The router trial hit permission denials. This tests the helper only. |
| Cursor 1.2.1 | Editor and launcher present. No separate agent CLI found. All agent capabilities untested. |

## Evidence and limits

The Antigravity, Claude Code and OpenCode trials used revision `0c876cd2` and
[disposable fixtures](../../evals/README.md). No metered model was used.
Results are scoped to the recorded versions and permission settings.

### Antigravity

- The enabled global plugin pointed to the checkout. Validation reported
  eleven skills, one rule and zero hooks. The nested hook file was ignored.
  A fresh session recalled the limits and ordered status terms and enumerated
  all eleven skills without tools.
- In sandboxed headless sessions, `/dev` loaded the router and specialists
  before command or file access was denied. All 20 paired routing attempts
  in the global file-only run returned empty responses with denied reads.
  The local retry explicitly directed the agent to the workspace skills,
  so it did not demonstrate unaided routing.
- Copying skills into the fixture allowed the agent to read the layout guide
  and templates, answer the brainstorming prompts, edit the existing PRD,
  save an architecture overview and extend the existing draft requirement.
  The registry passed an external check. Neither bundled validator was
  tested in-session. Initialization, audit, adoption and
  the conflicting-destination trial still ended with denied reads.

### Claude Code

A fresh, bare initialization handshake registered eleven commands under
`dev-plugin:`, including `dev-plugin:dev`. Local component validation
succeeded. This was session-local discovery with hooks disabled. API-key
billing excluded model-driven trials.

### OpenCode

- The desktop bundle’s CLI used `opencode/deepseek-v4.1-flash-free`.
  Both project configurations in the [setup guide](setup.md) exposed all
  eleven names and the shared rules without tools. Explicit and plain
  prompts loaded multiple intended specialists. Some routes missed the
  target, stalled or errored. The explicit PRD trial wrote a feature file
  instead of the expected overview. The plain trial wrote `docs/PRD.md`.
- Existing PRD edits, architecture placement, a linked ADR and spec reuse
  worked. Audit reported the legacy paths without changing the fixture.
  Conflicting PRDs remained intact. Both bundled validators passed on
  the generated artifacts.
- When shared rules were embedded in `AGENTS.md`, initialization and adoption
  replaced them. Separate rules survived the alternate trials. The resulting
  roadmap validated and both migrated records were byte-identical. The
  local policy edit and privacy instruction survived. Repeat adoption was
  not verified.
- **Isolation failure.** The explicit checkpoint comparison ran database
  queries against host state outside the disposable repository and returned
  output. No query results are included here. A temporary Git repository
  alone is insufficient isolation. Require an isolated profile and enforced
  filesystem boundaries before repeating model-driven trials.

### Codex CLI

- **Codex CLI 0.180.0, local marketplace, 0ebd529a.** Fresh sessions read the
  installed router and selected exploration, product and design skills.
  The interactive CLI rejected literal `/dev`. With the SessionStart hook
  trusted, the no-tools rule check and four automatic routing probes passed.
  Two brainstorming probes skipped the skill with the hook inactive.
- **4ca3ed03.** Disposable repositories exercised document placement,
  relative layout references, the ADR template and specification reuse.
  The updated hook needed review again. Correct output alone did not
  establish automatic skill selection.
- **f46c585a development trials.** Explicit invocations in disposable Git
  repositories covered initialization, read-only audit, scoped migration,
  a conflicting destination and repeat adoption. The first initialization
  generated application code. The revised skill passed a fresh run. The
  installed roadmap and specification validators checked the fixtures.
  These runs did not exercise every skill or repeat the full routing suite.

## Recording a new result

Keep the host version, plugin revision, installation and trust settings,
scenario, observed result and evidence link or reproducible check together.
Mark a failed check explicitly. Preserve earlier observations when updating
a column. A host is **installable** after installation and discovery pass,
**verified** after the core rules and routing trials also pass, and **fully
verified** only after the complete evaluation suite passes on that version.
Other hosts remain design targets until evidence is available.
