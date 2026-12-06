import { expect, test } from "@playwright/test";

const viewports = [
  { name: "wide desktop", width: 1920, height: 1080 },
  { name: "desktop 1366", width: 1366, height: 768 },
  { name: "desktop 1280", width: 1280, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
  { name: "small mobile", width: 320, height: 720 },
] as const;

const noHorizontalOverflow = async (page: import("@playwright/test").Page) =>
  expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

test("homepage search and About navigation reach published information at desktop, tablet and mobile", async ({ page }) => {
  const itemName = "Synthetic public booking browser item";

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    const homeResponse = await page.goto("/");
    expect(homeResponse?.status(), `homepage response at ${viewport.name}`).toBe(200);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1, name: "Diagnostic Care, With Clear Next Steps" })).toBeVisible();
    const homepageSearch = page.getByRole("textbox", { name: "Search tests", exact: true });
    await homepageSearch.fill(itemName);
    await homepageSearch.press("Enter");
    await expect(page).toHaveURL(/\/tests\?q=/);
    await expect(page.getByRole("heading", { level: 1, name: "Diagnostic Tests" })).toBeVisible();
    await expect(page.locator(".ref-directory-card").filter({ hasText: itemName })).toBeVisible();
    await noHorizontalOverflow(page);

    const aboutNavigation = page.waitForURL((url) => url.pathname === "/about");
    await page.getByRole("navigation", { name: "About Rudra" }).getByRole("link", { name: "About Rudra", exact: true }).click();
    await aboutNavigation;
    await expect(page.getByRole("heading", { level: 1, name: "About Rudra Health Care Centre" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Rudra and Metropolis Healthcare" })).toBeVisible();
    await expect(page.locator(".r-partnership .r-partner").getByText("Partner and accreditation claims require authorization", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Contact Rudra", exact: true })).toHaveAttribute("href", "/contact");
    await noHorizontalOverflow(page);
  }
});

test("home collection area information and FAQ controls preserve safe request wording and keyboard navigation", async ({ page }) => {
  const centreId = process.env.FINANCE_BROWSER_PUBLIC_CENTRE_ID;
  expect(centreId).toBeTruthy();

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    const homeCollectionResponse = await page.goto("/home-collection");
    expect(homeCollectionResponse?.status(), `home collection route at ${viewport.name}`).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: "Diagnostic care, arranged around your day" })).toBeVisible();
    await expect(page.getByRole("main").getByText(/Coverage, service eligibility, staffing and timing are checked before anything is confirmed/).first()).toBeVisible();
    await expect(page.locator(".ref-home-copy small:visible", { hasText: "This page does not confirm availability." })).toBeVisible();
    await page.getByRole("link", { name: "Search service areas" }).click();
    await expect(page).toHaveURL(/\/service-areas$/);
    await expect(page.getByRole("heading", { level: 1, name: "Diagnostic care, arranged around your day" })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Published service areas" })).toBeVisible();
    await expect(page.getByText(/A listed area does not confirm availability, an appointment, a test or a price/)).toBeVisible();
    const areaSearch = page.getByRole("textbox", { name: "Search service areas or centres", exact: true });
    await areaSearch.fill("Synthetic Test District");
    const centre = page.locator(".public-centres-list li").filter({ hasText: "Synthetic Finance Centre A" }).first();
    await expect(centre).toBeVisible();
    await expect(centre).toContainText("Published service area: Synthetic Test District");
    await centre.getByRole("link", { name: "Request home collection" }).click();
    await expect(page).toHaveURL(new RegExp(`/book\\?centreId=${centreId}.*visitType=HOME_COLLECTION`));
    await expect(page.getByRole("combobox", { name: "Centre", exact: true })).toHaveValue(centreId!);
    await expect(page.getByRole("radio", { name: "Home collection request" })).toBeChecked();
    await expect(page.getByText(/Home collection requests require staff to confirm serviceability, availability and final charge/)).toBeVisible();
    await expect(page.getByText("Requested timing is not a reserved or confirmed slot.", { exact: true })).toBeVisible();
    await noHorizontalOverflow(page);

    const faqResponse = await page.goto("/faq");
    expect(faqResponse?.status(), `FAQ route at ${viewport.name}`).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: "How can we help you?" })).toBeVisible();
    await page.waitForLoadState("networkidle");
    const faqAnswers = page.locator(".ref-faq-answers");
    const shortcut = page.locator(".ref-faq-popular-list").getByRole("link", { name: "Does a booking request confirm an appointment?" });
    await expect(shortcut).toBeVisible();
    const faqSearch = faqAnswers.getByRole("searchbox", { name: "Search questions", exact: true });
    await faqSearch.focus();
    await faqSearch.fill("Does a booking request confirm an appointment?");
    await expect(faqSearch).toHaveValue("Does a booking request confirm an appointment?");
    await expect(faqAnswers.getByRole("status")).toContainText("1 answer found");
    await expect(faqAnswers.locator(".public-faq dd")).toContainText("It does not create an appointment, reserve a slot, confirm a fee or start payment.");
    const target = await shortcut.getAttribute("href");
    expect(target).toMatch(/^#faq-/);
    await shortcut.focus();
    await page.keyboard.press("Enter");
    await expect.poll(() => new URL(page.url()).hash).toBe(target);
    await page.getByLabel("Topic").selectOption("Privacy");
    await expect(page.getByRole("status")).toContainText("0 answers found");
    await expect(page.getByText("No answers match those filters. Try another topic or search term.")).toBeVisible();
    await noHorizontalOverflow(page);
  }
});

test("health guide, package offer and legal preference journeys use live routes and preserve approval gates", async ({ page }) => {
  const centreId = process.env.FINANCE_BROWSER_PUBLIC_CENTRE_ID;
  expect(centreId).toBeTruthy();
  await page.setViewportSize({ width: 1280, height: 900 });

    const hub = await page.goto("/health-guides");
    expect(hub?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: "Clear information for a healthier tomorrow" })).toBeVisible();
    await expect(page.getByRole("status")).toContainText("Clinical review pending");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await noHorizontalOverflow(page);
    const guideLink = page.getByRole("link", { name: /Preventive care and screening.*Read the guide/ });
    await expect(guideLink).toHaveAttribute("href", "/health-guides/preventive-checkups");
    await guideLink.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/health-guides\/preventive-checkups$/);

    const article = await page.goto("/health-guides/preventive-checkups");
    expect(article?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: "Preventive health checkups: questions to discuss" })).toBeVisible();
    await expect(page.getByText(/Clinical review pending/)).toBeVisible();
    await expect(page.getByText(/Clinical review date: Not yet recorded/)).toBeVisible();
    await expect(page.getByRole("button", { name: "Share this guide" })).toBeVisible();
    await expect(page.getByRole("link", { name: /WHO: Cancer screening and early detection/ })).toHaveAttribute("href", /^https:\/\/www\.who\.int\//);
    await expect(page.getByRole("link", { name: "Published tests" })).toHaveAttribute("href", "/tests");
    await expect(page.getByRole("link", { name: "Find a centre" })).toHaveAttribute("href", "/centres");
    await expect(page.locator(".rc-article-page article").getByRole("link", { name: "Contact Rudra" })).toHaveAttribute("href", "/contact");
    await noHorizontalOverflow(page);
    const unknownArticle = await page.goto("/health-guides/unknown-synthetic-guide");
    expect([200, 404], "Cache Components can stream the not-found UI after starting a 200 response").toContain(unknownArticle?.status());
    await expect(page.getByRole("heading", { level: 1, name: "Preventive health checkups: questions to discuss" })).toHaveCount(0);
    const unknownRouteRobots = await page.locator('meta[name="robots"]').evaluateAll((elements) => elements.map((element) => element.getAttribute("content") ?? ""));
    expect(unknownRouteRobots.length).toBeGreaterThan(0);
    expect(unknownRouteRobots.every((content) => content.includes("noindex"))).toBe(true);

    const offers = await page.goto(`/offers?centreId=${centreId}`);
    expect(offers?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: "Explore published diagnostic packages" })).toBeVisible();
    await expect(page.getByText(/does not create promotional discounts or guarantee availability/)).toBeVisible();
    await expect(page.getByText(/A listing is not a booking confirmation or offer redemption/)).toBeVisible();
    const packageCard = page.locator(".ref-directory-card").filter({ hasText: "Synthetic public package browser item" });
    await expect(packageCard).toBeVisible();
    await expect(packageCard).toContainText("325.00");
    await expect(packageCard.getByRole("link", { name: "Request this service" })).toHaveAttribute("href", new RegExp(`/book\\?centreId=${centreId}.*catalogueItemId=`));
    await noHorizontalOverflow(page);

    const policyIndex = await page.goto("/information");
    expect(policyIndex?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: "Your trust matters" })).toBeVisible();
    await expect(page.getByText(/Draft information/)).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Policy topics" }).getByRole("link", { name: /Privacy notice/ })).toHaveAttribute("href", "#policy-privacy");
    const privacyPolicyLink = page.locator('footer a[href="/legal/privacy"]');
    await expect(privacyPolicyLink).toHaveCount(1);
    await noHorizontalOverflow(page);
    await privacyPolicyLink.click();
    await expect(page).toHaveURL(/\/legal\/privacy$/);
    await expect(page.getByRole("heading", { level: 1, name: "Privacy notice" })).toBeVisible();
    await expect(page.getByText(/not a final legal notice or binding policy/)).toBeVisible();
    await noHorizontalOverflow(page);
    const cookieSettings = page.getByText("Cookie preferences", { exact: true });
    await cookieSettings.focus();
    await page.keyboard.press("Enter");
    const preferences = page.locator(".public-cookie-preferences");
    await expect(preferences.getByLabel("Analytics preference (provider unavailable)")).toBeVisible();
    await expect(preferences.getByLabel("Marketing preference (provider unavailable)")).toBeVisible();
    await preferences.getByLabel("Analytics preference (provider unavailable)").check();
    await preferences.getByRole("button", { name: "Save preferences on this device" }).focus();
    await page.keyboard.press("Enter");
    await expect(preferences.getByRole("status")).toContainText("Optional providers remain disabled");
    expect(await page.evaluate(() => localStorage.getItem("rudra.public-cookie-preferences.v1"))).toBe('{"version":1,"analytics":true,"marketing":false}');
    await preferences.getByRole("button", { name: "Use necessary only" }).click();
    await expect(preferences.getByLabel("Analytics preference (provider unavailable)")).not.toBeChecked();
    await expect(preferences.getByRole("status")).toContainText("Optional providers remain disabled");
    await noHorizontalOverflow(page);
});

for (const viewport of viewports) {
  test(`health guide, package offer and policy routes fit ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    for (const route of [
      ["/health-guides", "Clear information for a healthier tomorrow"],
      ["/health-guides/preventive-checkups", "Preventive health checkups: questions to discuss"],
      ["/offers", "Explore published diagnostic packages"],
      ["/information", "Your trust matters"],
      ["/legal/privacy", "Privacy notice"],
    ] as const) {
      await page.goto(route[0]);
      await expect(page.getByRole("heading", { level: 1, name: route[1] })).toBeVisible();
      await noHorizontalOverflow(page);
    }
  });
}

test("guide share control works by keyboard with a supported browser share implementation", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "share", { configurable: true, value: async () => undefined });
  });
  await page.goto("/health-guides/preventive-checkups");
  const share = page.getByRole("button", { name: "Share this guide" });
  await share.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toContainText("Guide shared.");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
