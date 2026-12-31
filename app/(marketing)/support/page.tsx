import type { Metadata } from "next"
import Link from "next/link"
import styles from "@/components/lander/redesign/Marketing.module.css"

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Devotly setup, AI Agent Workforce campaigns, loyalty rewards, pricing, and your account. Email support, replies within two business days.",
  alternates: { canonical: "/support" },
}

const questions = [
  { id: "shopify-app", question: "What do I need for the mobile app?", answer: "Start with an existing Shopify store. Devotly builds the iOS and Android app from your catalog, brand, and checkout, and prepares it for submission under your own Apple Developer account, with guided steps for the parts only you can do in Shopify.", href: "/products/mobile-app", link: "Mobile app details" },
  { id: "campaign-approval", question: "Who approves agent campaigns?", answer: "You set the guardrails — maximum discount, margin floor, channels, and messaging limits — and the agents design, send, and re-optimize campaigns automatically inside them. Every change is recorded in a plain-language log, and you can pause an agent or tighten its limits at any time.", href: "/products/ai-agent-workforce", link: "Agent Workforce details" },
  { id: "rewards-help", question: "How do shoppers earn rewards?", answer: "Shoppers can earn points on orders, unlock VIP tiers, refer friends, and write verified reviews. Welcome offers can also help turn first visits into first purchases.", href: "/products/rewards-programs", link: "Rewards details" },
  { id: "pricing-help", question: "How does pricing work?", answer: "Free is $0 for up to 200 orders a month. Growth is $299 a month ($239 billed annually) with one AI agent and your done-for-you mobile app. Pro is $599 a month ($479 billed annually) with all three agents. Paid plans include a 30-day free trial and are billed through Shopify.", href: "/pricing", link: "View pricing" },
]

export default function SupportPage() {
  return (
    <>
      <header className={styles.pageIntro}>
        <p className={styles.eyebrow}>Support</p>
        <h1>Find answers about <em>Devotly</em></h1>
        <p>Get help with setup, agent campaigns, rewards, billing, or your account. Email <a href="mailto:play3dinc@gmail.com">play3dinc@gmail.com</a> — we aim to reply within two business days, Monday to Friday, Toronto time.</p>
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
          <h2>Contact support</h2>
          <p>Email <a href="mailto:play3dinc@gmail.com">play3dinc@gmail.com</a> with your store domain and a screenshot of what you see. We aim to reply within two business days, Monday to Friday, Toronto time.</p>
          <ul className={styles.linkList}>
            <li><Link href="/book-a-call">Book a call →</Link></li>
            <li><Link href="/privacy">Privacy policy →</Link></li>
            <li><Link href="/terms">Terms of Service →</Link></li>
            <li><Link href="/coupon-book">Digital Coupon Book →</Link></li>
          </ul>
        </aside>
      </div>
    </>
  )
}
