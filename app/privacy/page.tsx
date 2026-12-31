import type { Metadata } from "next"
import Footer from "@/components/lander/Footer.jsx"
import Nav from "@/components/lander/Nav.jsx"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Devotly collects, uses, shares, and retains information for Shopify merchants and their shoppers.",
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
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
              Devotly Privacy Policy
            </h1>
            <p className="mt-4 text-sm font-semibold text-[var(--dev-muted)]">
              Last updated: December 31, 2026 ·{" "}
              <a href="https://devotly.app" className="text-[var(--dev-accent)] hover:underline">
                devotly.app
              </a>
            </p>

            <div className="privacy-prose mt-10 space-y-6 text-[15px] leading-relaxed text-[var(--dev-muted)]">
              <p>
                Devotly is a loyalty app for Shopify merchants. It runs a merchant’s loyalty program (points, rewards,
                referrals, reviews, and welcome offers), its AI Agent Workforce campaigns (personalized offers such as
                win-back, order-value, and first-purchase campaigns), and its done-for-you mobile app. This policy
                explains what information Devotly collects, how it is used, who it is shared with, how long it is kept,
                and the choices you have.
              </p>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">1. Who we are and what this policy covers</h2>
                <p>Devotly is a loyalty and retention app for Shopify merchants. It runs a merchant’s loyalty program (points, rewards, referrals, reviews, and welcome offers), its AI Agent Workforce campaigns (the Conversion, Retention, and Order Value Agents), and a done-for-you mobile app for the merchant’s store.</p>
                <p>This policy covers the Devotly Shopify app and merchant admin, the customer-facing loyalty surfaces on a merchant’s store (including the welcome offer, loyalty launcher, rewards pages, and checkout, post-purchase, and point-of-sale offers), the merchant’s Devotly mobile app, and the Devotly web pixel.</p>
                <p><strong>Roles.</strong> For shopper information, the merchant is the business/controller that decides why the information is collected, and Devotly acts as the merchant’s service provider/processor, handling the information only to provide the service the merchant configured. For merchant account information, Devotly is the controller. Devotly does not sell personal information, does not share it for third-party advertising, and does not combine a shopper’s activity across different merchants’ stores.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">2. Information we collect</h2>
                <p><strong>From merchants (shop owners).</strong> Shop domain, store name, currency, and timezone; the settings the merchant configures in Devotly (loyalty rules, reward values, campaign guardrails and caps, offer settings, and mobile-app settings); contact details the merchant provides for support and account notices; and subscription status. Subscription charges are billed by Shopify on the merchant’s Shopify invoice — Devotly never collects or stores merchant payment-card details.</p>
                <p><strong>Store data read through Shopify, with the merchant’s permission.</strong> When a merchant installs Devotly, Shopify asks them to approve specific permissions. Devotly reads only what those permissions allow: products and inventory (to build offers and bundles), orders and checkouts (to credit points, measure repeat purchases and order value, and run win-back and order-value campaigns), discounts (to create the single-use reward and offer codes shoppers redeem), customers (see below), themes (to detect whether the Devotly storefront embed is placed), and reports. Devotly does not request permission to read or change a merchant’s products, locations, or sales channels, and it does not write to the merchant’s theme.</p>
                <p><strong>Customer name and email from Shopify.</strong> Devotly reads a customer’s name and email address from Shopify for three purposes only: to greet the shopper by first name and address campaign and review-request email the shopper opted in to; to show the merchant which customer a message or referral belongs to in the Devotly admin; and to link a loyalty member to their Shopify customer record so points are credited once and not duplicated. Devotly does not read shopper phone numbers or street addresses from Shopify, and does not use Shopify customer data for advertising.</p>
                <p><strong>From shoppers directly.</strong> When a shopper joins a merchant’s loyalty program, opts in to offers, or signs in, Devotly collects the information the shopper provides — typically name and email address, and a phone number only if the shopper chooses SMS offers. Loyalty activity is recorded: points earned and redeemed, rewards claimed, referrals sent and completed, welcome-offer participation, and offer codes issued and redeemed.</p>
                <p><strong>Order history.</strong> A shopper’s orders with that merchant (items, totals, discounts, refunds, and dates) are used to calculate points, determine loyalty tier and recency, measure repeat-purchase rate and average order value for the merchant, and personalize offers within the caps the merchant sets.</p>
                <p><strong>Reviews and media.</strong> If a merchant enables reviews, a signed-in shopper may submit a rating, written review, and optional photos or video. Reviews are submitted only by logged-in customers, are shown publicly only after merchant approval and the shopper’s explicit consent to display, and may earn the reward the merchant configured. Media files are stored in Devotly’s cloud storage and served to the merchant’s storefront and app.</p>
                <p><strong>Mobile app sign-in.</strong> Shoppers sign in to a merchant’s Devotly mobile app through Shopify’s customer-account sign-in page. Shopify verifies the shopper and returns a signed identity token; Devotly never sees or stores the shopper’s password. Push-notification tokens are stored per member and device so the merchant can send notifications the shopper opted in to.</p>
                <p><strong>Automatically, through the Devotly pixel (with consent).</strong> The pixel observes storefront activity so loyalty and campaigns can respond to what shoppers do. It collects only these events, and only when the shopper’s consent permits: page_viewed, product_viewed, collection_viewed, search_submitted, product_added_to_cart, product_removed_from_cart, cart_viewed, checkout_started, and checkout_completed. Each event carries an opaque visitor identifier (random, not derived from the shopper’s device or address), a session identifier, the page address, the referring page, and a general device/browser class. The pixel does not collect payment information, checkout contact or address details, form contents, or keystrokes; it does not fingerprint devices, does not use IP addresses to identify shoppers, and does not track shoppers across different stores.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">3. How we use information</h2>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong>Run the loyalty program:</strong> enroll members, track points and tiers, issue and redeem rewards and single-use codes, run referrals, welcome offers, and reviews, and show rewards in the storefront, checkout, point of sale, and mobile app.</li>
                  <li><strong>Personalize offers (AI Agent Workforce):</strong> decide which offer to show a shopper and when, within the discount, margin, and frequency caps the merchant sets. The agents work from minimized inputs — purchase patterns, recency, and opaque customer identifiers — not from shoppers’ names or email addresses, and every offer is bounded by the merchant’s guardrails.</li>
                  <li><strong>Analytics for the merchant:</strong> measure repeat-purchase rate, conversion rate, and average order value, and compare them with published industry benchmarks. Reporting to the merchant is aggregated; strategy internals are not exposed to shoppers.</li>
                  <li><strong>Send messages the shopper asked for:</strong> email, SMS, and push notifications for loyalty and campaign purposes, only where the shopper has opted in. Campaign email is sent from an address on Devotly’s authenticated sending domain in the merchant’s store name, with replies directed to the merchant, an unsubscribe link in every marketing email, and the merchant’s mailing address in the footer. SMS is sent under the merchant’s own sender identity, never as Devotly.</li>
                  <li><strong>Support, security, and legal compliance:</strong> respond to merchant and shopper requests, prevent fraud and duplicate reward crediting, enforce merchant guardrails and plan limits, and comply with legal obligations, including Shopify’s privacy-webhook requirements.</li>
                </ul>
                <p>Devotly uses personal information only for the purposes above. It is never sold, rented, or used to build advertising profiles.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">4. Consent and choice</h2>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong>Pixel consent:</strong> the pixel respects the consent a shopper gives through the store’s consent controls, as enforced by Shopify. Consent is checked when each event is sent, separately for analytics and marketing purposes; if a shopper declines, the pixel sends nothing for the declined purpose.</li>
                  <li><strong>Email and SMS:</strong> marketing email and SMS are opt-in only. SMS opt-in includes the disclosure required by law, including the TCPA disclosure shown on the welcome-offer SMS step. A shopper can opt out at any time using the unsubscribe link in an email or by replying STOP to an SMS; opt-outs are honored before any further send.</li>
                  <li><strong>Loyalty membership:</strong> shoppers opt in to join a merchant’s program and can leave at any time by contacting the merchant or Devotly (Section 9). Leaving stops campaign messages; points and rewards are handled under the merchant’s program terms.</li>
                  <li><strong>Push notifications:</strong> shoppers opt in through their device and can turn notifications off in device settings or in the merchant’s mobile app.</li>
                  <li><strong>Reviews:</strong> submitting a review and consenting to its display are separate, explicit choices; a review without display consent is never shown publicly.</li>
                </ul>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">5. Who we share information with</h2>
                <p>Devotly shares information only as needed to provide the service, with these service providers (sub-processors), each bound to use it only for that purpose:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong>Shopify Inc.</strong> — the commerce platform Devotly runs on. Devotly reads store data through Shopify’s APIs with only the permissions the merchant approves; Shopify bills the merchant’s subscription and hosts shopper sign-in.</li>
                  <li><strong>Google Cloud / Firebase</strong> — hosting, database, backend functions, and media storage for the Devotly app.</li>
                  <li><strong>SendGrid (Twilio SendGrid)</strong> — delivery of loyalty and campaign email.</li>
                  <li><strong>Twilio</strong> — delivery of SMS under the merchant’s sender identity.</li>
                  <li><strong>OpenAI</strong> — the AI provider behind the Agent Workforce. It receives only minimized, de-identified inputs (purchase patterns and opaque identifiers, not names or email addresses) through a paid API that does not train on API inputs by default.</li>
                  <li><strong>Apple and Google</strong> — push-notification delivery to shoppers’ devices, and app distribution for merchants’ mobile apps.</li>
                </ul>
                <p>Information may also be disclosed if required by law, or to protect the safety and security of Devotly, a merchant, or a shopper. If Devotly is involved in a merger or acquisition, affected merchants will be notified before their information is transferred under a different policy.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">6. Data retention and deletion</h2>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong>Pixel/event data:</strong> raw event records are kept for 13 months, then deleted; aggregated counts derived from events are kept while the merchant remains subscribed.</li>
                  <li><strong>Loyalty and customer data:</strong> kept while the merchant uses Devotly and the shopper remains enrolled in that merchant’s program.</li>
                  <li><strong>Reviews and media:</strong> kept while the merchant uses Devotly, or until the shopper or merchant deletes them.</li>
                  <li><strong>On uninstall:</strong> access tokens are deleted immediately and campaign sending stops. Loyalty data is retained for up to 90 days so a reinstall can restore the program, then purged.</li>
                  <li><strong>On Shopify erasure requests:</strong> when Shopify sends a customer-redact or shop-redact request, Devotly deletes or redacts the relevant personal information from its systems, including loyalty records, message history, and pixel identifiers for that customer. Customer data-request exports are made available to the merchant in the Devotly admin for delivery to the shopper.</li>
                  <li><strong>On a direct erasure request:</strong> Devotly deletes or redacts the requester’s personal information, including with the sub-processors in Section 5 where applicable, subject to records the law requires be kept (for example, billing records held by Shopify).</li>
                </ul>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">7. Data security</h2>
                <p>Devotly collects only the information needed to run the service and minimizes personal information wherever possible: the AI agents work from patterns and opaque identifiers, analytics are aggregated, and customer name and email are read only for the purposes in Section 2. Shopify access tokens are encrypted at rest with authenticated encryption; data is transmitted over encrypted connections; webhook and API requests are authenticated and signature-verified; access to production systems is limited to authorized personnel and logged; and each backend function is restricted to the data it needs. No method of transmission or storage is completely secure, and Devotly cannot guarantee absolute security, but it takes reasonable administrative, technical, and physical measures to protect the information it holds, and will notify affected merchants without undue delay if a breach affecting their data is confirmed.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">8. International transfers and your rights</h2>
                <p>Devotly is based in Canada, and its service providers may process information in Canada and the United States, including through Google Cloud/Firebase, SendGrid, Twilio, and OpenAI. Where information is transferred across borders, Devotly relies on the safeguards provided by those providers and by applicable law.</p>
                <p>Depending on where you live, you may have the right to access, correct, delete, or receive a copy of your personal information; to opt out of marketing; to withdraw consent; and to limit or object to certain processing. These rights apply under, among others, Canada’s PIPEDA and CASL, the EU/UK GDPR, and California’s CCPA/CPRA. Devotly does not sell personal information or share it for cross-context behavioral advertising, so there is nothing to opt out of on that front.</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong>Shoppers:</strong> to exercise your rights over information in a merchant’s loyalty program, contact the merchant directly, or contact Devotly using Section 9 and Devotly will pass the request to the merchant and action what it holds.</li>
                  <li><strong>Merchants:</strong> to exercise your rights over your shop’s Devotly data, or to request its deletion, contact Devotly using Section 9. Uninstalling Devotly also triggers the deletion process in Section 6.</li>
                </ul>
                <p>Devotly will respond to a verifiable request within the timeframe required by applicable law, and will not discriminate against anyone for exercising their rights.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">9. Contact us</h2>
                <p>If you have questions about this policy, or wish to exercise your rights, contact Devotly:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong>Email:</strong> play3dinc@gmail.com</li>
                  <li><strong>Mailing address:</strong> 9 Kemano Road, Aurora, Ontario, Canada</li>
                  <li><strong>Website:</strong> devotly.app</li>
                </ul>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">10. Children</h2>
                <p>Devotly is a service for businesses (merchants) and is not directed at children. Devotly does not knowingly collect personal information from children under 13 (or under 16 where that threshold applies). If a merchant’s store serves children, the merchant is responsible for ensuring it has the necessary consents for any information it collects through Devotly. If you believe Devotly has collected information from a child, contact Devotly using Section 9 and it will be deleted.</p>
              </section>
              <section className="space-y-4 pt-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[var(--dev-ink)]">11. Changes to this policy</h2>
                <p>Devotly may update this policy from time to time, for example when the service changes or the law changes. The updated policy will be posted on this page with a new “Last updated” date, and material changes will be notified to merchants through the Devotly admin or by email where appropriate. Continued use of Devotly after an update takes effect constitutes acceptance of the updated policy.</p>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
