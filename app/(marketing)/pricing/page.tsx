import type { Metadata } from "next"
import PricingPlans from "./PricingPlans"

export const metadata: Metadata = {
  title: "Pricing | Devotly",
  description: "Compare Free, Growth, Pro, and Custom access to Customer Rewards, AI Agent Workforce, and Mobile App.",
}

export default function PricingPage() {
  return <PricingPlans />
}
