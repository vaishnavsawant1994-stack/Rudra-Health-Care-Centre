import { beforeEach, describe, expect, it, vi } from "vitest";
import ExcelJS from "exceljs";

const mocks = vi.hoisted(() => ({ getApiAccess: vi.fn() }));
vi.mock("@/server/access", () => ({ getApiAccess: mocks.getApiAccess }));
vi.mock("@/server/csrf", () => ({
  isSameOriginRequest: (request: Request) => request.headers.get("origin") === new URL(request.url).origin,
  csrfRejected: () => Response.json({ error: "same_origin_required" }, { status: 403 }),
}));

import { POST } from "./route";

const centreId = "2c61e074-b10e-42be-a8d3-b2f9cf9c081d";

async function workbookFile(formula = false) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Catalogue");
  sheet.addRows([["service_type", "service_code", "display_name"], ["TEST", "A-1", "Synthetic test"]]);
  if (formula) sheet.getCell("C2").value = { formula: '"Synthetic test"', result: "Synthetic test" };
  const bytes = await workbook.xlsx.writeBuffer() as unknown as Uint8Array;
  const arrayBuffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  return new File([arrayBuffer], "catalogue.xlsx", { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

function request(fields: Record<string, string | File>, origin = "http://localhost") {
  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) form.set(key, value);
  return new Request("http://localhost/api/catalogue/import/workbook", { method: "POST", headers: { origin }, body: form });
}

describe("catalogue workbook parsing API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getApiAccess.mockResolvedValue({ staff: { organizationId: "synthetic-org" }, response: null });
  });

  it("requires same-origin requests and catalogue-import permission before parsing", async () => {
    const file = await workbookFile();
    const crossOrigin = await POST(request({ centreId, file }, "https://untrusted.example"));
    expect(crossOrigin.status).toBe(403);
    expect(mocks.getApiAccess).not.toHaveBeenCalled();

    mocks.getApiAccess.mockResolvedValueOnce({ response: Response.json({ error: "forbidden" }, { status: 403 }) });
    const denied = await POST(request({ centreId, file }));
    expect(denied.status).toBe(403);
    expect(mocks.getApiAccess).toHaveBeenCalledWith("catalogue.import", centreId);
  });

  it("parses one authorized workbook on the server and rejects formulas", async () => {
    const file = await workbookFile();
    const accepted = await POST(request({ centreId, file }));
    expect(accepted.status).toBe(200);
    expect(await accepted.json()).toEqual({ csv: "service_type,service_code,display_name\nTEST,A-1,Synthetic test" });

    const invalid = await POST(request({ centreId, file: await workbookFile(true) }));
    expect(invalid.status).toBe(400);
    expect(await invalid.json()).toMatchObject({ error: "invalid_workbook" });
  });

  it("rejects malformed centre and non-workbook uploads before access checks", async () => {
    const invalidCentre = await POST(request({ centreId: "not-a-centre", file: await workbookFile() }));
    expect(invalidCentre.status).toBe(400);
    const invalidFile = await POST(request({ centreId, file: new File(["x"], "catalogue.csv") }));
    expect(invalidFile.status).toBe(400);
    expect(mocks.getApiAccess).not.toHaveBeenCalled();
  });
});
