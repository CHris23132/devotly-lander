import Footer from "@/components/lander/Footer.jsx"
import RedesignHero from "@/components/lander/redesign/Hero.jsx"
import RedesignNav from "@/components/lander/redesign/RedesignNav"
import ScrollJourney from "@/components/lander/redesign/ScrollJourney.jsx"
import journeyStyles from "@/components/lander/redesign/Journey.module.css"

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
