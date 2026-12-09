import type {
  Opportunity,
  OpportunityCategory,
  OpportunityStatus,
} from "@/lib/opportunities";

export type AdminOpportunityFilters = {
  search: string;
  category: OpportunityCategory | "all";
  status: OpportunityStatus | "all";
};

export function getLocalToday(now = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isAdminOpportunityExpired(
  opportunity: Pick<Opportunity, "deadline" | "status">,
  today: string,
): boolean {
  return opportunity.status === "expired" || Boolean(opportunity.deadline && opportunity.deadline < today);
}

export function filterAdminOpportunities(
  opportunities: readonly Opportunity[],
  filters: AdminOpportunityFilters,
  today: string,
): Opportunity[] {
  const search = filters.search.trim().toLocaleLowerCase();

  return opportunities.filter((opportunity) => {
    if (filters.category !== "all" && opportunity.category !== filters.category) return false;

    if (filters.status === "expired") {
      if (!isAdminOpportunityExpired(opportunity, today)) return false;
    } else if (filters.status !== "all") {
      if (opportunity.status !== filters.status) return false;
      if (filters.status === "active" && isAdminOpportunityExpired(opportunity, today)) return false;
    }

    if (!search) return true;
    const searchable = [
      opportunity.title,
      opportunity.organization,
      opportunity.country,
      opportunity.state,
      opportunity.benefits,
    ]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase();

    return searchable.includes(search);
  });
}