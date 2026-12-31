import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { findings } from "./portability.mjs";

test("shared instructions reject host-specific examples with file and line", () => {
  for (const [path, line] of [
    ["docs/guide.md", "Open Cursor to install the plugin"],
    ["rules/AGENTS.md", 'Run "$dev" for help'],
    ["rules/AGENTS.md", 'Run "/dev" for help'],
    ["skills/x/SKILL.md", 'Use "/dev-bootstrap"'],
    ["README.md", "Start a fresh Codex session"],
    ["evals/README.md", "invoke `$dev` or `/dev`"],
    ["rules/AGENTS.md", "Load CLAUDE.md first"],
    ["docs/PRD.md", "Antigravity handles this"],
    ["docs/DESIGN.md", "In Cursor IDE"],
    ["docs/guides/new.md", "Use Gemini CLI"],
    ["plugin.json", '"prompt": "Ask ChatGPT"'],
    ["skills/dev/SKILL.md", "Run /dev-explore with your idea"],
    ["skills/x/resources/setup.md.tmpl", "Write .agents/plugins.json"],
    ["skills/x/resources/config.yaml", "path: ~/.codex/plugins/cache"],
    ["skills/x/references/check.md", "Use mcp__codex_app__open"],
    ["skills/x/SKILL.md", "Call exec_command"],
    ["skills/x/SKILL.md", "Register a SessionStart hook"],
    ["skills/x/SKILL.md", "Invoke $dev-bootstrap"],
  ]) {
    const result = findings(path, "first line\n" + line);
    assert.ok(result.length, line);
    assert.ok(result.every(message => message.startsWith(path + ":2:")), line);
  }
});

test("ordinary paths, shell variables and domain terminology remain valid", () => {
  const text = [
    "See [router](../dev/SKILL.md) and skills/dev-pr/resources.",
    "node <path-to-dev-track>/scripts/check.mjs ROADMAP.md",
    'echo "$device $dev_path ${dev} $dev" >/dev/null',
    "https://example.com/dev-design and /dev/tty",
    'echo "$dev" && printf "%s" "$DEV_HOME"',
    "export MODE=$DEV && echo $DEV $DEV_HOME",
    "See /dev/null and /dev/tty",
    "Move the cursor and store a pagination cursor.",
    "AGENTS.md, git, gh, jj and node",
  ].join("\n");
  assert.deepEqual(findings("skills/example/SKILL.md", text), []);
});

test("adapter documentation, manifests and test infrastructure can name hosts", () => {
  for (const path of [
    "docs/hosts/compatibility.md", ".codex-plugin/plugin.json",
    "hooks/hooks.json", ".github/workflows/ci.yml", "scripts/portability.test.mjs",
  ]) assert.deepEqual(findings(path, "Codex $dev"), []);
});

test("portable files in this checkout follow the host boundary", () => {
  const paths = execFileSync("git", ["ls-files", "-z", "--cached", "--others",
    "--exclude-standard", "--", "README.md", "plugin.json", "rules", "skills",
    "docs", "evals"], { encoding: "utf8" }).split("\0").filter(path => path && existsSync(path));
  assert.ok(paths.includes("skills/dev/SKILL.md"), "Run from the checkout root");
  const errors = paths.flatMap(path => findings(path, readFileSync(path, "utf8")));
  assert.equal(errors.length, 0, errors.join("\n"));
});
