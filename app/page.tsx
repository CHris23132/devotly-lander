import Footer from "@/components/lander/Footer.jsx"
import Goals from "@/components/lander/Goals.jsx"
import HowItWorks from "@/components/lander/HowItWorks.jsx"
import NativeApp from "@/components/lander/NativeApp.jsx"
import RedesignHero, { RedesignNav } from "@/components/lander/redesign/Hero.jsx"
import Onboarding from "@/components/lander/Onboarding.jsx"
import Pillars from "@/components/lander/Pillars.jsx"

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen antialiased">
      <RedesignNav />
      <div className="lander-page">
        <main id="main">
          <RedesignHero />
          <Pillars />
          <HowItWorks />
          <Goals />
          <Onboarding />
          <NativeApp />
        </main>
        <Footer />
      </div>
    </div>
  )
}
