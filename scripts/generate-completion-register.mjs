import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const csvPath = resolve(root, "docs/SCREEN_IMPLEMENTATION_MATRIX.csv");
const specPath = resolve(root, "docs/SCREEN_SPEC_178.md");
const evidencePath = resolve(root, "docs/SCREEN_FUNCTIONAL_EVIDENCE.json");
const defectPath = resolve(root, "docs/FINAL_DEFECT_REGISTER.md");
const outDir = resolve(root, "docs/execution");

const scenarioScreenMap = {
  "ACC-001": ["W003", "W004", "W005", "W006"],
  "ACC-002": ["W003", "W004", "W005", "W006", "R009", "S008"],
  "ACC-003": ["W007", "W018", "W019", "W020", "W021", "R013", "R014"],
  "ACC-004": ["W016", "R004", "R002"],
  "ACC-005": ["P003", "P004"],
  "ACC-006": ["R002", "P004", "P009", "L003", "B006"],
  "ACC-007": ["W007", "W008", "W010", "R007", "R009"],
  "ACC-008": ["B002", "B003", "R017"],
  "ACC-009": ["W003", "W005", "R016", "S008"],
  "ACC-010": ["W007", "B005", "B006"],
  "ACC-011": ["F004", "F006", "F007", "F008", "F010"],
  "ACC-012": ["F015", "F001", "F002"],
  "ACC-013": ["F011", "L003", "L006"],
  "ACC-014": ["L004", "L010", "F002", "F008"],
  "ACC-015": ["L009", "L011", "L016"],
  "ACC-016": ["L009", "L016"],
  "ACC-017": ["L012", "L008"],
  "ACC-018": ["L012", "L009", "L016", "A013"],
  "ACC-019": ["L013", "L014", "L015", "P009"],
  "ACC-020": ["P009", "L014", "A004"],
  "ACC-021": ["P009", "A013", "A010"],
  "ACC-022": ["B002", "B004", "B005", "B006", "P010"],
  "ACC-023": ["B007", "B006", "B015", "O006"],
  "ACC-024": ["B009", "B006"],
  "ACC-025": ["C009", "C008", "B012"],
  "ACC-026": ["M003", "M006", "M007"],
  "ACC-027": ["M003", "M005", "M006", "M007"],
  "ACC-028": ["M012", "M013", "O006"],
  "ACC-029": ["A002", "A010", "A013"],
  "ACC-030": ["A001", "A004", "A005"],
  "ACC-031": ["A001", "A009", "L017", "P009"],
  "ACC-032": ["S006", "S007", "L012", "W007", "R013"],
  "ACC-033": ["F012", "O006", "O007"],
  "ACC-034": ["R018", "O005", "F014"],
  "ACC-035": ["O016", "S012"],
  "ACC-036": ["L017", "A009", "O006"],
  "ACC-037": ["P005", "L016", "R006"],
  "ACC-038": ["A002", "A003", "A010", "A013"],
  "ACC-039": ["M004", "M006", "W023", "W024"],
  "ACC-040": [],
};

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

function parseWorkflows(spec, evidenceById) {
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
    const screenIds = [...new Set(touchpoints.match(/\b(?:W|P|R|F|L|B|C|A|M|O|S)\d{3}\b/g) ?? [])];
    result.push({
      id: heading[1],
      title: heading[2].replace(/^—\s*/, "").trim(),
      touchpoints: touchpoints.trim(),
      relatedScreenIds: screenIds,
      existingFunctionalEvidenceScreenIds: screenIds.filter((id) => evidenceById.get(id)?.status === "FUNCTIONAL_PATH_VERIFIED"),
      requirement,
      status: "NOT_ASSESSED",
      evidence: "Candidate screen-path evidence is listed separately and must be checked against every workflow assertion before promotion.",
    });
  }
  return result;
}

function parseScenarios(spec, evidenceById) {
  const section = spec.split("## H. Screen and workflow acceptance test catalogue")[1]?.split("## I.")[0];
  if (!section) throw new Error("Could not locate acceptance catalogue H in SCREEN_SPEC_178.md");
  return [...section.matchAll(/^\| (ACC-\d{3}) \| ([^|]+) \| ([^|]+) \|\s*$/gm)].map((match) => {
    const id = match[1];
    const relatedScreenIds = scenarioScreenMap[id];
    if (!relatedScreenIds) throw new Error(`Missing screen mapping for ${id}`);
    return {
    id,
    description: match[2].trim(),
    expectedEvidence: match[3].trim(),
    relatedScreenIds,
    existingFunctionalEvidenceScreenIds: relatedScreenIds.filter((screenId) => evidenceById.get(screenId)?.status === "FUNCTIONAL_PATH_VERIFIED"),
    status: "NOT_ASSESSED",
    existingCoverage: "Related screen IDs are a working crosswalk. Listed prior screen paths are candidate evidence and must be mapped to each scenario assertion.",
    missingCoverage: "Map existing evidence to each expected assertion, then test only uncovered behavior.",
    environment: "Historical CI evidence / isolated synthetic CI; exact scenario environment pending reconciliation.",
    lastTestedCommit: null,
    result: "Not assessed against all scenario criteria.",
    evidenceLink: null,
    externalBlockers: "See the relevant screen's external or policy blockers in the canonical implementation matrix.",
  };
  });
}

function parseDefects(register) {
  return register.split(/\r?\n/).filter((line) => /^\| [A-Z]+-\d+ \|/.test(line)).map((line) => {
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    if (cells.length !== 7) throw new Error(`Malformed defect register row: ${cells[0] ?? "unknown"}`);
    return {
      id: cells[0],
      severityAndCategory: cells[1],
      capability: cells[2],
      observedState: cells[3],
      resolutionEvidence: cells[4],
      status: cells[5],
      ownerAndClosureCriteria: cells[6],
    };
  });
}

function mdCell(value) {
  return String(value ?? "").replaceAll("|", "\\|").replaceAll("\n", " ");
}

const [csv, spec, evidenceText, defectRegisterText] = await Promise.all([
  readFile(csvPath, "utf8"),
  readFile(specPath, "utf8"),
  readFile(evidencePath, "utf8"),
  readFile(defectPath, "utf8"),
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
    functionalEvidenceUrl: proof?.evidenceUrl ?? null,
    functionalEvidenceCommit: proof?.evidenceRecordCommit ?? null,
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
const workflows = parseWorkflows(spec, evidenceById);
const scenarios = parseScenarios(spec, evidenceById);
const tasks = parseDefects(defectRegisterText);
if (Object.keys(scenarioScreenMap).length !== 40) throw new Error("Scenario-to-screen crosswalk must cover ACC-001 through ACC-040");
if (screens.length !== 178) throw new Error(`Expected 178 canonical screens, found ${screens.length}`);
if (workflows.length !== 15) throw new Error(`Expected 15 workflows, found ${workflows.length}`);
if (scenarios.length !== 40) throw new Error(`Expected 40 acceptance scenarios, found ${scenarios.length}`);
if (new Set(screens.map((screen) => screen.id)).size !== 178) throw new Error("Duplicate screen IDs in the canonical matrix");

const register = {
  schemaVersion: 1,
  sourceOfTruth: ["docs/SCREEN_SPEC_178.md", "docs/SCREEN_IMPLEMENTATION_MATRIX.csv", "docs/SCREEN_FUNCTIONAL_EVIDENCE.json", "docs/FINAL_DEFECT_REGISTER.md"],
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
    trackedDefectsAndReleaseTasks: tasks.length,
  },
  screens,
  workflows,
  acceptanceScenarios: scenarios,
  trackedDefectsAndReleaseTasks: tasks,
};

const workflowRows = workflows.map((item) => `| ${item.id} | ${mdCell(item.title)} | ${mdCell(item.touchpoints)} | ${mdCell(item.existingFunctionalEvidenceScreenIds.join(", ") || "None recorded")}; reconcile before reuse | NOT_ASSESSED | ${mdCell(item.requirement)} |`);
const scenarioRows = scenarios.map((item) => `| ${item.id} | ${mdCell(item.description)} | ${mdCell(item.relatedScreenIds.join(", ") || "All screens") } | ${mdCell(item.existingFunctionalEvidenceScreenIds.join(", ") || "None recorded")}; assertions not yet mapped | NOT_ASSESSED | ${mdCell(item.expectedEvidence)} | Pending reconciliation | Resolve via canonical matrix |`);
const workflowMarkdown = `# Workflow and acceptance scenario tracker\n\nGenerated from \`docs/SCREEN_SPEC_178.md\`, \`docs/SCREEN_FUNCTIONAL_EVIDENCE.json\` and the canonical screen matrix. Scenario-to-screen mappings are an engineering crosswalk; review them against the source requirements. The generator never promotes completion or approval.\n\nStatus meanings: \`NOT_ASSESSED\` means the scenario-level assertions have not been reconciled to existing browser/API/database evidence. It does not mean the behavior is known to fail. The evidence-screen columns are candidate evidence, not scenario pass claims. Reuse matching evidence and test only uncovered assertions.\n\n## End-to-end workflows (15)\n\n| ID | Workflow | Canonical touchpoints | Existing functional-path candidates | Status | Key expectation |\n|---|---|---|---|---|---|\n${workflowRows.join("\n")}\n\n## Acceptance scenarios (40)\n\n| ID | Scenario | Related screens (crosswalk) | Existing functional-path candidates | Status | Required evidence | Last tested commit | External blocker |\n|---|---|---|---|---|---|---|---|\n${scenarioRows.join("\n")}\n`;

await mkdir(outDir, { recursive: true });
await Promise.all([
  writeFile(resolve(outDir, "MASTER_TASK_REGISTER.json"), `${JSON.stringify(register, null, 2)}\n`, "utf8"),
  writeFile(resolve(outDir, "WORKFLOW_ACCEPTANCE_TRACKER.md"), workflowMarkdown, "utf8"),
]);
process.stdout.write(`Generated register for ${screens.length} screens, ${workflows.length} workflows and ${scenarios.length} acceptance scenarios.\n`);
