import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { validate, validatedRecords } from "./registry.mjs";

const IGNORED_DIRS = new Set([
  "node_modules",
  "target",
  "dist",
  "build",
  "coverage",
  "test-results",
  "playwright-report",
  "vendor",
  "__pycache__",
  "venv",
]);

const SOURCE_FILE_RE =
  /\.(?:rs|[cm]?[jt]sx?|astro|py|go|rb|java|kt|swift|c|cc|cpp|h|hpp)$/;

/**
 * Collects specification and source files from a repository root.
 *
 * @param {string} rootDir - Absolute or relative path to the target repository root.
 * @returns {Record<string, string>} Map of POSIX repo-relative paths to UTF-8 contents.
 *
 * ### Preconditions
 * - `rootDir` points to an existing readable directory.
 *
 * ### Postconditions
 * - Includes files under `specifications/requirements` and `specifications/contracts`
 *   plus matching source files elsewhere while skipping build/vendor/dot directories.
 *
 * ### Invariants
 * - Read-only; never modifies files on disk.
 *
 * ### Errors
 * - Throws filesystem errors if `rootDir` does not exist or is unreadable.
 *
 * ### Effects
 * Reads directory entries and UTF-8 source files under `rootDir`.
 */
export function collectFiles(rootDir) {
  const absRoot = resolve(rootDir);
  const files = {};

  function scan(relDir) {
    const dir = relDir ? join(absRoot, relDir) : absRoot;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".") || IGNORED_DIRS.has(entry.name)) continue;
      const relPath = relDir ? relDir + "/" + entry.name : entry.name;
      if (entry.isDirectory()) {
        if (
          relDir === "specifications" &&
          entry.name !== "requirements" &&
          entry.name !== "contracts"
        )
          continue;
        scan(relPath);
      } else if (
        entry.isFile() &&
        (relPath.startsWith("specifications/requirements/") ||
          relPath.startsWith("specifications/contracts/") ||
          (!relPath.startsWith("specifications/") && SOURCE_FILE_RE.test(relPath)))
      ) {
        files[relPath] = readFileSync(join(absRoot, relPath), "utf8");
      }
    }
  }

  scan("");
  return files;
}

/**
 * Parses CLI arguments and executes the validator against a target repository.
 *
 * @param {string[]} argv - Command-line arguments (excluding node and script path).
 * @param {{ cwd?: string, stdin?: Buffer }} [options] - Optional execution overrides for testing.
 * @returns {string} Output text to write to stdout.
 *
 * ### Preconditions
 * - `argv` contains an optional `--root <dir>` pair and at most one mode flag
 *   (`--records`, `--report`, or `--check-report`).
 *
 * ### Postconditions
 * - Returns JSON for `--records`, Markdown for `--report`, or a confirmation line.
 *
 * ### Invariants
 * - Never writes to disk.
 *
 * ### Errors
 * - Throws `Error` on invalid flags, missing root, validation failures, or stale report.
 *
 * ### Effects
 * Reads repository files and optionally stdin (`--check-report`).
 */
export function runCli(argv, options = {}) {
  let rootDir = options.cwd ?? process.cwd();
  let mode = null;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--root") {
      if (i + 1 >= argv.length) throw Error("Missing value for --root");
      rootDir = argv[++i];
    } else if (["--records", "--report", "--check-report"].includes(arg)) {
      if (mode) throw Error("Specify at most one mode flag");
      mode = arg;
    } else {
      throw Error(
        "Usage: node cli.cjs [--root <dir>] [--records | --report | --check-report < TRACEABILITY.md]",
      );
    }
  }

  if (!existsSync(rootDir)) throw Error("Root directory not found: " + rootDir);
  const files = collectFiles(rootDir);

  if (mode === "--records") {
    const records = [...validatedRecords(files).values()];
    return JSON.stringify(
      records.map((item) => ({
        ...item,
        links: item.links.map((c) => c.id),
      })),
    );
  }

  const markdown = validate(files);
  if (mode === "--check-report") {
    const input = options.stdin ?? readFileSync(0);
    if (!input.equals(Buffer.from(markdown + "\n")))
      throw Error("TRACEABILITY.md is stale. Regenerate it with --report.");
    return "TRACEABILITY.md is up to date.";
  }

  return mode === "--report"
    ? markdown
    : "Registry valid. Source links checked. No verification results inferred.";
}
