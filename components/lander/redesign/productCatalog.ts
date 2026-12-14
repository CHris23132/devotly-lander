export const products = [
  {
    slug: "mobile-app",
    chapterId: "native-app",
    name: "Mobile App Built For You",
    description: "Give your Shopify shoppers an iOS and Android app of your own.",
    headline: "Put your store in your customers’ hands",
    introduction: "Give shoppers a direct way to browse, buy, and earn rewards from their phones. Devotly builds the app around your Shopify store and handles submission after you approve it.",
  },
  {
    slug: "ai-agent-workforce",
    chapterId: "goals",
    name: "AI Agent Workforce",
    description: "Turn your Shopify order history into campaigns you can approve.",
    headline: "Give every campaign a clear job",
    introduction: "Your Retention, Conversion, and Order Value agents start with your Shopify order history. They propose personalized offers and follow-up within the rules you set.",
  },
  {
    slug: "rewards-programs",
    chapterId: "rewards",
    name: "Rewards Programs",
    description: "Give shoppers more reasons to place their next order.",
    headline: "Turn a first purchase into a regular habit",
    introduction: "Offer points, VIP tiers, referrals, reviews, and welcome offers across the shopping experience. Use what shoppers earn and redeem to make follow-up more relevant.",
  },
] as const

export type Product = (typeof products)[number]

export const siteLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/support", label: "Support" },
] as const
