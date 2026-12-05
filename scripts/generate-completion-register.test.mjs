import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const generator = resolve(root, "scripts/generate-completion-register.mjs");
const registerPath = resolve(root, "docs/execution/MASTER_TASK_REGISTER.json");
const trackerPath = resolve(root, "docs/execution/WORKFLOW_ACCEPTANCE_TRACKER.md");

describe("master completion register generator", () => {
  it("reconciles all canonical screens, workflows and acceptance scenarios without promoting acceptance", async () => {
    execFileSync(process.execPath, [generator], { cwd: root, stdio: "pipe" });
    const register = JSON.parse(await readFile(registerPath, "utf8"));
    const tracker = await readFile(trackerPath, "utf8");

    expect(register.totals).toMatchObject({
      canonicalScreens: 178,
      recordedFunctionalPaths: 58,
      routeOnlyOrRestrictionEvidence: 12,
      workflows: 15,
      acceptanceScenarios: 40,
      trackedDefectsAndReleaseTasks: 12,
    });
    expect(new Set(register.screens.map((screen) => screen.id)).size).toBe(178);
    expect(register.workflows.map((workflow) => workflow.id)).toEqual(
      Array.from({ length: 15 }, (_, index) => `WF${String(index + 1).padStart(2, "0")}`),
    );
    expect(register.acceptanceScenarios.map((scenario) => scenario.id)).toEqual(
      Array.from({ length: 40 }, (_, index) => `ACC-${String(index + 1).padStart(3, "0")}`),
    );
    const allScreenIds = new Set(register.screens.map((screen) => screen.id));
    expect(register.workflows.every((workflow) => workflow.relatedScreenIds.every((id) => allScreenIds.has(id)))).toBe(true);
    expect(register.acceptanceScenarios.every((scenario) => scenario.relatedScreenIds.every((id) => allScreenIds.has(id)))).toBe(true);
    expect(register.trackedDefectsAndReleaseTasks.map((task) => task.id)).toContain("REC-01");
    expect(register.screens.every((screen) => screen.ownerQaAcceptance.includes("Pending"))).toBe(true);
    expect(register.screens.every((screen) => screen.implementation.includes("Partially implemented") || screen.implementation.includes("Blocked by external decision"))).toBe(true);
    expect(register.screens.find((screen) => screen.id === "W001")).toMatchObject({
      functionalEvidenceUrl: "https://github.com/vaishnavsawant1994-stack/Rudra-Health-Care-Centre/actions/runs/47498593756",
      functionalEvidenceCommit: "ef9852843ac9682045fbe2d2424edadc38ac7655",
    });
    expect(tracker).toContain("WF15");
    expect(tracker).toContain("ACC-040");
    expect(tracker).toContain("NOT_ASSESSED");
  });
});
