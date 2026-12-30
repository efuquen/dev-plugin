import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { collectFiles, runCli } from "./cli.mjs";
import { validate, validatedRecords } from "./registry.mjs";

function makeReq(overrides = {}) {
  const status = overrides.status ?? "active";
  const id = overrides.id ?? "REQ-AUTH-001";
  const extra = [
    overrides.rationale ? `rationale: "${overrides.rationale}"` : "",
    overrides.replacement ? `replacement: ${overrides.replacement}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  const openDecisions = overrides.open_decisions ?? "[]";
  const dependencies = overrides.dependencies ?? "[]";
  const acceptance =
    overrides.acceptance ??
    `  - covers: [B-01]\n    given: "An active account."\n    when: "Caller requests token with ttl=900."\n    then: "Signed token is returned."`;
  const obligations =
    overrides.obligations ?? `  B-01: "Issue signed token within TTL bounds."`;
  const body = overrides.body ?? "# Issue token\n\nCallers receive a bounded token.";

  return `---
id: ${id}
version: 1
title: "Issue bounded session tokens"
status: ${status}
scope: "Session token issuance."
definitions:
  - "Active account is not suspended."
obligations:
${obligations}
acceptance:
${acceptance}
failure: "Return actionable error without mutating sessions."
non_goals:
  - "Token refresh"
dependencies: ${dependencies}
open_decisions: ${openDecisions}
${extra}
---

${body}
`;
}

function makeContract(overrides = {}) {
  const id = overrides.id ?? "AUTH-TOKEN-001";
  const status = overrides.status ?? "active";
  const criticality = overrides.criticality ?? "normal";
  const required = overrides.required ?? "[unit]";
  const requirements = overrides.requirements ?? "[REQ-AUTH-001]";
  const traces = overrides.traces ?? "  REQ-AUTH-001/B-01: [POST-01]";
  const extra = [
    overrides.rationale ? `rationale: "${overrides.rationale}"` : "",
    overrides.replacement ? `replacement: ${overrides.replacement}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return `id: ${id}
version: 1
title: Issue session token
status: ${status}
domain: auth
criticality: ${criticality}
requirements: ${requirements}
traces:
${traces}
description: Issue a signed session token.
preconditions: []
postconditions:
  - id: POST-01
    description: Signed token verifies until expires_at.
invariants: []
errors: []
side_effects: []
related: []
verification:
  required: ${required}
${extra}
`;
}

test("valid active requirement and contract render deterministic traceability markdown", () => {
  const files = {
    "specifications/requirements/auth/REQ-AUTH-001.md": makeReq(),
    "specifications/contracts/auth/AUTH-TOKEN-001.yaml": makeContract(),
    "src/auth.rs": "// @implements AUTH-TOKEN-001\npub fn issue() {}\n",
    "tests/auth.rs": "// @verifies AUTH-TOKEN-001/POST-01 unit\nfn test_issue() {}\n",
  };

  const md = validate(files);
  assert.match(md, /# Contract traceability/);
  assert.match(md, /## \[REQ-AUTH-001\]\(specifications\/requirements\/auth\/REQ-AUTH-001\.md\)/);
  assert.match(md, /Implementation \[src\/auth\.rs#L1\]\(src\/auth\.rs#L1\)/);
  assert.match(md, /POST-01 · unit \[tests\/auth\.rs#L1\]\(tests\/auth\.rs#L1\)/);

  const records = validatedRecords(files);
  assert.equal(records.size, 2);
});

test("LF and CRLF source fixtures produce identical traceability links", () => {
  const lf = validate({
    "specifications/requirements/auth/REQ-AUTH-001.md": makeReq(),
    "specifications/contracts/auth/AUTH-TOKEN-001.yaml": makeContract(),
    "src/auth.rs": "// @implements AUTH-TOKEN-001\npub fn issue() {}\n",
    "tests/auth.rs": "// @verifies AUTH-TOKEN-001/POST-01 unit\nfn test_issue() {}\n",
  });
  const crlf = validate({
    "specifications/requirements/auth/REQ-AUTH-001.md": makeReq(),
    "specifications/contracts/auth/AUTH-TOKEN-001.yaml": makeContract(),
    "src/auth.rs": "// @implements AUTH-TOKEN-001\r\npub fn issue() {}\r\n",
    "tests/auth.rs": "// @verifies AUTH-TOKEN-001/POST-01 unit\r\nfn test_issue() {}\r\n",
  });
  assert.equal(crlf, lf);
});

test("ignores JSDoc @implements type expressions while rejecting unknown contracts", () => {
  const md = validate({
    "specifications/requirements/auth/REQ-AUTH-001.md": makeReq(),
    "specifications/contracts/auth/AUTH-TOKEN-001.yaml": makeContract(),
    "src/auth.js": [
      "/**",
      " * @implements {EventListenerObject}",
      " */",
      "// @implements AUTH-TOKEN-001",
      "export class Handler {}",
    ].join("\n"),
    "tests/auth.js": "// @verifies AUTH-TOKEN-001/POST-01 unit\n",
  });
  assert.match(md, /Implementation \[src\/auth\.js#L4\]\(src\/auth\.js#L4\)/);

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq(),
        "specifications/contracts/auth/AUTH-TOKEN-001.yaml": makeContract(),
        "src/bad.js": "// @implements UNKNOWN-001\n",
        "tests/auth.js": "// @verifies AUTH-TOKEN-001/POST-01 unit\n",
      }),
    /unknown contract UNKNOWN-001/,
  );
});

test("supports draft gaps, open decisions, dependencies, and deprecated records", () => {
  const files = {
    "specifications/requirements/auth/REQ-AUTH-001.md": makeReq({
      status: "deprecated",
      rationale: "Superseded by REQ-AUTH-002",
      replacement: "REQ-AUTH-002",
    }),
    "specifications/requirements/auth/REQ-AUTH-002.md": makeReq({
      id: "REQ-AUTH-002",
      status: "draft",
      dependencies: "[REQ-AUTH-001]",
      open_decisions: '["Choose key rotation window"]',
      obligations:
        '  B-01: "Issue signed token."\n  B-02: "Reject expired keys."',
      acceptance:
        '  - covers: [B-01, B-02]\n    given: "Setup"\n    when: "Action"\n    then: "Outcome"',
    }),
    "specifications/contracts/auth/AUTH-TOKEN-001.yaml": makeContract({
      status: "draft",
      criticality: "critical",
      requirements: "[REQ-AUTH-002]",
      traces: "  REQ-AUTH-002/B-01: [POST-01]",
    }),
  };

  const md = validate(files);
  assert.match(md, /Dependencies — \[REQ-AUTH-001\]/);
  assert.match(md, /Open decision — Choose key rotation window/);
  assert.match(md, /Unmapped obligations — B-02/);
  assert.match(md, /Missing links — mutation requirement, implementation, POST-01, unit/);
});

test("rejects malformed registries, lifecycle errors, cycles, and bad annotations", () => {
  assert.throws(() => validate({}), /empty registry/);

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": "no front matter",
      }),
    /missing YAML front matter/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq({
          body: "# Only Heading",
        }),
      }),
    /missing outcome/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/WRONG.md": makeReq(),
      }),
    /filename must match ID/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq({
          status: "retired",
        }),
      }),
    /missing rationale or replacement/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq({
          status: "approved",
          open_decisions: '["Still undecided"]',
        }),
      }),
    /resolve open decisions before approval/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq({
          dependencies: "[REQ-AUTH-001]",
        }),
      }),
    /references itself/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq({
          status: "deprecated",
          replacement: "REQ-AUTH-002",
        }),
        "specifications/requirements/auth/REQ-AUTH-002.md": makeReq({
          id: "REQ-AUTH-002",
          status: "deprecated",
          replacement: "REQ-AUTH-001",
        }),
      }),
    /replacement cycle/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq({
          acceptance:
            '  - covers: [B-99]\n    given: "A"\n    when: "B"\n    then: "C"',
        }),
      }),
    /unknown obligation B-99/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq({
          obligations: '  B-01: "One"\n  B-02: "Two"',
        }),
      }),
    /uncovered obligation B-02/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq({
          status: "draft",
        }),
        "specifications/contracts/auth/AUTH-TOKEN-001.yaml": makeContract({
          status: "active",
        }),
      }),
    /inactive requirement REQ-AUTH-001/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq(),
        "specifications/contracts/auth/AUTH-TOKEN-001.yaml": makeContract({
          traces: "  REQ-AUTH-001/B-01: [POST-99]",
        }),
      }),
    /unknown clause POST-99/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq(),
        "specifications/contracts/auth/AUTH-TOKEN-001.yaml": makeContract(),
        "src/bad.py": "# @implements AUTH-TOKEN-001 extra\n",
      }),
    /invalid annotation/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq(),
        "specifications/contracts/auth/AUTH-TOKEN-001.yaml": makeContract(),
        "src/bad.go": "// @verifies AUTH-TOKEN-001/POST-01 bogus\n",
      }),
    /unknown method bogus/,
  );

  assert.throws(
    () =>
      validate({
        "specifications/requirements/auth/REQ-AUTH-001.md": makeReq(),
        "specifications/contracts/auth/AUTH-TOKEN-001.yaml": makeContract(),
      }),
    /missing implementation/,
  );
});

test("CLI scans temp repo, supports --report, --check-report, --records, and errors", () => {
  const dir = mkdtempSync(join(tmpdir(), "dev-spec-test-"));
  try {
    mkdirSync(join(dir, "specifications/requirements/auth"), { recursive: true });
    mkdirSync(join(dir, "specifications/contracts/auth"), { recursive: true });
    mkdirSync(join(dir, "specifications/templates"), { recursive: true });
    mkdirSync(join(dir, "src"), { recursive: true });
    mkdirSync(join(dir, "node_modules/ignored"), { recursive: true });

    writeFileSync(join(dir, "specifications/requirements/auth/REQ-AUTH-001.md"), makeReq());
    writeFileSync(join(dir, "specifications/contracts/auth/AUTH-TOKEN-001.yaml"), makeContract());
    writeFileSync(join(dir, "specifications/templates/ignored.md"), "ignored");
    writeFileSync(join(dir, "node_modules/ignored/bad.js"), "// @implements BAD-001\n");
    writeFileSync(
      join(dir, "src/auth.ts"),
      "/** @implements AUTH-TOKEN-001 */\n// @verifies AUTH-TOKEN-001/POST-01 unit\n",
    );

    const collected = collectFiles(dir);
    assert.ok(collected["src/auth.ts"]);
    assert.equal(collected["node_modules/ignored/bad.js"], undefined);
    assert.equal(collected["specifications/templates/ignored.md"], undefined);

    assert.match(runCli(["--root", dir]), /Registry valid/);
    const report = runCli(["--root", dir, "--report"]);
    assert.match(report, /AUTH-TOKEN-001/);

    assert.match(
      runCli(["--root", dir, "--check-report"], {
        stdin: Buffer.from(report + "\n"),
      }),
      /up to date/,
    );
    assert.throws(
      () =>
        runCli(["--root", dir, "--check-report"], {
          stdin: Buffer.from("stale\n"),
        }),
      /TRACEABILITY\.md is stale/,
    );

    const records = JSON.parse(runCli(["--root", dir, "--records"]));
    assert.equal(records.length, 2);

    assert.throws(() => runCli(["--root"]), /Missing value/);
    assert.throws(() => runCli(["--report", "--records"]), /at most one/);
    assert.throws(() => runCli(["--unknown"]), /Usage:/);
    assert.throws(() => runCli(["--root", join(dir, "missing")]), /not found/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
