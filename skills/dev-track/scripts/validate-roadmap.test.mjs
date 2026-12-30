import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { runCli, validateRoadmap } from "./validate-roadmap.mjs";

const CLI_PATH = fileURLToPath(new URL("./validate-roadmap.mjs", import.meta.url));

const VALID_ROADMAP = `# Roadmap

## Delivery order

| Milestone | Outcome | Stage | Tracker |
| :--- | :--- | :--- | :--- |
| [0.1](https://github.com/acme/demo/milestone/1) | Core foundation | Complete | [#1](https://github.com/acme/demo/issues/1) |
| [0.2](https://github.com/acme/demo/milestone/2) | First workflow | Current | [#10](https://github.com/acme/demo/issues/10) |
| [0.2.1](https://github.com/acme/demo/milestone/3) | Patch hardening | Planned | [#15](https://github.com/acme/demo/issues/15) |

## Notes

Extra section ignored.
`;

test("accepts valid roadmap with Tracker or Issue header and dotted patch numbers", () => {
  const rows = validateRoadmap(VALID_ROADMAP);
  assert.equal(rows.length, 3);
  assert.deepEqual(rows[1], {
    number: "0.2",
    id: 2,
    issue: 10,
    state: "Current",
    repo: "acme/demo",
  });

  const issueHeader = VALID_ROADMAP.replace("| Tracker |", "| Issue |").replace(
    "| :--- | :--- | :--- | :--- |",
    "| --- | --- | --- | --- |",
  );
  assert.equal(validateRoadmap(issueHeader, { repo: "acme/demo" }).length, 3);
});

test("rejects malformed tables, wrong order, duplicates, repo mismatch, and bad stage transitions", () => {
  assert.throws(() => validateRoadmap("# Empty"), /Expected one Delivery order section/);
  assert.throws(
    () => validateRoadmap("## Delivery order\n\n| Milestone | Outcome | Stage | Tracker |"),
    /at least one milestone row/,
  );
  assert.throws(
    () => validateRoadmap(VALID_ROADMAP, { repo: "acme/other" }),
    /Inconsistent repository slug/,
  );
  assert.throws(
    () =>
      validateRoadmap(
        VALID_ROADMAP.replace("acme/demo/milestone/3", "acme/other/milestone/3").replace(
          "acme/demo/issues/15",
          "acme/other/issues/15",
        ),
      ),
    /Inconsistent repository slug/,
  );
  assert.throws(
    () => validateRoadmap(VALID_ROADMAP.replace("| [0.2.1]", "| [0.1.5]")),
    /Check delivery order/,
  );
  assert.throws(
    () => validateRoadmap(VALID_ROADMAP.replace("milestone/2", "milestone/1")),
    /Repeated GitHub milestone/,
  );
  assert.throws(
    () => validateRoadmap(VALID_ROADMAP.replace("[#10](https://github.com/acme/demo/issues/10)", "[#1](https://github.com/acme/demo/issues/1)")),
    /Repeated tracking issue/,
  );
  assert.throws(
    () =>
      validateRoadmap(
        VALID_ROADMAP.replace("| Current |", "| Complete |").replace(
          "| Planned |",
          "| Complete |",
        ),
      ),
    /Missing current milestone/,
  );
  assert.throws(
    () => validateRoadmap(VALID_ROADMAP.replace("| Current |", "| Complete |")),
    /Check stage sequence/,
  );
  assert.throws(
    () => validateRoadmap(VALID_ROADMAP.replace("| Planned |", "| Current |")),
    /Check stage sequence/,
  );
});

test("CLI validates file on disk and rejects invalid flags", () => {
  const dir = mkdtempSync(join(tmpdir(), "dev-track-test-"));
  try {
    writeFileSync(join(dir, "ROADMAP.md"), VALID_ROADMAP);
    assert.match(runCli([], { cwd: dir }), /Roadmap valid \(3 milestones; current: 0\.2\)/);
    assert.match(
      runCli(["ROADMAP.md", "--repo", "acme/demo"], { cwd: dir }),
      /Roadmap valid/,
    );
    assert.throws(() => runCli(["--repo"], { cwd: dir }), /Missing value/);
    assert.throws(() => runCli(["--bad"], { cwd: dir }), /Usage:/);
    assert.throws(() => runCli(["a.md", "b.md"], { cwd: dir }), /Unexpected extra argument/);

    const ok = spawnSync(process.execPath, [CLI_PATH], { cwd: dir, encoding: "utf8" });
    assert.equal(ok.status, 0);
    assert.match(ok.stdout, /Roadmap valid/);

    const fail = spawnSync(process.execPath, [CLI_PATH, "--bad"], { cwd: dir, encoding: "utf8" });
    assert.equal(fail.status, 1);
    assert.match(fail.stderr, /Usage:/);

    const spaceDir = join(dir, "space dir");
    mkdirSync(spaceDir);
    const spacedScript = join(spaceDir, "validate-roadmap.mjs");
    copyFileSync(CLI_PATH, spacedScript);
    const missingFromSpaceDir = spawnSync(process.execPath, [spacedScript], {
      cwd: spaceDir,
      encoding: "utf8",
    });
    assert.equal(missingFromSpaceDir.status, 1);
    assert.match(missingFromSpaceDir.stderr, /ENOENT/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
