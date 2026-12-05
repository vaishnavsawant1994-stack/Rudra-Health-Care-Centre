import { z } from "zod";
import { getApiAccess } from "@/server/access";
import { csrfRejected, isSameOriginRequest } from "@/server/csrf";
import { workbookToCatalogueCsv } from "@/server/catalogue-workbook";

const centreSchema = z.uuid();
const MAX_WORKBOOK_BYTES = 1_000_000;

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return csrfRejected();

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_WORKBOOK_BYTES + 64_000) {
    return Response.json({ error: "workbook_too_large" }, { status: 413 });
  }

  const form = await request.formData().catch(() => null);
  const centreId = centreSchema.safeParse(form?.get("centreId"));
  const file = form?.get("file");
  if (!centreId.success || !(file instanceof File) || !file.name.toLowerCase().endsWith(".xlsx") || file.size < 1) {
    return Response.json({ error: "invalid_workbook_request" }, { status: 400 });
  }
  if (file.size > MAX_WORKBOOK_BYTES) return Response.json({ error: "workbook_too_large" }, { status: 413 });

  const access = await getApiAccess("catalogue.import", centreId.data);
  if (access.response) return access.response;

  try {
    const csv = await workbookToCatalogueCsv(await file.arrayBuffer());
    return Response.json({ csv });
  } catch {
    return Response.json({ error: "invalid_workbook" }, { status: 400 });
  }
}
