import type { Metadata } from "next"
import Link from "next/link"
import styles from "@/components/lander/redesign/Marketing.module.css"

export const metadata: Metadata = {
  title: "Support",
  description: "Find answers about Devotly’s mobile app, AI agents, loyalty rewards, pricing, and Coupon Book account access.",
  alternates: { canonical: "/support" },
}

const questions = [
  { id: "shopify-app", question: "What do I need for the mobile app?", answer: "Start with an existing Shopify store. Devotly uses your catalog, brand, and checkout, builds the iOS and Android app, and handles submission after you approve it.", href: "/products/mobile-app", link: "Mobile app details" },
  { id: "campaign-approval", question: "Who approves agent campaigns?", answer: "You approve what goes live. Agents propose campaigns based on your order history and work within your discount, channel, and messaging limits.", href: "/products/ai-agent-workforce", link: "Agent Workforce details" },
  { id: "rewards-help", question: "How do shoppers earn rewards?", answer: "Shoppers can earn points on orders, unlock VIP tiers, refer friends, and write verified reviews. Welcome offers can also help turn first visits into first purchases.", href: "/products/rewards-programs", link: "Rewards details" },
  { id: "pricing-help", question: "How does pricing work?", answer: "Pricing for the Shopify products depends on your store setup. The standalone Digital Coupon Book has a separate monthly subscription.", href: "/pricing", link: "View pricing" },
]

export default function SupportPage() {
  return (
    <>
      <header className={styles.pageIntro}>
        <p className={styles.eyebrow}>Support</p>
        <h1>Find answers about <em>Devotly</em></h1>
        <p>Get help with setup, campaign approvals, rewards, or managing your Coupon Book account.</p>
      </header>
      <div className={styles.detailGrid}>
        <section className={styles.faq} aria-label="Frequently asked questions">
          {questions.map(({ id, question, answer, href, link }) => (
            <details key={id} id={id} name="support-question" className={styles.glassCard} open={id === "pricing-help"}>
              <summary>{question}</summary>
              <p>{answer}</p>
              <Link className={styles.textLink} href={href}>{link} →</Link>
            </details>
          ))}
        </section>
        <aside className={styles.glassCard}>
          <h2>Coupon Book account</h2>
          <p>Open your dashboard to manage offers, customers, and billing.</p>
          <ul className={styles.linkList}>
            <li><Link href="/coupon-book/admin">Open your dashboard →</Link></li>
            <li><Link href="/coupon-book">Coupon Book information →</Link></li>
            <li><Link href="/privacy">Privacy policy →</Link></li>
          </ul>
        </aside>
      </div>
    </>
  )
}
