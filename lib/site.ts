export function siteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "")
  if (fromEnv && !fromEnv.includes("localhost")) return fromEnv
  return "https://www.devotly.app"
}

export const SITE_NAME = "Devotly"

export const SITELINK_PAGES = [
  {
    name: "Products",
    path: "/products",
    description: "Shopify mobile app, AI agents, and rewards programs.",
  },
  {
    name: "How It Works",
    path: "/how-it-works",
    description: "Connect your Shopify store, set rules, and approve campaigns.",
  },
  {
    name: "Pricing",
    path: "/pricing",
    description: "Compare Free, Growth, Pro, and Custom Devotly plans.",
  },
  {
    name: "Book a Call",
    path: "/book-a-call",
    description: "Tell us about your Shopify store and book a Devotly call.",
  },
  {
    name: "Support",
    path: "/support",
    description: "Answers about the mobile app, AI agents, rewards, and pricing.",
  },
  {
    name: "Coupon Book",
    path: "/coupon-book",
    description: "Digital coupon books sent by text to win back past customers.",
  },
] as const
