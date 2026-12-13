const storefront = "62d7d19802d197baa82ae41afe6f6dd94d0b9312fbfb22744d19fd9e7848c14a"
const rewards = "79067edaf429497671b8a64ba5b0f69b48d6a9e58ce040c962e11ab6c48b86b5"

export const outcomes = [
  "More return purchases",
  "Higher average order value",
  "First-time buyer conversion",
  "Personalized audit recommendations",
  "More reviews & credibility",
  "More customer referrals",
]

export const chapters = [
  {
    id: "native-app",
    label: "01 — Mobile App",
    title: "A mobile app of your own,",
    accent: "built for you.",
    steps: [
      {
        title: "Your store becomes your app.",
        body: "Your catalog, brand, and checkout, synced from Shopify into a native iOS & Android app. No builder to learn, no developer to hire — we build it for you.",
        visual: { kind: "store", screen: storefront, alt: "Cherry Pop Vintage storefront", chip: "Synced from Shopify" },
      },
      {
        title: "Shoppers sign in with their Shopify account.",
        body: "The same account and the same points balance as your storefront. No new password, no second loyalty account to keep in sync.",
        visual: { kind: "sign-in", screen: storefront, alt: "Cherry Pop Vintage storefront", label: "Cherry Pop Vintage", title: "Sign in to your account", action: "Continue with Shopify", chip: "250 points — same balance everywhere" },
      },
      {
        title: "Push and rewards on the home screen.",
        body: "An owned channel beyond email and SMS. Offers and points sit on the home screen, one tap from checkout.",
        visual: { kind: "push", screen: rewards, alt: "Cherry Pop Vintage rewards balance", label: "Cherry Pop Vintage", title: "Your $30 offer is waiting", detail: "Spend $150 and save $30 on your next order." },
      },
      {
        title: "Live on the App Store, under your name.",
        body: "Your brand, your listing, your customers. We handle the build and submission; you approve before anything goes live.",
        visual: { kind: "listing", screen: storefront, alt: "Cherry Pop Vintage storefront", label: "App Store preview", title: "Cherry Pop Vintage", action: "Get", ratingLabel: "Illustrative star rating" },
      },
    ],
  },
  {
    id: "goals",
    label: "02 — AI Agent Workforce",
    title: "Specialized Agents.",
    accent: "Each with one job and one key metric to improve.",
    intro: "Each agent audits your store data to find the opportunities, then automates offers and messages within the guardrails you set.",
    visualTitle: "AI Agent Workforce",
    steps: [
      {
        title: "Retention Agent",
        body: "Identifies customers at risk of drifting away and intervenes with the right incentive, at the right moment — before they are gone for good.",
        metric: "Bring customers back",
        visual: { agent: "Retention Agent", group: "About to churn", channel: "Email", message: "We miss you — $30 off your next order", portraits: ["women-12", "men-23", "women-44"], initials: ["AL", "TM", "NK"] },
      },
      {
        title: "Conversion Agent",
        body: "Recognizes first-time buying intent and presents a right-sized incentive, connected to your rewards program, to win the first order.",
        metric: "Turn visitors into buyers",
        visual: { agent: "Conversion Agent", group: "First-time buyers", channel: "Push", message: "Welcome! 15% off your first order is waiting", portraits: ["women-25", "men-41", "women-56"], initials: ["JB", "DL", "SK"] },
      },
      {
        title: "Order Value Agent",
        body: "Engages active shoppers as they build their basket, increasing order value while protecting your margin within the guardrails you set.",
        metric: "Make more per order",
        visual: { agent: "Order Value Agent", group: "Active Shoppers", channel: "On-store offer", message: "Complete the set — save 15% when you add the matching piece", portraits: ["women-63", "men-71", "women-79"], initials: ["AZ", "CB", "EL"] },
      },
    ],
  },
  {
    id: "rewards",
    label: "03 — Rewards",
    title: "Rewards that fuel the agents",
    accent: "— not set-and-forget.",
    steps: [
      {
        title: "Points on every order.",
        body: "Shoppers earn on every purchase and see their balance in the app, on your storefront, and in every message the agents send.",
        visual: { kind: "points", label: "Points balance", balance: 1240 },
      },
      {
        title: "VIP tiers regulars can feel.",
        body: "Tiers that reward your best customers with better offers and early access — and give the agents a reason to treat them differently.",
        visual: { kind: "tiers", label: "VIP tier progress", tiers: ["Member", "Silver", "Gold"], detail: "Early access is getting closer." },
      },
      {
        title: "Referrals that pay both sides.",
        body: "Every member gets a referral link. Their friend gets an offer applied in-session; they get rewarded when the order lands.",
        visual: { kind: "referrals", label: "Refer a friend", give: "Give 15%", get: "Get 15%" },
      },
      {
        title: "Reviews from verified buyers.",
        body: "Reward reviews from real purchasers, approve them first, and show them on product pages and in the app.",
        visual: { kind: "reviews", label: "Verified purchase", ratingLabel: "Example five-star review", detail: "Love the jacket. Exactly as pictured.", photo: storefront },
      },
      {
        title: "Welcome offer popup",
        body: "Give first-time shoppers a reason to buy with a welcome offer. Capture their email or phone number with consent so you can follow up with offers and reminders.",
        visual: {
          kind: "welcome",
          screen: storefront,
          alt: "Cherry Pop Vintage storefront behind a welcome offer",
          title: "Unlock your welcome deal",
          detail: "Discover your first-order offer",
        },
      },
    ],
  },
]

export const benchmarks = {
  claims: [
    "~5× push click vs email",
    "~75% higher conversion in-app vs mobile web",
    "Up to ~15% higher AOV / ~20% less cart abandonment vs mobile web",
  ],
  note: "Treat as marketing/benchmark claims from the product, not guarantees for every store.",
}

export const finalCall = {
  title: "Your app, your agents,",
  accent: "your regulars.",
  primary: "Get started",
  secondary: "See how it works",
}
