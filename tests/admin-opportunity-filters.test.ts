import { describe, expect, it } from "bun:test";
import {
  filterAdminOpportunities,
  isAdminOpportunityExpired,
  type AdminOpportunityFilters,
} from "../src/lib/admin-opportunity-filters";
import type { Opportunity } from "../src/lib/opportunities";

const TODAY = "2026-12-09";

function opportunity(patch: Partial<Opportunity> = {}): Opportunity {
  return {
    id: "opportunity-1",
    title: "Graduate scholarship",
    category: "scholarship",
    organization: "University of Lagos",
    country: "Nigeria",
    state: "Lagos",
    deadline: "2026-12-20",
    description: "Funding for postgraduate study.",
    eligibility: null,
    benefits: "Tuition and living allowance",
    official_link: "https://example.org/apply",
    verified_status: "verified",
    status: "active",
    created_by: null,
    created_at: "2026-11-01T00:00:00Z",
    updated_at: "2026-11-01T00:00:00Z",
    source_id: null,
    discovered_at: null,
    reviewed_by: null,
    reviewed_at: null,
    published_at: null,
    nigeria_score: null,
    africa_score: null,
    remote_score: null,
    global_score: null,
    relevance_score: null,
    ...patch,
  };
}

const filters = (patch: Partial<AdminOpportunityFilters> = {}): AdminOpportunityFilters => ({
  search: "",
  category: "all",
  status: "all",
  ...patch,
});

describe("Admin opportunity filters", () => {
  it("includes manually expired listings and active listings whose deadline has passed", () => {
    const manuallyExpired = opportunity({ id: "manual", status: "expired", deadline: null });
    const pastDeadline = opportunity({ id: "past", deadline: "2026-12-08" });
    const deadlineToday = opportunity({ id: "today", deadline: TODAY });

    expect(isAdminOpportunityExpired(manuallyExpired, TODAY)).toBe(true);
    expect(isAdminOpportunityExpired(pastDeadline, TODAY)).toBe(true);
    expect(isAdminOpportunityExpired(deadlineToday, TODAY)).toBe(false);
    expect(filterAdminOpportunities(
      [manuallyExpired, pastDeadline, deadlineToday],
      filters({ status: "expired" }),
      TODAY,
    ).map((item) => item.id)).toEqual(["manual", "past"]);
  });

  it("does not show overdue active listings under the Active filter", () => {
    const overdue = opportunity({ id: "overdue", deadline: "2026-12-01" });
    const current = opportunity({ id: "current" });

    expect(filterAdminOpportunities(
      [overdue, current],
      filters({ status: "active" }),
      TODAY,
    ).map((item) => item.id)).toEqual(["opportunity-1"]);
  });

  it("combines search across country and benefits with the selected category", () => {
    const scholarship = opportunity();
    const job = opportunity({ id: "job-1", category: "job", benefits: "Health insurance" });

    expect(filterAdminOpportunities(
      [scholarship, job],
      filters({ search: "tuition", category: "scholarship" }),
      TODAY,
    ).map((item) => item.id)).toEqual(["opportunity-1"]);
    expect(filterAdminOpportunities(
      [scholarship, job],
      filters({ search: "nigeria" }),
      TODAY,
    ).map((item) => item.id)).toEqual(["opportunity-1", "job-1"]);
  });
});