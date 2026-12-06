import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LegalPolicyPage, PreventiveCheckupsArticle } from "./rudra-content-pages";

describe("public legal draft content", () => {
  it("makes the pending legal approval and non-binding draft state explicit", () => {
    const markup = renderToStaticMarkup(createElement(LegalPolicyPage, { slug: "privacy" }));
    expect(markup).toContain("Privacy notice");
    expect(markup).toContain("approval pending");
    expect(markup).toContain("not a final legal notice or binding policy");
    expect(markup).toContain('href="/contact"');
  });
});

describe("public health guide review provenance and sharing", () => {
  it("exposes a usable share action without inventing a clinical review date or approval", () => {
    const markup = renderToStaticMarkup(createElement(PreventiveCheckupsArticle));
    expect(markup).toContain("Clinical review date: Not yet recorded.");
    expect(markup).toContain("not been approved for clinical publication");
    expect(markup).toContain("Share this guide");
    expect(markup).toContain("Clinical review pending");
    expect(markup).not.toContain("<time");
  });
});
