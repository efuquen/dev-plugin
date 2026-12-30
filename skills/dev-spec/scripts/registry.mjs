import Ajv from "ajv";
import { parse } from "yaml";
import requirementSchema from "./schemas/requirement.schema.json" with { type: "json" };
import contractSchema from "./schemas/contract.schema.json" with { type: "json" };

const ajv = new Ajv();
const requirement = ajv.compile(requirementSchema);
const contract = ajv.compile(contractSchema);
const groups = ["preconditions", "postconditions", "invariants", "errors"];
const link = (file, label = file) => "[" + label + "](" + file + ")";

function ensure(condition, message) {
  if (!condition) throw Error(message);
}

function record(file, source, kind) {
  const isReq = kind === "requirements";
  const check = isReq ? requirement : contract;
  let data = source;
  let outcome;
  if (isReq) {
    const parts = source.split(/^---\s*$/m);
    ensure(
      parts.length >= 3 && !parts[0].trim(),
      file + ": missing YAML front matter",
    );
    outcome = parts
      .slice(2)
      .join("---")
      .replace(/^#{1,6}\s.*$/gm, "")
      .trim();
    ensure(outcome, file + ": missing outcome");
    data = parts[1];
  }
  const value = parse(data, { maxAliasCount: 0 });
  ensure(check(value), file + ": " + ajv.errorsText(check.errors));
  ensure(
    file.endsWith("/" + value.id + (isReq ? ".md" : ".yaml")),
    file + ": filename must match ID",
  );
  if (["deprecated", "retired"].includes(value.status))
    ensure(
      value.rationale || value.replacement,
      file + ": missing rationale or replacement",
    );
  return {
    ...value,
    outcome,
    file,
    links: [],
    implementations: [],
    checks: [],
    clauses: [],
    gaps: [],
  };
}

function references(records, item) {
  for (const id of [
    item.replacement,
    ...(item.dependencies ?? []),
    ...(item.related ?? []),
    ...(item.requirements ?? []),
  ].filter(Boolean)) {
    ensure(records.has(id), item.id + ": unknown reference " + id);
    ensure(item.id !== id, id + ": references itself");
  }
  const visited = new Set([item.id]);
  let next = item.replacement;
  while (next) {
    ensure(!visited.has(next), item.id + ": replacement cycle");
    visited.add(next);
    next = records.get(next)?.replacement;
  }
  if (!item.requirements) {
    const covered = new Set(
      item.acceptance.flatMap((scenario) => scenario.covers),
    );
    for (const id of covered)
      ensure(
        Object.hasOwn(item.obligations, id),
        item.id + ": unknown obligation " + id,
      );
    for (const id of Object.keys(item.obligations))
      ensure(covered.has(id), item.id + ": uncovered obligation " + id);
    ensure(
      !["approved", "active"].includes(item.status) ||
        !item.open_decisions.length,
      item.id + ": resolve open decisions before approval",
    );
    return;
  }
  for (const id of item.requirements) {
    const req = records.get(id);
    ensure(
      item.status !== "active" || req.status === "active",
      item.id + ": inactive requirement " + id,
    );
    req.links.push(item);
  }
  for (const group of groups)
    for (const { id } of item[group]) {
      ensure(!item.clauses.includes(id), item.id + ": duplicate clause " + id);
      item.clauses.push(id);
    }
  const traced = new Set();
  for (const [key, clauses] of Object.entries(item.traces)) {
    const [req, obligation] = key.split("/");
    ensure(
      item.requirements.includes(req),
      item.id + ": undeclared requirement " + req,
    );
    ensure(
      Object.hasOwn(records.get(req).obligations, obligation),
      item.id + ": unknown obligation " + key,
    );
    for (const id of clauses)
      ensure(item.clauses.includes(id), item.id + ": unknown clause " + id);
    traced.add(req);
  }
  for (const id of item.requirements)
    ensure(traced.has(id), item.id + ": missing trace for " + id);
}

function annotations(records, file, source) {
  for (const [i, line] of source.split(/\r?\n/).entries()) {
    const match = line.match(
      /^\s*(?:\/\/\/?|\/\*\*?|\*|#)\s*@(implements|verifies)\b(.*)$/,
    );
    if (!match) continue;
    const where = file + "#L" + (i + 1);
    const impl = match[1] === "implements";
    const raw = match[2].replace(/\*\/\s*$/, "").trim();
    if (impl && /^\{[^}]+\}/.test(raw)) continue;
    const fields = raw.split(/\s+/);
    const [id, clause, ...extra] = fields[0].split("/");
    const method = fields[1];
    ensure(
      !extra.length &&
        (impl ? !clause && fields.length === 1 : clause && fields.length === 2),
      where + ": invalid annotation",
    );
    const item = records.get(id);
    ensure(item?.requirements, where + ": unknown contract " + id);
    if (impl) item.implementations.push(where);
    else {
      ensure(
        item.clauses.includes(clause),
        where + ": unknown clause " + clause,
      );
      ensure(
        contractSchema.properties.verification.properties.required.items.enum.includes(
          method,
        ),
        where + ": unknown method " + method,
      );
      item.checks.push({ clause, method, where });
    }
  }
}

function audit(item) {
  if (!item.requirements) {
    ensure(
      item.links.some((c) => c.status === "active") || item.status !== "active",
      item.id + ": unlinked requirement",
    );
    for (const id of Object.keys(item.obligations)) {
      const mapped = item.links.some(
        (c) =>
          (item.status !== "active" || c.status === "active") &&
          Object.hasOwn(c.traces, item.id + "/" + id),
      );
      if (!mapped) item.gaps.push(id);
    }
    ensure(
      item.status !== "active" || !item.gaps.length,
      item.id + ": unmapped obligations " + item.gaps.join(", "),
    );
    return;
  }
  if (
    item.criticality === "critical" &&
    !item.verification.required.includes("mutation")
  )
    item.gaps.push("mutation requirement");
  if (!item.implementations.length) item.gaps.push("implementation");
  for (const id of item.clauses)
    if (!item.checks.some((c) => c.clause === id)) item.gaps.push(id);
  for (const method of item.verification.required)
    if (!item.checks.some((c) => c.method === method)) item.gaps.push(method);
  ensure(
    item.status !== "active" || !item.gaps.length,
    item.id + ": missing " + item.gaps.join(", "),
  );
}

function report(records) {
  const lines = [
    "# Contract traceability",
    "",
    "Source links only, not execution evidence. Paths are relative to the repository root.",
    "",
  ];
  for (const item of records.values()) {
    lines.push(
      "## " +
        link(item.file, item.id) +
        " — " +
        item.title +
        " (" +
        item.status +
        ")",
      "",
    );
    if (!item.requirements) {
      lines.push(
        "Contracts — " + item.links.map((c) => link(c.file, c.id)).join(", "),
        "",
      );
      lines.push(item.outcome, "", "**Scope** " + item.scope, "");
      for (const definition of item.definitions) lines.push("- " + definition);
      for (const [id, text] of Object.entries(item.obligations)) {
        lines.push("- **" + id + "** " + text);
        for (const scenario of item.acceptance.filter((s) =>
          s.covers.includes(id),
        ))
          lines.push(
            "  - **Given** " +
              scenario.given +
              " **When** " +
              scenario.when +
              " **Then** " +
              scenario.then,
          );
      }
      lines.push(
        "",
        "**Failure and recovery** " + item.failure,
        "",
        "**Outside scope** " + item.non_goals.join(" · "),
        "",
      );
      if (item.dependencies.length)
        lines.push(
          "Dependencies — " +
            item.dependencies
              .map((id) => link(records.get(id).file, id))
              .join(", "),
          "",
        );
      for (const decision of item.open_decisions)
        lines.push("- Open decision — " + decision);
      if (item.gaps.length)
        lines.push("- Unmapped obligations — " + item.gaps.join(", "));
      lines.push("");
      continue;
    }
    lines.push(
      "Requirements — " +
        item.requirements
          .map((id) => link(records.get(id).file, id))
          .join(", "),
      "",
    );
    for (const [key, clauses] of Object.entries(item.traces))
      lines.push("- " + key + " → " + clauses.join(", "));
    for (const file of item.implementations)
      lines.push("- Implementation " + link(file));
    for (const c of item.checks)
      lines.push("- " + c.clause + " · " + c.method + " " + link(c.where));
    if (item.gaps.length)
      lines.push("- Missing links — " + item.gaps.join(", "));
    lines.push("");
  }
  return lines.join("\n").trimEnd();
}

/**
 * Validates specification records and source traceability annotations.
 *
 * @param {Record<string, string>} files - Map of repo-relative paths to UTF-8 file contents.
 * @returns {Map<string, object>} Validated records keyed by ID with forward and reverse links.
 *
 * ### Preconditions
 * - `files` maps POSIX-style repo-relative paths to UTF-8 text.
 *
 * ### Postconditions
 * - Returns validated requirement and contract records in deterministic path order.
 *
 * ### Invariants
 * - Pure: never reads disk, mutates `files`, or infers test execution results.
 *
 * ### Errors
 * - Throws `Error` on the first schema, lifecycle, reference, or annotation violation.
 *
 * ### Effects
 * Pure.
 */
export function validatedRecords(files) {
  const entries = Object.entries(files).sort(([a], [b]) =>
    a.localeCompare(b, "en"),
  );
  const records = new Map();
  for (const [file, source] of entries) {
    const match = file.match(/^specifications\/(contracts|requirements)\//);
    if (!match) continue;
    const item = record(file, source, match[1]);
    ensure(!records.has(item.id), file + ": duplicate ID " + item.id);
    records.set(item.id, item);
  }
  ensure(records.size, "empty registry");
  for (const item of records.values()) references(records, item);
  for (const [file, source] of entries)
    if (!file.startsWith("specifications/")) annotations(records, file, source);
  for (const item of records.values()) audit(item);
  return records;
}

/**
 * Validates specification records and renders deterministic `TRACEABILITY.md` Markdown.
 *
 * @param {Record<string, string>} files - Map of repo-relative paths to UTF-8 file contents.
 * @returns {string} Rendered Markdown traceability index without trailing newline.
 *
 * ### Preconditions
 * - Same as `validatedRecords`.
 *
 * ### Postconditions
 * - Output is deterministic for identical inputs.
 *
 * ### Invariants
 * - Pure: never reads disk or mutates `files`.
 *
 * ### Errors
 * - Same as `validatedRecords`.
 *
 * ### Effects
 * Pure.
 */
export function validate(files) {
  return report(validatedRecords(files));
}
