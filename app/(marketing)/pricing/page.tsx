import type { Metadata } from "next"
import PricingPlans from "./PricingPlans"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Compare Free, Growth, Pro, and Custom access to Customer Rewards, AI Agent Workforce, and Mobile App.",
  alternates: { canonical: "/pricing" },
}

export default function PricingPage() {
  return <PricingPlans />
}
