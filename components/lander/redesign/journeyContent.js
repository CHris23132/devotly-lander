const storefront = "62d7d19802d197baa82ae41afe6f6dd94d0b9312fbfb22744d19fd9e7848c14a"
const offers = "575947212233c1090be6db1c7e235a8ff7816bdebd3854b7389785d65c5cf6f2"
const rewards = "79067edaf429497671b8a64ba5b0f69b48d6a9e58ce040c962e11ab6c48b86b5"

export const outcomes = [
  "More return purchases",
  "Higher average order value",
  "First-time buyer conversion",
  "Personalized audit recommendations",
  "More reviews & credibility",
  "More customer referrals",
]

export const appIntroStats = {
  title: "Why brands add an app",
  stats: [
    { value: "2×", label: "conversion" },
    { value: "+10.2%", label: "AOV" },
    { value: "+45%", label: "LTV" },
  ],
}

export const chapters = [
  {
    id: "native-app",
    label: "01 — Mobile App",
    title: "A mobile app of your own,",
    accent: "built and maintained for you.",
    intro: "No new builder to learn, no developers to hire.",
    platforms: true,
    introVisual: {
      kind: "splash",
      chip: "Catalog and prices synced from Shopify",
      brand: "Cherry Pop Vintage",
      alt: "Cherry Pop Vintage app splash screen",
    },
    steps: [
      {
        title: "Your store becomes your app.",
        body: "Your catalog and prices sync from Shopify, and customers checkout directly in your app.",
        visual: {
          kind: "store",
          screen: storefront,
          alt: "Cherry Pop Vintage storefront",
          chips: ["New drop live in app", "Customers checkout directly in your app"],
        },
      },
      {
        title: "Shoppers sign in with their Shopify account.",
        body: "The same account and the same points balance as your storefront. No new password, no second loyalty account to keep in sync.",
        visual: {
          kind: "sign-in",
          screen: storefront,
          alt: "Cherry Pop Vintage storefront",
          label: "Cherry Pop Vintage",
          title: "Sign in to your account",
          action: "Continue with Shopify",
          chip: "Welcome back — 250 points and offers waiting for you",
        },
      },
      {
        title: "Bring shoppers back with push and app-only offers.",
        body: "An owned channel beyond email and SMS. Send push for new drops and offers shoppers can only get in your app — one tap from checkout.",
        visual: {
          kind: "push",
          screen: offers,
          alt: "Cherry Pop Vintage offers and rewards screen",
          appName: "CHERRY POP VINTAGE",
          notifications: [
            {
              title: "App-only drop just landed",
              body: "Early access ends tonight. Shop it before it opens to everyone.",
              image: "/demo-iphone/push/drop-tee.png",
            },
            {
              title: "Your $30 offer is waiting",
              body: "Spend $150 and save $30 on your next order.",
              image: "/demo-iphone/push/offer-tee.png",
            },
            {
              title: "Back in stock: Vintage Tour Tee",
              body: "Your size is available again — tap to grab it.",
              image: "/demo-iphone/push/restock-tee.png",
            },
          ],
        },
      },
      {
        eyebrow: "04 — LIVE UNDER YOUR NAME",
        title: "Live on the App Store and Google Play, under your name.",
        body: "Your brand, your listing, your customers. We handle the build, submission, and updates; you approve before anything goes live.",
        cta: {
          label: "Start 30-day trial",
          href: "/how-it-works#getting-started",
          note: "App set up during trial · Live in first paid month · Cancel anytime",
        },
        visual: {
          kind: "stores",
          badge: "Built, submitted & maintained for you",
          appName: "Cherry Pop Vintage",
          subtitle: "Vintage drops, offers & rewards",
          developer: "Cherry Pop Vintage",
          screenshots: [
            { src: `/demo-iphone/${storefront}.png`, alt: "Shop grid with vintage clothing" },
            { src: `/demo-iphone/${offers}.png`, alt: "Offers screen" },
            { src: `/demo-iphone/${rewards}.png`, alt: "Rewards screen" },
          ],
          ios: {
            rating: "4.9",
            ratingsCount: "2.3K Ratings",
            age: "4+",
            category: "Shopping",
            language: "EN",
            review: {
              title: "Love the app-only drops",
              body: "Checkout takes seconds and my points are always there.",
              author: "Maya",
              date: "Dec 2",
            },
          },
          android: {
            rating: "4.8",
            reviewsCount: "1.9K reviews",
            downloads: "10K+",
            contentRating: "Rated 3+",
            review: {
              author: "Jordan",
              body: "My points and offers are right there when I open it.",
              date: "Nov 28",
            },
          },
        },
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
    label: "03 — Rewards Program",
    title: "Give shoppers a reason to come back.",
    intro: "Points, VIP tiers, referrals, reviews, and a welcome offer — set up for you by our agent.",
    introVisual: {
      kind: "rewards-panel",
      brand: "Cherry Pop Vintage — Rewards",
      member: { initials: "JS", name: "John Smith", status: "Silver member · 5 pts per $1 spent" },
      balance: 1250,
      lifetime: 2400,
      nextUnlock: { label: "$18 Off", remaining: "You're 750 points away", unlocked: "$10 unlocked", progress: 0.625 },
      waysToEarn: [
        { title: "Shop & earn", detail: "5 pts per $1 spent" },
        { title: "Refer a friend", detail: "Give 15% · Get 15%" },
        { title: "Leave a review", detail: "Earn toward $15 off" },
      ],
      rewards: [
        { title: "$10 Off", cost: "1,000 pts", status: "Unlocked", unlocked: true },
        { title: "$18 Off", cost: "2,000 pts", status: "750 pts to go" },
        { title: "$26 Off", cost: "3,500 pts", status: "2,250 pts to go" },
      ],
      redeem: { rate: "100 pts = $1 · you have 1,250 pts", action: "Get $10 coupon" },
    },
    steps: [
      {
        title: "Points on every order.",
        body: "Shoppers earn on every purchase and redeem for rewards. Their balance follows them across your store and mobile app.",
        visual: { kind: "points", label: "Points balance", balance: 1240 },
      },
      {
        title: "VIP tiers regulars can feel.",
        body: "Your best customers unlock better offers and early access.",
        visual: { kind: "tiers", label: "VIP tier progress", tiers: ["Member", "Silver", "Gold"], detail: "Early access is getting closer." },
      },
      {
        title: "Referrals that pay both sides.",
        body: "Members share their link, friends get an offer, and members get rewarded after their friend’s first order.",
        visual: { kind: "referrals", label: "Refer a friend", give: "Give 15%", get: "Get 15%" },
      },
      {
        title: "Reviews — collect, moderate, and display.",
        body: "Collect product reviews, reward shoppers for leaving one, and approve each review before it appears on your online store and in your app.",
        visual: { kind: "reviews", label: "Verified purchase", ratingLabel: "Example five-star review", detail: "Love the jacket. Exactly as pictured.", photo: storefront },
      },
      {
        title: "Welcome offer popup",
        body: "A welcome popup with interactive formats that gives visitors an incentive to place their first order.",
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
