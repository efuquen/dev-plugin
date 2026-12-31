const checks = [
  ["host name", /\b(?:codex|openai|chatgpt|claude|gemini|antigravity|copilot|windsurf|cursor (?:ide|editor|agent)|(?:open|launch|using|in) cursor)\b/i],
  ["host configuration", /\.(?:agents|cursor|claude|codex|gemini|antigravity|windsurf)[/\\]|\b(?:SessionStart|CODEX_HOME|CLAUDE_PLUGIN_ROOT)\b/i],
  ["host tool", /\b(?:mcp__\w+|exec_command|write_stdin|multi_tool_use|spawn_agent|apply_patch)\b/],
  ["quoted invocation", /\b(?:run|invoke|type|use)\s+"(?:\/|\$)dev(?:-[a-z-]+)?"/i],
  ["skill invocation", /(?:^|[\s`"'(])(?:\/dev(?!\/)|\$dev)(?:-[a-z][\w-]*)?(?=$|[\s`'.,!?:;)])/],
];

/**
 * Return file:line diagnostics for shared UTF-8 text at a repo-relative
 * POSIX path. Pure, with at most one diagnostic per category on each line.
 * Host adapters and the guard's own fixtures live outside the shared surface.
 */
export function findings(path, text) {
  if (!/^(?:README\.md$|plugin\.json$|(?:skills|rules|evals|docs)\/)/.test(path)
      || path.startsWith("docs/hosts/")) return [];
  const errors = [];
  for (const [index, line] of text.split("\n").entries()) {
    for (const [category, pattern] of checks) {
      const match = line.match(pattern);
      if (match) errors.push(`${path}:${index + 1}: ${category} "${match[0].trim()}" belongs in docs/hosts/`);
    }
  }
  return errors;
}
