import { describe, expect, test } from "bun:test";
import { extractFallback } from "../../src/lib/ai/fallback-extract.server";

describe("deterministic HTML fallback extraction", () => {
  test("keeps an opportunity CTA link when its destination identifies the programme", () => {
    const html = `<html><body><main><a href="/study/internships">Find Out More</a></main></body></html>`;
    const result = extractFallback(html, "https://admissions.example.edu", 10);
    expect(result).toHaveLength(1);
    expect(result[0]?.link).toBe("https://admissions.example.edu/study/internships");
  });

  test("does not treat non-opportunity campus and alumni navigation as listings", () => {
    const html = `<html><body><main><a href="/alumni">Alumni scholarships and careers</a><a href="/campus-life">Campus life internships</a></main></body></html>`;
    expect(extractFallback(html, "https://admissions.example.edu", 10)).toHaveLength(0);
  });

  test("rejects FAQ, article, document, video, and newsletter links", () => {
    const html = `<html><body><main>
      <a href="/faqs/scholarship-help">Scholarship FAQs and answers</a>
      <a href="/articles/grant-news">Grant programme article</a>
      <a href="/documents/internship-guide">Internship documents and application</a>
      <a href="/videos/jobs-at-our-company">Jobs and careers video</a>
      <a href="/newsletter/scholarship-updates">Scholarship newsletter</a>
    </main></body></html>`;

    expect(extractFallback(html, "https://admissions.example.edu", 10)).toHaveLength(0);
  });

  test("rejects DAAD directory URLs but retains a specific programme page", () => {
    const html = `<html><body><main>
      <a href="/en/study-and-research-in-germany/scholarships/">DAAD Scholarships in Germany</a>
      <a href="/en/study-and-research-in-germany/scholarships/daad-epos-scholarship-programme/">DAAD EPOS Scholarship Programme 2027</a>
    </main></body></html>`;

    expect(
      extractFallback(html, "https://www.daad.de/en/study-and-research-in-germany/", 10).map((item) => item.link),
    ).toEqual([
      "https://www.daad.de/en/study-and-research-in-germany/scholarships/daad-epos-scholarship-programme/",
    ]);
  });
});