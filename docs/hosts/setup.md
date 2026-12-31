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

## Gemini configuration examples (unverified)

These examples were carried over from the original project instructions.
Check the target host and version for support before using these paths.
Do not assume that registration also loads the shared rules.

### Global installation

Clone this repository and register it in `~/.gemini/config/plugins.json`:

```json
{
  "entries": [
    { "path": "~/Code/github/efuquen/dev-plugin" }
  ]
}
```

Alternatively, clone or symlink it directly into `~/.gemini/config/plugins/dev-plugin`.

### Project or team installation

Add `.agents/plugins.json` to a repository pointing to a shared checkout or submodule:

```json
{
  "entries": [
    { "path": ".agents/vendor/dev-plugin" }
  ]
}
```

If supported, check whether a local skill in `.agents/skills/<skill-name>/SKILL.md` takes precedence over the installed copy.

## Other hosts

For Antigravity, Claude Code, Cursor or another host, first verify how the
installed version discovers skills and loads shared instructions. Preserve
the complete skills tree for relative references. Confirm that the host can
read a sibling resource and load rules independently. Do not assume that a
symlink, marketplace entry or a particular hook is recognized. Record results
using the [host trials](../../evals/README.md).
