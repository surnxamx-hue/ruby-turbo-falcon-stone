export type PlanId = "free" | "starter" | "business" | "premium";
export type SiteStatus = "active" | "provisioning" | "suspended";

export type Site = {
  id: string;
  domain: string;
  plan: PlanId;
  status: SiteStatus;
  diskMb: number;
};

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  monthly: number;
  diskMb: number;
  sites: number;
};

export const PLANS: Plan[] = [
  { id: "free", name: "Free", tagline: "ทดลองเว็บเล็ก", monthly: 0, diskMb: 1024, sites: 1 },
  { id: "starter", name: "Starter", tagline: "บล็อกส่วนตัว", monthly: 99, diskMb: 5120, sites: 3 },
  { id: "business", name: "Business", tagline: "ร้านและธุรกิจ", monthly: 299, diskMb: 20480, sites: 10 },
  { id: "premium", name: "Premium", tagline: "พื้นที่สูง", monthly: 599, diskMb: 51200, sites: 25 },
];

const KEY = "nova-panel-v1";

type State = { sites: Site[] };

export const SEED: Site[] = [
  { id: "s1", domain: "aurora.example", plan: "starter", status: "active", diskMb: 820 },
  { id: "s2", domain: "menu.cafe", plan: "business", status: "provisioning", diskMb: 40 },
];

export function loadState(): State {
  if (typeof window === "undefined") return { sites: SEED };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { sites: SEED };
    const parsed = JSON.parse(raw) as State;
    if (!Array.isArray(parsed.sites)) return { sites: SEED };
    return parsed;
  } catch {
    return { sites: SEED };
  }
}

export function saveState(state: State) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function planOf(id: PlanId) {
  return PLANS.find((p) => p.id === id) ?? PLANS[0];
}
