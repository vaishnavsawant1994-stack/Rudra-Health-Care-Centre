import { randomUUID } from "node:crypto";
import pg from "pg";
import { expect, test } from "@playwright/test";

const viewports = [
  { name: "wide desktop", width: 1920, height: 1080 },
  { name: "desktop 1366", width: 1366, height: 768 },
  { name: "desktop 1280", width: 1280, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
  { name: "small mobile", width: 320, height: 720 },
] as const;

for (const viewport of viewports) {
  test(`public homepage landmarks, layout and keyboard navigation at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/");

    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1, name: "Diagnostic Care, With Clear Next Steps" })).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    if (viewport.width <= 760) {
      await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeHidden();
      const menu = page.getByRole("button", { name: "Open navigation menu" });
      await menu.focus();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");
      await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Tests", exact: true })).toBeVisible();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Escape");
      await expect(page.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
    } else {
      await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Tests", exact: true })).toBeVisible();
      await page.keyboard.press("Tab");
      await expect(page.locator(":focus")).toHaveAttribute("aria-label", "Rudra Health Care Centre home");
    }
  });
}

test("public booking selection and review stay usable across supported viewports", async ({ page }) => {
  const centreId = process.env.FINANCE_BROWSER_CENTRE_ID;
  const catalogueItemId = process.env.FINANCE_BROWSER_PUBLIC_BOOKING_CATALOGUE_ITEM_ID;
  expect(centreId && catalogueItemId).toBeTruthy();

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    const response = await page.goto("/book");
    expect(response?.status(), `booking form renders at ${viewport.name}`).toBe(200);
    await page.locator("form.r-book-layout select").first().selectOption(centreId!);
    const service = page.getByLabel(/Synthetic public booking browser item/);
    await expect(service).toBeVisible();
    await service.check();
    await page.getByLabel("First name").fill("Synthetic Viewport");
    await page.getByLabel("Last name").fill(viewport.name);
    await page.getByLabel("Email address").fill("viewport-check@invalid.test");
    const preferredDate = new Date(Date.now() + 48 * 60 * 60 * 1000 - new Date().getTimezoneOffset() * 60_000)
      .toISOString()
      .slice(0, 10);
    await page.getByLabel("Preferred date").fill(preferredDate);

    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.getByRole("button", { name: /Review request/ }).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/book\/review$/);
    await expect(page.getByRole("heading", { name: "Not a confirmed booking" })).toBeVisible();
    await expect(page.getByText(/It does not create an appointment, reserve a time, authorize a fee, or submit a payment/)).toBeVisible();
    await expect(page.locator(".r-book-main").getByText("Synthetic Viewport " + viewport.name, { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Payment unavailable" })).toBeDisabled();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    if (viewport !== viewports[viewports.length - 1]) {
      await page.getByRole("link", { name: /Edit request/ }).click();
      await expect(page).toHaveURL(/\/book$/);
    }
  }
});

test("public receipt and patient-access restrictions stay safe across supported viewports", async ({ page }) => {
  const apiRequests: string[] = [];
  const trackApiRequest = (request: import("@playwright/test").Request) => {
    const pathname = new URL(request.url()).pathname;
    if (pathname.startsWith("/api/")) apiRequests.push(pathname);
  };
  page.on("request", trackApiRequest);

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });

    const malformedReceipt = await page.goto("/booking/success/not-a-receipt");
    expect(malformedReceipt?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "Receipt reference unavailable" })).toBeVisible();
    await expect(page.getByText("not-a-receipt", { exact: true })).toHaveCount(0);
    await expect(page.getByText(/This is not an appointment confirmation/)).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    const validReceiptId = "4ae7a2f8-5bd9-4f65-8a0c-4c2a1a9d03e1";
    const validReceipt = await page.goto(`/booking/success/${validReceiptId}`);
    expect(validReceipt?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "Enquiry received for staff review" })).toBeVisible();
    await expect(page.getByText(validReceiptId.toUpperCase())).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('meta[name="referrer"]')).toHaveAttribute("content", "no-referrer");
    await expect(page.getByText(/No slot was reserved and no payment was taken/)).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await page.goto("/track");
    await expect(page).toHaveURL(/\/track-booking$/);
    await expect(page.getByRole("heading", { name: "Track your test or booking" })).toBeVisible();
    await expect(page.getByRole("button", { name: /Check tracking availability/ })).toBeDisabled();
    await expect(page.getByText(/No booking, patient or report data is being looked up or shown/)).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    for (const restricted of [
      { route: "/report-access", heading: "Access your diagnostic reports", action: /Check report access/ },
      { route: "/login", heading: "Welcome back to Rudra", action: /Patient sign-in is unavailable/ },
      { route: "/register", heading: "Create your Rudra patient account", action: /Registration is unavailable/ },
    ]) {
      const response = await page.goto(restricted.route);
      expect(response?.status(), `${restricted.route} renders its restricted state at ${viewport.name}`).toBe(200);
      await expect(page.getByRole("heading", { name: restricted.heading })).toBeVisible();
      await expect(page.getByRole("button", { name: restricted.action })).toBeDisabled();
      await expect(page.getByText(/Do not enter personal or medical information here|No booking, patient or report data is being looked up or shown/)).toBeVisible();
      const inputs = page.locator(".rp-access-form input");
      for (const input of await inputs.all()) await expect(input).toBeDisabled();
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
  }

  expect(apiRequests, "public receipt and gated patient routes perform no API lookup").toEqual([]);
  page.off("request", trackApiRequest);
});

test("public enquiry forms validate contact and persist synthetic topic requests at each viewport", async ({ page }) => {
  test.setTimeout(240_000);
  const centreId = process.env.FINANCE_BROWSER_CENTRE_ID;
  const databaseUrl = process.env.DATABASE_TEST_URL;
  expect(centreId && databaseUrl).toBeTruthy();
  const database = new pg.Pool({ connectionString: databaseUrl, max: 1 });
  const topics = [
    { route: "/contact", topic: "GENERAL", organization: false },
    { route: "/corporate", topic: "CORPORATE", organization: true },
    { route: "/doctors", topic: "DOCTOR", organization: true },
    { route: "/partners", topic: "PARTNER", organization: true },
  ] as const;

  try {
    for (const topic of topics) {
      for (const viewport of viewports) {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        const response = await page.goto(topic.route);
        expect(response?.status(), `${topic.route} renders at ${viewport.name}`).toBe(200);
        const form = page.locator("form.public-enquiry-form");
        await expect(form).toBeVisible();
        await form.getByLabel("Centre").selectOption(centreId!);
        const suffix = randomUUID().slice(0, 8);
        const email = `public-${topic.topic.toLowerCase()}-${suffix}@invalid.test`;
        const phone = `+1555${String(Number.parseInt(randomUUID().replaceAll("-", "").slice(0, 7), 16) % 10_000_000).padStart(7, "0")}`;
        await form.getByLabel("First name").fill("Synthetic Public");
        await form.getByLabel("Last name").fill(`Enquiry ${suffix}`);
        if (topic.organization) await form.getByLabel("Organization or practice name (optional)").fill(`Synthetic ${topic.topic} organization ${suffix}`);
        await form.getByLabel("How can we help?").fill(`Synthetic ${topic.topic.toLowerCase()} enquiry for staff review ${suffix}.`);

        let publicPosts = 0;
        const countPublicPosts = (request: import("@playwright/test").Request) => {
          if (request.method() === "POST" && new URL(request.url()).pathname === "/api/public/enquiries") publicPosts += 1;
        };
        page.on("request", countPublicPosts);
        await form.getByRole("button", { name: "Send enquiry" }).click();
        await expect(form.getByRole("status")).toContainText("Enter either a phone number or email address");
        expect(publicPosts, "missing contact information is rejected before an API request").toBe(0);
        if (viewport.name === "tablet") await form.getByLabel("Email (provide phone or email)").fill(email);
        else await form.getByLabel("Phone (provide phone or email)").fill(phone);

        const submissionRequest = page.waitForRequest(request =>
          request.method() === "POST" && new URL(request.url()).pathname === "/api/public/enquiries",
        );
        const submissionResponse = page.waitForResponse(response =>
          response.request().method() === "POST" && new URL(response.url()).pathname === "/api/public/enquiries",
        );
        const submitButton = form.getByRole("button", { name: "Send enquiry" });
        await submitButton.focus();
        await page.keyboard.press("Enter");
        const [request, savedResponse] = await Promise.all([submissionRequest, submissionResponse]);
        const posted = request.postDataJSON() as Record<string, unknown>;
        expect(posted).toMatchObject({ requestTopic: topic.topic, requestKind: "INQUIRY", responsePermission: false });
        expect(Boolean(posted.email) !== Boolean(posted.phone), "either contact method is accepted without requiring both").toBe(true);
        expect(savedResponse.status(), `${topic.route} submits via the public enquiry API`).toBe(202);
        const receipt = await savedResponse.json() as { accepted: boolean; receiptId: string };
        expect(receipt.accepted).toBe(true);
        await expect(page.getByRole("heading", { name: "Your enquiry was received" })).toBeVisible();
        await expect(page.getByText(email)).toHaveCount(0);
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

        const stored = await database.query(
          "SELECT status,centre_id,resulting_lead_id,private_data_ciphertext,(SELECT array_agg(event_type ORDER BY recorded_at,id) FROM public_enquiry_events WHERE enquiry_id=public_enquiries.id) AS event_types FROM public_enquiries WHERE id=$1",
          [receipt.receiptId],
        );
        expect(stored.rowCount).toBe(1);
        expect(stored.rows[0]).toMatchObject({ status: "PENDING_REVIEW", centre_id: centreId, resulting_lead_id: null, event_types: ["SUBMITTED"] });
        expect(stored.rows[0].private_data_ciphertext).not.toContain(email);
        expect(stored.rows[0].private_data_ciphertext).not.toContain(phone);
        page.off("request", countPublicPosts);
      }
    }
  } finally {
    await database.end();
  }
});
