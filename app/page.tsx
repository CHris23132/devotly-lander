import type { Metadata } from "next"
import Footer from "@/components/lander/Footer.jsx"
import RedesignHero from "@/components/lander/redesign/Hero.jsx"
import RedesignNav from "@/components/lander/redesign/RedesignNav"
import ScrollJourney from "@/components/lander/redesign/ScrollJourney.jsx"
import journeyStyles from "@/components/lander/redesign/Journey.module.css"

export const metadata: Metadata = {
  title: { absolute: "Devotly — AI Operator for Shopify retention" },
  description:
    "Win back customers, increase repeat purchases, and run loyalty plus a done-for-you Shopify mobile app.",
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen antialiased">
      <RedesignNav />
      <div className={`lander-page ${journeyStyles.texturedPage}`}>
        <main id="main">
          <RedesignHero />
          <ScrollJourney />
        </main>
        <Footer />
      </div>
    </div>
  )
}
