type ProductAccess = {
  name: string
  description?: string
}

export const pricingProducts = {
  rewards: {
    name: "Customer Rewards",
    description: "Points, VIP tiers, referrals, and reviews.",
  },
  workforce: {
    name: "AI Agent Workforce",
  },
  app: {
    name: "Mobile App",
  },
} as const satisfies Record<string, ProductAccess>

export const agents = ["Retention Agent", "Conversion Agent", "Order Value Agent"] as const
export type Agent = (typeof agents)[number]

type WorkforceAccess =
  | { kind: "locked" }
  | { kind: "pick" | "all"; label: string; limits: string; channels?: string }

type AppAccess =
  | { kind: "locked" }
  | { kind: "included"; level: string; description: string }

type Plan = {
  name: string
  monthly: number
  annualMonthly: number
  annualTotal?: number
  orders: number
  workforce: WorkforceAccess
  app: AppAccess
  support: string
  cta: string
  featured?: boolean
}

export const plans: readonly Plan[] = [
  {
    name: "Free",
    monthly: 0,
    annualMonthly: 0,
    orders: 200,
    workforce: { kind: "locked" },
    app: { kind: "locked" },
    support: "Email support",
    cta: "Start free",
  },
  {
    name: "Growth",
    monthly: 299,
    annualMonthly: 239,
    annualTotal: 2868,
    orders: 1000,
    workforce: { kind: "pick", label: "Pick 1 agent", limits: "1 campaign at a time · 5,000 actions/mo", channels: "Email, SMS, and push" },
    app: { kind: "included", level: "Basic", description: "Your own iOS and Android app, built for you." },
    support: "Customer Onboarding Manager",
    cta: "Start free trial",
  },
  {
    name: "Pro",
    monthly: 599,
    annualMonthly: 479,
    annualTotal: 5750,
    orders: 2500,
    workforce: { kind: "all", label: "All 3 agents", limits: "3 campaigns at once · 25,000 actions/mo" },
    app: { kind: "included", level: "Customized", description: "Dedicated developer, design sessions, app-only offers and drops." },
    support: "24/7 priority support · Dedicated Customer Success Manager",
    cta: "Start free trial",
    featured: true,
  },
]

export const pricingCopy = {
  title: "Choose what you want to",
  accent: "build with",
  introduction: "Start with Customer Rewards or add AI Agent Workforce and your own Mobile App. All paid plans include a 30-day free trial.",
  annualSavings: "Save 20%",
  freeTerms: "Free forever · No card required",
  locked: "Growth and up",
  featured: "Most popular",
  setupHref: "/how-it-works#getting-started",
  setupNote: "Free and trial buttons open the Shopify setup guide.",
  custom: {
    name: "Custom",
    orders: 2501,
    body: "Tailored access with unlimited campaigns and actions.",
    cta: "Pricing questions",
    href: "/support#pricing-help",
  },
} as const
