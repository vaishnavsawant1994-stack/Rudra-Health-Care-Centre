import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const csvPath = resolve(root, "docs/SCREEN_IMPLEMENTATION_MATRIX.csv");
const specPath = resolve(root, "docs/SCREEN_SPEC_178.md");
const evidencePath = resolve(root, "docs/SCREEN_FUNCTIONAL_EVIDENCE.json");
const outDir = resolve(root, "docs/execution");

function parseCsv(source) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field.replace(/\r$/, ""));
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
      field = "";
    } else field += char;
  }
  if (field || row.length) {
    row.push(field.replace(/\r$/, ""));
    if (row.some((value) => value !== "")) rows.push(row);
  }
  if (quoted) throw new Error("Unterminated CSV quoted field");
  const [headers, ...records] = rows;
  return records.map((values) => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""])));
}

function parseWorkflows(spec) {
  const section = spec.split("## F. Fifteen end-to-end workflows with touchpoints")[1]?.split("## G.")[0];
  if (!section) throw new Error("Could not locate workflow section F in SCREEN_SPEC_178.md");
  const lines = section.split(/\r?\n/);
  const result = [];
  for (let index = 0; index < lines.length; index += 1) {
    const heading = lines[index].match(/^###\s+(WF\d{2})\s+(.+)$/);
    if (!heading) continue;
    let next = index + 1;
    while (next < lines.length && !lines[next].trim()) next += 1;
    const journeyLine = lines[next]?.match(/^`([^`]+)`\.?\s*(.*)$/);
    const touchpoints = journeyLine?.[1];
    const requirement = journeyLine?.[2]?.trim();
    if (!touchpoints || !requirement) throw new Error(`Incomplete workflow specification near ${heading[1]}`);
    result.push({
      id: heading[1],
      title: heading[2].replace(/^—\s*/, "").trim(),
      touchpoints: touchpoints.trim(),
      requirement,
      status: "NOT_ASSESSED",
      evidence: "Existing screen-level evidence must be mapped to every workflow assertion before promotion.",
    });
  }
  return result;
}

function parseScenarios(spec) {
  const section = spec.split("## H. Screen and workflow acceptance test catalogue")[1]?.split("## I.")[0];
  if (!section) throw new Error("Could not locate acceptance catalogue H in SCREEN_SPEC_178.md");
  return [...section.matchAll(/^\| (ACC-\d{3}) \| ([^|]+) \| ([^|]+) \|\s*$/gm)].map((match) => ({
    id: match[1],
    description: match[2].trim(),
    expectedEvidence: match[3].trim(),
    status: "NOT_ASSESSED",
    existingCoverage: "Screen-level historical evidence may apply; scenario-level assertion mapping is not yet recorded.",
    missingCoverage: "Map existing evidence to each expected assertion, then test only uncovered behavior.",
    environment: "Historical CI evidence / isolated synthetic CI; exact scenario environment pending reconciliation.",
    lastTestedCommit: null,
    result: "Not assessed against all scenario criteria.",
    evidenceLink: null,
    externalBlockers: "See the relevant screen's external or policy blockers in the canonical implementation matrix.",
  }));
}

function mdCell(value) {
  return String(value ?? "").replaceAll("|", "\\|").replaceAll("\n", " ");
}

const [csv, spec, evidenceText] = await Promise.all([
  readFile(csvPath, "utf8"),
  readFile(specPath, "utf8"),
  readFile(evidencePath, "utf8"),
]);
const matrix = parseCsv(csv);
const evidence = JSON.parse(evidenceText);
const evidenceById = new Map(evidence.screens.map((item) => [item.id, item]));
const screens = matrix.map((row) => {
  const id = row.ID;
  if (!/^(W|P|R|F|L|B|C|A|M|O|S)\d{3}$/.test(id)) throw new Error(`Unexpected screen ID: ${id}`);
  const proof = evidenceById.get(id);
  return {
    id,
    phase: row["Experience group"],
    name: row["Target screen"],
    route: row["Target route"],
    implementation: row["Implementation status (evidence-based)"],
    acceptance: row["Acceptance status"],
    functionalEvidenceStatus: proof?.status ?? "NO_SCREEN_SPECIFIC_FUNCTIONAL_PATH_RECORDED",
    functionalEvidence: proof?.evidence ?? null,
    functionalEvidenceLimitations: proof?.limitations ?? "No screen-specific browser evidence is recorded in the consolidated ledger.",
    visualReferenceStatus: row["Visual reference status"],
    frontendEvidenceStatus: row["Frontend evidence status"],
    backendEvidenceStatus: row["Backend/API evidence status"],
    databaseEvidenceStatus: row["Database contract evidence status"],
    authorizationEvidenceStatus: row["RBAC/privacy evidence status"],
    automatedEvidenceStatus: row["Automated QA evidence status"],
    responsiveAccessibilityStatus: row["Accessibility/responsive status"],
    ownerQaAcceptance: row["Final Owner/QA acceptance"],
    deploymentReadiness: row["Deployment readiness"],
    externalBlockers: row["External or policy blockers"],
  };
});
const workflows = parseWorkflows(spec);
const scenarios = parseScenarios(spec);
if (screens.length !== 178) throw new Error(`Expected 178 canonical screens, found ${screens.length}`);
if (workflows.length !== 15) throw new Error(`Expected 15 workflows, found ${workflows.length}`);
if (scenarios.length !== 40) throw new Error(`Expected 40 acceptance scenarios, found ${scenarios.length}`);
if (new Set(screens.map((screen) => screen.id)).size !== 178) throw new Error("Duplicate screen IDs in the canonical matrix");

const register = {
  schemaVersion: 1,
  sourceOfTruth: ["docs/SCREEN_SPEC_178.md", "docs/SCREEN_IMPLEMENTATION_MATRIX.csv", "docs/SCREEN_FUNCTIONAL_EVIDENCE.json"],
  rules: [
    "Functional-path evidence is not technical completion.",
    "Technical completion, visual/accessibility review and Owner/QA acceptance remain separate dimensions.",
    "This generator does not promote implementation or manual acceptance status.",
  ],
  totals: {
    canonicalScreens: screens.length,
    recordedFunctionalPaths: evidence.screens.filter((item) => item.status === "FUNCTIONAL_PATH_VERIFIED").length,
    routeOnlyOrRestrictionEvidence: evidence.screens.filter((item) => item.status !== "FUNCTIONAL_PATH_VERIFIED").length,
    workflows: workflows.length,
    acceptanceScenarios: scenarios.length,
  },
  screens,
  workflows,
  acceptanceScenarios: scenarios,
};

const workflowRows = workflows.map((item) => `| ${item.id} | ${mdCell(item.title)} | ${mdCell(item.touchpoints)} | NOT_ASSESSED | Existing evidence must be reconciled to every workflow assertion before retest. | ${mdCell(item.requirement)} |`);
const scenarioRows = scenarios.map((item) => `| ${item.id} | ${mdCell(item.description)} | ${mdCell(item.expectedEvidence)} | NOT_ASSESSED | Existing screen-level evidence not yet mapped to all criteria; test uncovered assertions only. | Pending reconciliation | No screen-specific blocker mapping yet. |`);
const workflowMarkdown = `# Workflow and acceptance scenario tracker\n\nGenerated from \`docs/SCREEN_SPEC_178.md\`, \`docs/SCREEN_FUNCTIONAL_EVIDENCE.json\` and the canonical screen matrix. The generator never promotes completion or approval.\n\nStatus meanings: \`NOT_ASSESSED\` means scenario-level assertions have not been reconciled; it does not mean the product behavior is known to fail. Map historical evidence first and run only uncovered tests.\n\n## End-to-end workflows (15)\n\n| ID | Workflow | Canonical touchpoints | Status | Existing evidence / next action | Key expectation |\n|---|---|---|---|---|---|\n${workflowRows.join("\n")}\n\n## Acceptance scenarios (40)\n\n| ID | Scenario | Required evidence | Status | Existing coverage / gap | Last tested commit | External blocker |\n|---|---|---|---|---|---|---|\n${scenarioRows.join("\n")}\n`;

await mkdir(outDir, { recursive: true });
await Promise.all([
  writeFile(resolve(outDir, "MASTER_TASK_REGISTER.json"), `${JSON.stringify(register, null, 2)}\n`, "utf8"),
  writeFile(resolve(outDir, "WORKFLOW_ACCEPTANCE_TRACKER.md"), workflowMarkdown, "utf8"),
]);
process.stdout.write(`Generated register for ${screens.length} screens, ${workflows.length} workflows and ${scenarios.length} acceptance scenarios.\n`);
