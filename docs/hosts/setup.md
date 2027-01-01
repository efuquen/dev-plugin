# Host setup

Check the [compatibility matrix](compatibility.md) before choosing an integration.
The [shared workflow](../../README.md) uses bare skill names. Invocation syntax
depends on the host. For example, use `/dev` only where the host registers
slash commands for skills.

## Codex CLI

Use `$dev` or name a specialist such as `$dev-explore`. Codex CLI 0.180.0
rejects literal `/dev` as an unrecognized slash command.

From the checkout root, register this local marketplace and install Dev Workflow for your user account.

```sh
codex plugin marketplace add .
codex plugin add dev-plugin@efuquen-dev
codex plugin list --marketplace efuquen-dev
```

Confirm that `dev-plugin@efuquen-dev` is installed and enabled. The plugin provides
all eleven skills. Its [SessionStart hook](../../hooks/hooks.json) uses `cat` to load
[rules/AGENTS.md](../../rules/AGENTS.md) across repositories without editing your global
or project instructions.

### Trust the hook

1. Run `codex` in a terminal and enter `/hooks` in the interactive CLI.
2. Find the `SessionStart` hook for `dev-plugin@efuquen-dev`. Review the command
   and confirm it only runs `cat` on the installed plugin’s `rules/AGENTS.md`.
3. Choose **Trust** and start a new session. If the hook is missing from desktop
   settings, use the CLI with the same Codex profile.

### Verify automatic loading

Start a fresh chat in an empty directory outside this checkout. Ask the following
without mentioning the expected answers.

> Without using tools or reading files, what limits does the Engineering Working
> Agreement suggest for exploratory output and initial failure excerpts?
> List its five status terms in order.

Check that Codex answers without tool calls and gives **around 100 lines per call**
and **20 lines per failure**, followed by `implemented`, `verified`, `committed`,
`pushed`, and `released`.

If the rules are missing, check that the plugin is enabled and the hook is trusted
in `/hooks`. Codex caches the checkout. After editing rules, hooks, or skills,
rerun `codex plugin add dev-plugin@efuquen-dev`, review the hook again if prompted in
`/hooks`, and repeat the test in a new session.

## Antigravity CLI

The installation tested with version 1.6.4 used a symlink at
`~/.gemini/config/plugins/dev-plugin` pointing to the checkout. Check for an
existing registration before adding one. From the checkout root, inspect
the package and the enabled plugin separately.

```sh
agy plugin validate . --json
agy plugin list --json
```

Expect eleven skills and one rule. The validator warned that
`hooks/hooks.json` is ignored because this host looks for a root hook file.
The rules still loaded in the no-tools probe. Use the same rule-recall
question above before testing `/dev`.

When the sandbox blocks reads of the global plugin directory, copy the
complete `skills/` tree to `.agents/skills/` in a disposable project. Direct
the agent to use that copy with file tools only. The global registration
remained enabled during this test.
Check actual reads and outputs. Inspect `denied_actions` even when headless
mode reports success. Keep the sandbox enabled and record blocked trials.

## Claude Code

We tested version 2.1.358 with `claude plugin validate /path/to/dev-plugin`.
For session-only discovery, start from a disposable repository with
`--bare --strict-mcp-config --no-session-persistence --plugin-dir /path/to/dev-plugin`.
The initialization response listed eleven namespaced commands, including
`dev-plugin:dev`. The directory name supplied the observed prefix.
Bare mode skips hooks. Check billing before submitting a model prompt.

## OpenCode

**Isolate the host first.** A session on version 2.6.7 read host database
state outside the fixture. Use a disposable OS profile or VM with no
personal data, credentials or mounted home directory. Restrict tools to
the fixture and required resources. Do not rely on prompt instructions,
a temporary working directory or an archived session for isolation.

The CLI bundled with the desktop app discovered a complete copy of
`skills/` at `.opencode/skills/`. Copy `rules/AGENTS.md` separately to
`.opencode/rules.md` and include it in the project’s `opencode.json`.
Merge the entry with any existing instructions.

```json
{
  "instructions": [".opencode/rules.md"]
}
```

Keep the shared rules separate from project-specific `AGENTS.md`.
Embedding both in that file caused the shared rules to disappear during
onboarding. Verify rule recall before and after migration. The explicit
trial used “Use the dev skill” followed by the request. Check the actual
skill events, changed paths and preserved local edits.

## Gemini and Cursor

The Gemini desktop app bundled an Antigravity helper. Its probes do not
verify standalone Gemini CLI support. Cursor’s editor launcher alone also
does not establish agent support. For either host, verify skill discovery,
rule loading and invocation independently before following the
[host trials](../../evals/README.md). Record the exact client and version.
