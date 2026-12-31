import type { Metadata } from "next"
import Footer from "@/components/lander/Footer.jsx"
import Nav from "@/components/lander/Nav.jsx"

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The merchant agreement for Devotly: plans and Shopify billing, AI agent guardrails, messaging rules, mobile app, data handling, and liability.",
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return (
    <div id="top" className="lander-page min-h-screen antialiased">
      <Nav />
      <main id="main">
        <article className="border-b border-[var(--dev-ink)] bg-[var(--dev-paper)]">
          <div className="shell max-w-3xl py-14 sm:py-16 lg:py-20">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--dev-accent)]">
              Legal
            </p>
            <h1 className="mt-3 text-[clamp(2.4rem,5vw,3.6rem)] font-extrabold tracking-[-0.05em] text-[var(--dev-ink)]">
              Devotly Terms of Service
            </h1>
            <p className="mt-4 text-sm font-semibold text-[var(--dev-muted)]">
              Last updated: December 31, 2026 ·{" "}
              <a href="https://devotly.app" className="text-[var(--dev-accent)] hover:underline">
                devotly.app
              </a>
            </p>

            <div className="privacy-prose mt-10 space-y-6 text-[15px] leading-relaxed text-[var(--dev-muted)]">
              <p>
                These Terms govern a merchant’s use of Devotly, the loyalty and AI Agent Workforce app for Shopify.
                They cover plans and billing, what the agents may do within your guardrails, messaging rules, the
                mobile app, data handling, and liability.
              </p>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">1. Agreement and who it covers</h2>
                <p>These Terms of Service (“Terms”) are an agreement between Devotly (“Devotly”, “we”, “us”) and the merchant that installs or uses the Devotly Shopify app, merchant admin, storefront and checkout surfaces, mobile-app services, or related services (together, the “Service”). By installing or using the Service, the merchant (“you”) agrees to these Terms and to the Devotly Privacy Policy. If you do not agree, do not install or use the Service.</p>
                <p>You must be authorized to bind the store and business you install Devotly on, and to grant the Shopify permissions the app requests. Shoppers who join your loyalty program are your customers; your program rules govern their points and rewards, and nothing in these Terms makes Devotly a party to your sales.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">2. The Service</h2>
                <p>Devotly provides a loyalty program (points, tiers, rewards, referrals, reviews, and welcome offers), AI Agent Workforce campaigns (Conversion, Retention, and Order Value Agents), storefront, checkout, post-purchase, and point-of-sale surfaces, messaging tools, analytics, and, on eligible plans, a done-for-you mobile app for your store. Features vary by plan, and some features depend on Shopify permissions, your theme, and third-party services.</p>
                <p>We may improve, change, or discontinue features. If a change materially reduces a paid feature you rely on, we will give reasonable notice through the Devotly admin or by email.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">3. Plans, billing, trial, and cancellation</h2>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong>Billing through Shopify.</strong> Paid subscriptions are billed by Shopify on your Shopify invoice through the Shopify Billing API. Devotly does not collect or store your payment-card details. Prices are in US dollars unless your Shopify invoice states otherwise; taxes are handled by Shopify.</li>
                  <li><strong>Plans and limits.</strong> Each plan states its monthly order band, agent allowance, and monthly messaging-action cap (one action is one email, SMS, or push send). Order bands are a soft upgrade trigger, not a cutoff: exceeding your band does not stop your program, and we may prompt you to upgrade. Messaging sends stop when the monthly action cap is reached and resume in the next cycle or on upgrade.</li>
                  <li><strong>Free trial.</strong> Paid plans include a 30-day free trial, once per store. If you do not cancel before the trial ends, Shopify begins charging the plan you selected. Annual billing is charged once per year at the discounted rate shown at checkout.</li>
                  <li><strong>Cancellation and downgrade.</strong> You may cancel or downgrade at any time in the Devotly admin or by uninstalling. Access continues to the end of the paid period, after which your store moves to the Free plan (or is disconnected, if uninstalled). Fees already charged by Shopify are non-refundable except where Shopify policy or law requires otherwise.</li>
                  <li><strong>Price changes.</strong> We may change plan prices with at least 30 days’ notice; changes apply from your next renewal and never retroactively to a period already paid.</li>
                </ul>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">4. AI Agent Workforce and campaign autonomy</h2>
                <p>The agents design, send, and periodically re-optimize campaigns automatically within the guardrails you set: maximum discount, margin floor, offer caps, channels, and messaging-action limits. Routine optimization inside those guardrails does not wait for your approval; every change is recorded in a plain-language log in the admin, and you may pause an agent or tighten its guardrails at any time.</p>
                <p>You are responsible for the guardrails you set and for the offers your store honors. Devotly does not guarantee revenue, conversion, retention, or return on investment; benchmarks and projections shown in the Service are estimates based on your store data and published industry references, not promises. Discount codes Devotly creates are single-use and bounded by your caps, but you should review campaign activity regularly, as you would any automated system spending discount.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">5. Messaging and acceptable use</h2>
                <p>You may send email, SMS, and push messages through Devotly only to shoppers who have opted in as required by applicable law (including CASL, CAN-SPAM, and TCPA), and only for your own store’s loyalty and campaign purposes. Campaign email is sent from an address on Devotly’s authenticated sending domain in your store name, with replies to you, an unsubscribe link, and your mailing address in the footer; you must keep that address accurate. SMS is sent under your own sender identity and registration; Devotly is not the SMS sender of record.</p>
                <p>You must not use the Service to send spam or deceptive offers, to message purchased or scraped lists, to impersonate another business, to harass or discriminate, to infringe intellectual-property or privacy rights, or to interfere with the Service or Shopify. We may suspend messaging or the Service immediately if your use creates legal, deliverability, or platform risk, and we will tell you why.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">6. Mobile app</h2>
                <p>On eligible plans, Devotly builds a mobile app for your store from its master codebase and prepares it for submission. The app is published under your own Apple Developer (and, where applicable, Google Play) account, with delegate access granted to Devotly for build and submission support; you remain the account holder, are responsible for those accounts’ fees and compliance, and submit or approve submission as the store requires. Apple and Google review decisions are outside Devotly’s control. Sole proprietors who cannot enroll as an organization may be limited to storefront features.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">7. Your responsibilities</h2>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Keep your Shopify store, theme embed placement, customer-account sign-in setup, and Devotly settings accurate and complete; some setup steps can only be done by you in Shopify, and Devotly provides guided instructions for them.</li>
                  <li>Honor points, rewards, and codes your program issues, and maintain shopper-facing program terms (earning, expiry, and any limits) consistent with consumer-protection law.</li>
                  <li>Obtain and record the consents your campaigns rely on, and handle shopper requests about your program; Devotly supports you with the tools and exports described in the Privacy Policy.</li>
                  <li>Keep account credentials secure and ensure only authorized staff access your store and Devotly admin.</li>
                </ul>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">8. Data and privacy</h2>
                <p>Devotly handles personal information as described in the Privacy Policy: for shopper data, you are the controller and Devotly is your service provider/processor, acting only on your configuration and instructions. You grant Devotly the right to process your store and shopper data as needed to provide the Service, including through the sub-processors listed in the Privacy Policy. Devotly does not sell personal information or combine shopper activity across stores.</p>
                <p>On uninstall, access tokens are deleted immediately, sending stops, and loyalty data is retained for up to 90 days so a reinstall can restore your program, then purged, subject to Shopify erasure requests, which are actioned immediately. Export anything you need before that window closes.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">9. Intellectual property and feedback</h2>
                <p>Devotly and its licensors own the Service, software, agent systems, and documentation. You own your store content, brand assets, product data, and customer relationships, and you grant Devotly a limited license to use them only to provide the Service (including displaying your branding in your storefront surfaces and mobile app). Reviews and media shoppers submit through your program are governed by the consent they gave and your program terms. If you send us feedback or suggestions, we may use them without obligation to you.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">10. Third-party services</h2>
                <p>The Service depends on Shopify and on providers such as Google Cloud/Firebase, SendGrid, Twilio, OpenAI, Apple, and Google. Their outages, policy changes, review decisions, or API changes may affect the Service and are outside Devotly’s control. Your use of those platforms remains subject to their terms.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">11. Support</h2>
                <p>Support is provided by email at play3dinc@gmail.com and through devotly.app/support. We aim to respond within two business days, Monday to Friday, Toronto time. Support does not include custom development unless separately agreed in writing.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">12. Warranties, liability, and indemnity</h2>
                <p>The Service is provided “as is” and “as available”. To the maximum extent permitted by law, Devotly disclaims implied warranties of merchantability, fitness for a particular purpose, and non-infringement, and does not warrant that the Service will be uninterrupted or error-free or that campaigns will achieve any particular result.</p>
                <p>To the maximum extent permitted by law, neither party is liable for indirect, incidental, special, consequential, or punitive damages, or lost profits or revenue. Devotly’s total liability arising from the Service is capped at the amounts you paid for the Service in the three months before the event giving rise to the claim. Nothing in these Terms limits liability that cannot be limited by law.</p>
                <p>You will indemnify Devotly against claims arising from your products, program terms, shopper consents and lists, messaging content, and breach of these Terms or applicable law.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">13. Term, suspension, and termination</h2>
                <p>These Terms apply while you use the Service. You may stop at any time by cancelling and uninstalling. We may suspend or terminate access for material breach, non-payment through Shopify, legal or platform risk, or misuse under Section 5, with notice where practicable. Sections that by nature should survive — including billing for periods already provided, data handling, intellectual property, liability, and governing law — survive termination.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">14. Changes, governing law, and contact</h2>
                <p>We may update these Terms from time to time. Material changes will be posted on this page with a new “Last updated” date and notified through the Devotly admin or by email where appropriate; continued use after the effective date constitutes acceptance. If you do not agree to a material change, cancel before it takes effect.</p>
                <p>These Terms are governed by the laws of the Province of Ontario and the federal laws of Canada applicable there, without regard to conflict-of-laws rules. The parties consent to the exclusive jurisdiction of the courts located in Ontario, except that either party may seek injunctive relief in any competent court.</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong>Email:</strong> play3dinc@gmail.com</li>
                  <li><strong>Mailing address:</strong> 9 Kemano Road, Aurora, Ontario, Canada</li>
                  <li><strong>Website:</strong> devotly.app</li>
                </ul>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
