import assert from "node:assert/strict";
import { readFileSync, realpathSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROW_RE =
  /^\| \[(\d+(?:\.\d+){1,2})\]\(https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\/milestone\/([1-9]\d*)\) \| ([^|]+) \| (Complete|Current|Planned) \| \[#([1-9]\d*)\]\(https:\/\/github\.com\/\2\/issues\/\6\) \|$/;

/**
 * Validates the four-column delivery table contract in a `ROADMAP.md` file.
 *
 * @param {string} markdown - Full UTF-8 contents of `ROADMAP.md`.
 * @param {{ repo?: string }} [options] - Optional expected `owner/repo` slug.
 * @returns {Array<{ number: string, id: number, issue: number, state: string, repo: string }>}
 *   Ordered milestone mappings parsed from the delivery table.
 *
 * ### Preconditions
 * - `markdown` contains one `## Delivery order` section with a four-column table.
 *
 * ### Postconditions
 * - Returns milestones in strictly increasing dotted numeric order with unique
 *   GitHub milestone IDs, unique issue numbers, consistent `owner/repo` links,
 *   and exactly one `Current` row (preceded only by `Complete`, followed only by `Planned`).
 *
 * ### Invariants
 * - Pure: never fetches GitHub or modifies files.
 *
 * ### Errors
 * - Throws `AssertionError` on the first malformed or inconsistent row.
 *
 * ### Effects
 * Pure.
 */
export function validateRoadmap(markdown, options = {}) {
  const parts = markdown.split(/^## Delivery order\s*$/m);
  assert.equal(parts.length, 2, "Expected one Delivery order section");

  const tableLines = parts[1]
    .split(/^## /m)[0]
    .trim()
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);
  assert.ok(tableLines.length >= 3, "Expected header, separator, and at least one milestone row");

  const [header, separator, ...rows] = tableLines;
  assert.match(
    header,
    /^\| Milestone \| Outcome \| Stage \| (?:Tracker|Issue) \|$/,
    "Expected four-column header: | Milestone | Outcome | Stage | Tracker | (or Issue)",
  );
  assert.match(
    separator,
    /^\| (?::?---+:? \| ){3}:?---+:? \|$/,
    "Malformed Markdown table separator",
  );

  const result = [];
  const milestones = new Set();
  const issues = new Set();
  let expectedRepo = options.repo ?? null;
  let previous = "";
  let current = false;

  for (const row of rows) {
    const match = ROW_RE.exec(row);
    assert.ok(match, "Malformed milestone or tracking link: " + row);
    const [, number, repo, id, outcome, state, issue] = match;
    if (expectedRepo) {
      assert.equal(repo, expectedRepo, "Inconsistent repository slug: " + repo);
    } else {
      expectedRepo = repo;
    }
    assert.ok(outcome.trim(), "Missing outcome");
    assert.ok(
      previous.localeCompare(number, "en", { numeric: true }) < 0,
      "Check delivery order: " + number,
    );
    assert.ok(!milestones.has(id), "Repeated GitHub milestone: " + id);
    assert.ok(!issues.has(issue), "Repeated tracking issue: #" + issue);
    assert.ok(
      current ? state === "Planned" : state !== "Planned",
      "Check stage sequence at milestone " + number,
    );
    current ||= state === "Current";
    result.push({ number, id: Number(id), issue: Number(issue), state, repo });
    previous = number;
    milestones.add(id);
    issues.add(issue);
  }

  assert.ok(current, "Missing current milestone");
  return result;
}

/**
 * Parses CLI flags and validates a `ROADMAP.md` file on disk.
 *
 * @param {string[]} argv - CLI arguments (`[path] [--repo owner/repo]`).
 * @param {{ cwd?: string }} [options] - Optional working directory override.
 * @returns {string} Confirmation summary line.
 *
 * ### Preconditions
 * - Target roadmap file exists and is readable UTF-8 Markdown.
 *
 * ### Postconditions
 * - Returns a summary string including the milestone count and current milestone number.
 *
 * ### Invariants
 * - Read-only; never contacts GitHub or edits files.
 *
 * ### Errors
 * - Throws on invalid CLI flags, unreadable file, or roadmap contract violations.
 *
 * ### Effects
 * Reads the target `ROADMAP.md` file from disk.
 */
export function runCli(argv, options = {}) {
  let filePath = "ROADMAP.md";
  let repo;
  let positionalSeen = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--repo") {
      if (i + 1 >= argv.length) throw Error("Missing value for --repo");
      repo = argv[++i];
    } else if (arg.startsWith("-")) {
      throw Error("Usage: node validate-roadmap.mjs [path/to/ROADMAP.md] [--repo owner/repo]");
    } else if (!positionalSeen) {
      filePath = arg;
      positionalSeen = true;
    } else {
      throw Error("Unexpected extra argument: " + arg);
    }
  }

  const absPath = resolve(options.cwd ?? process.cwd(), filePath);
  const rows = validateRoadmap(readFileSync(absPath, "utf8"), { repo });
  const active = rows.find((r) => r.state === "Current");
  return `Roadmap valid (${rows.length} milestones; current: ${active.number}).`;
}

/* c8 ignore start */
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  try {
    console.log(runCli(process.argv.slice(2)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
/* c8 ignore stop */
