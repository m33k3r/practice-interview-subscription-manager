export type Membership = {
  id: number;
  customer: string;
  monthly_cents: number;
  period_end: string;
  cancelling: boolean;
};
export type Plan = Membership & { status: string };
export const activeRevenue = (plans: Plan[]) =>
  plans
    .filter((p) => p.status === "Active")
    .reduce((sum, p) => sum + p.monthly_cents, 0);
