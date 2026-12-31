# Host compatibility matrix

These are observations from the 0.2.0 development cycle, not a certification
of every release or installation. See [setup](setup.md) and the
[trial procedure](../../evals/README.md). **Untested** means no recorded
result. **Partial** identifies a subset or a conditional result.

| Capability | Codex CLI 0.180.0 | Gemini CLI | Antigravity | Claude Code | Cursor |
| --- | --- | --- | --- | --- | --- |
| Local plugin installation | Passed | Untested | Untested | Untested | Untested |
| Discovery of all eleven skills | Partial | Untested | Untested | Untested | Untested |
| Automatic rule loading | Partial | Untested | Untested | Untested | Untested |
| Explicit router invocation | Passed with `$dev` | Untested | Untested | Untested | Untested |
| Natural-language routing | Partial | Untested | Untested | Untested | Untested |
| Cross-skill references | Passed | Untested | Untested | Untested | Untested |
| Template access | Passed | Untested | Untested | Untested | Untested |
| Bundled validators | Passed | Untested | Untested | Untested | Untested |
| Initialize | Passed after refinement | Untested | Untested | Untested | Untested |
| Audit | Passed | Untested | Untested | Untested | Untested |
| Adopt | Passed | Untested | Untested | Untested | Untested |

## Evidence and limits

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
