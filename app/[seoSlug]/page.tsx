// src/app/[seoSlug]/page.tsx
// Handles all hidden SEO content pages — not in nav but in sitemap

import { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { SEO_PAGES, FAQ_ITEMS } from "@/lib/seo-data";
import { generateMetadata as buildMeta } from "@/lib/metadata";
import {
  generateFAQSchema,
  generateProductSchema,
  generateBreadcrumbSchema,
  generateLocalBusinessSchema,
} from "@/lib/schema";
import { DOGWOOD_LOCATIONS } from "@/lib/seo-data";
import Link from "next/link";

interface Props {
  params: Promise<{ seoSlug: string }>;
}

export async function generateStaticParams() {
  return SEO_PAGES.map((p) => ({ seoSlug: p.slug }));
}

export async function generateMetadata(
  { params }: Props,
  _parent: ResolvingMetadata
): Promise<Metadata> {
  const { seoSlug } = await params;
  const page = SEO_PAGES.find((p) => p.slug === seoSlug);
  if (!page) return {};

  return buildMeta({
    title: page.title,
    description: page.description,
    slug: page.slug,
    keywords: page.keywords,
  });
}

export default async function SEOPage({ params }: Props) {
  const { seoSlug } = await params;
  const page = SEO_PAGES.find((p) => p.slug === seoSlug);
  if (!page) notFound();

  // Pick FAQ content
  const faqData = pickFAQs(seoSlug);

  // Build schema
  const faqSchema = faqData.length ? generateFAQSchema(faqData) : null;
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: page.h1, url: `/${page.slug}` },
  ]);
  const productSchema =
    page.schemaType === "Product"
      ? generateProductSchema({
          name: "Supercuts Men's Haircut",
          description:
            "Professional men's haircut by licensed stylists at Supercuts salons.",
          lowPrice: 18,
          highPrice: 28,
        })
      : null;
  const localSchema =
    page.schemaType === "LocalBusiness" && DOGWOOD_LOCATIONS[0]
      ? generateLocalBusinessSchema(DOGWOOD_LOCATIONS[0])
      : null;

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      )}
      {localSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Minimal header on SEO pages */}
      <header
        style={{
          background: "var(--sc-red)",
          padding: "0.75rem 0",
          borderBottom: "3px solid var(--sc-red-dark)",
        }}
      >
        <div
          className="container"
          style={{ display: "flex", alignItems: "center" }}
        >
          <Link
            href="/"
            style={{
              color: "white",
              fontFamily: "var(--font-display)",
              fontSize: "1.5rem",
              letterSpacing: "0.05em",
              textDecoration: "none",
            }}
          >
            ✂ SUPERCUTS.BOT
          </Link>
        </div>
      </header>

      <main className="seo-content">
        <nav
          aria-label="Breadcrumb"
          style={{ marginBottom: "1.5rem", fontSize: "0.9rem", color: "#888" }}
        >
          <Link href="/">Home</Link>
          <span style={{ margin: "0 0.5rem" }}>›</span>
          <span>{page.h1}</span>
        </nav>

        <article>
          <h1>{page.h1}</h1>
          <SEOPageContent slug={seoSlug} />

          {/* FAQ Section */}
          {faqData.length > 0 && (
            <section style={{ marginTop: "3rem" }}>
              <h2>Frequently Asked Questions</h2>
              <div role="list">
                {faqData.map((faq, i) => (
                  <details key={i} className="faq-item" open={i === 0}>
                    <summary className="faq-question">
                      <span>{faq.question}</span>
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p className="faq-answer">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* CTA block */}
          <div
            className="highlight-box"
            style={{ marginTop: "3rem", textAlign: "center" }}
          >
            <p
              style={{
                fontSize: "1.1rem",
                fontWeight: 600,
                marginBottom: "1rem",
              }}
            >
              Ready to book your Supercuts appointment?
            </p>
            <Link href="/" className="cta-btn">
              Find & Book My Nearest Location →
            </Link>
          </div>

          {/* Related pages */}
          <nav aria-label="Related guides" style={{ marginTop: "3rem" }}>
            <h2>More Supercuts Resources</h2>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
                marginTop: "1rem",
              }}
            >
              {SEO_PAGES.filter((p) => p.slug !== seoSlug)
                .slice(0, 5)
                .map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/${p.slug}`}
                      style={{
                        background: "var(--sc-gray)",
                        padding: "0.5rem 1rem",
                        borderRadius: "2rem",
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        color: "var(--sc-black)",
                        border: "1px solid var(--sc-border)",
                      }}
                    >
                      {p.h1.split("—")[0].trim()}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </article>
      </main>

      <footer
        style={{
          background: "var(--sc-black)",
          color: "#aaa",
          padding: "2rem 0",
          marginTop: "3rem",
        }}
      >
        <div className="container">
          <p style={{ fontSize: "0.85rem" }}>
            © {new Date().getFullYear()} Supercuts.bot — Dogwood Region Booking
            Hub
          </p>
        </div>
      </footer>
    </>
  );
}

// Pick relevant FAQs per page
function pickFAQs(slug: string) {
  if (slug.includes("price") || slug.includes("coupon"))
    return FAQ_ITEMS.pricing;
  if (slug.includes("booking") || slug.includes("appointment"))
    return FAQ_ITEMS.booking;
  if (slug.includes("hour")) return FAQ_ITEMS.hours;
  if (slug.includes("great-clips"))
    return [...FAQ_ITEMS.pricing, ...FAQ_ITEMS.booking];
  return [...FAQ_ITEMS.hours, ...FAQ_ITEMS.booking];
}

// Long-form content for each SEO page
function SEOPageContent({ slug }: { slug: string }) {
  const content: Record<string, React.ReactNode> = {
    "supercuts-near-me": (
      <>
        <div className="highlight-box">
          <strong>Quick Tip:</strong> Use the ZIP code finder on our homepage to
          instantly locate the nearest of the 53 Dogwood Supercuts — no account
          required.
        </div>
        <p>
          Looking for a <strong>Supercuts near you</strong>? You&apos;re in the
          right place. The Dogwood franchise operates 53 Supercuts salons across
          the region, meaning there&apos;s almost always a location within a
          short drive — whether you&apos;re at home, work, or running errands.
        </p>
        <h2>How to Find the Closest Supercuts</h2>
        <p>
          The fastest way to find your nearest location is to enter your ZIP
          code in our store finder above. It instantly shows you every Dogwood
          Supercuts ranked by distance, along with current hours, phone numbers,
          and a direct booking link.
        </p>
        <p>
          Alternatively, you can use Google Maps and search &quot;Supercuts near
          me&quot; — this will show all nearby locations with reviews and
          directions. The Dogwood franchise consistently earns strong ratings
          across its stores.
        </p>
        <h2>Why Choose a Dogwood Supercuts?</h2>
        <p>
          All 53 Dogwood locations are staffed by licensed cosmetologists
          trained in Supercuts&apos; signature cutting techniques. Each store
          offers:
        </p>
        <ul>
          <li>Walk-in haircuts with no appointment required</li>
          <li>Online check-in to minimize your wait time</li>
          <li>Men&apos;s, women&apos;s, and kids&apos; haircut services</li>
          <li>Shampoo, conditioning, and styling add-ons</li>
          <li>Transparent, flat-rate pricing</li>
        </ul>
        <h2>What to Expect at Your Visit</h2>
        <p>
          When you arrive, simply check in at the front desk or use the kiosk.
          If you booked online, your spot is already held. Wait times vary by
          location and time of day — weekday mornings and early afternoons are
          typically the least busy.
        </p>
        <p>
          Stylists will consult with you on your preferred style before
          starting. Bring a reference photo if you have a specific cut in mind.
          Most appointments take 15–30 minutes from check-in to completion.
        </p>
        <h2>Services Available at Most Dogwood Locations</h2>
        <ul>
          <li>Adult haircut (men&apos;s and women&apos;s)</li>
          <li>Children&apos;s haircut (12 and under)</li>
          <li>Shampoo and conditioner treatment</li>
          <li>Blow-dry styling</li>
          <li>Bang trim</li>
          <li>Beard/neck trim</li>
          <li>Hair color (select locations)</li>
        </ul>
        <p>
          All 53 Dogwood Supercuts locations accept major credit cards, Apple
          Pay, and Google Pay. Cash is also accepted at most stores.
        </p>
      </>
    ),
    "supercuts-haircut-prices": (
      <>
        <p>
          Wondering how much a <strong>Supercuts haircut costs</strong>?
          Here&apos;s a complete breakdown of current prices at Dogwood
          Supercuts locations. Prices are competitive and transparent — no
          hidden fees.
        </p>
        <div className="highlight-box">
          <strong>Heads up:</strong> Prices may vary slightly by location.
          Always confirm the price when you check in. These figures reflect
          typical Dogwood franchise pricing as of 2024.
        </div>
        <h2>Supercuts Price List 2024</h2>
        <ul>
          <li>
            <strong>Adult Haircut:</strong> $18 – $24
          </li>
          <li>
            <strong>Women&apos;s Haircut:</strong> $22 – $28
          </li>
          <li>
            <strong>Kids Haircut (12 &amp; under):</strong> $14 – $18
          </li>
          <li>
            <strong>Shampoo + Conditioner:</strong> $6 – $10
          </li>
          <li>
            <strong>Blow-Dry Styling:</strong> $8 – $12
          </li>
          <li>
            <strong>Bang Trim:</strong> $5 – $8
          </li>
          <li>
            <strong>Beard Trim:</strong> $6 – $10
          </li>
          <li>
            <strong>Full Hair Color:</strong> $60+
          </li>
          <li>
            <strong>Highlight Services:</strong> $55+
          </li>
        </ul>
        <h2>Are There Ways to Save at Supercuts?</h2>
        <p>
          Yes. Supercuts regularly offers promotions, and the Dogwood franchise
          runs its own seasonal deals. Check our{" "}
          <Link href="/supercuts-coupons">coupons page</Link> for current
          offers. Many locations also offer discounts for seniors, military, and
          students — just ask at the desk.
        </p>
        <h2>Is Supercuts Worth the Price?</h2>
        <p>
          For a quick, clean, professional cut, Supercuts offers excellent
          value. Licensed stylists perform every service, and the flat-rate
          pricing means you know what you&apos;re paying before you sit down.
          For complex style changes or specialty cuts, a full-service salon may
          be a better fit — but for regular trims and standard cuts, Supercuts
          is hard to beat at this price point.
        </p>
      </>
    ),
    "supercuts-coupons": (
      <>
        <p>
          Looking for <strong>Supercuts coupons</strong> or promo codes? This
          page tracks the latest deals available across all 53 Dogwood Supercuts
          locations so you can save on every visit.
        </p>
        <div className="highlight-box">
          <strong>Current Offer:</strong> Check-in online and mention this site
          for any active promotions at your local Dogwood Supercuts.
        </div>
        <h2>Where to Find Supercuts Coupons</h2>
        <ul>
          <li>
            <strong>Supercuts.com:</strong> The official site occasionally posts
            digital offers and email-exclusive promotions.
          </li>
          <li>
            <strong>Mailers &amp; local flyers:</strong> Dogwood franchise
            locations often distribute coupons through local mailers.
          </li>
          <li>
            <strong>RetailMeNot &amp; Honey:</strong> Aggregator sites sometimes
            list working promo codes for online bookings.
          </li>
          <li>
            <strong>Email list:</strong> Signing up for Supercuts emails
            typically delivers a first-visit discount.
          </li>
        </ul>
        <h2>Types of Supercuts Deals</h2>
        <ul>
          <li>$2–$5 off adult haircuts (seasonal)</li>
          <li>Kids cut discount bundles</li>
          <li>Weekday morning specials (ask in-store)</li>
          <li>Military and senior discounts (everyday, no coupon needed)</li>
          <li>Student discounts at select locations</li>
        </ul>
        <h2>Do Supercuts Coupons Expire?</h2>
        <p>
          Yes — most promotional coupons have an expiration date. Always check
          the fine print. In-store specials may have additional restrictions
          such as one-per-customer or specific service requirements.
        </p>
        <h2>Can You Use Coupons on Any Service?</h2>
        <p>
          Most coupons apply to standard adult or kids haircuts. Color services,
          shampoos, and styling add-ons are typically excluded unless
          specifically noted. When in doubt, call your local Dogwood Supercuts
          to confirm.
        </p>
      </>
    ),
    "supercuts-hours": (
      <>
        <p>
          Need to know what time your local <strong>Supercuts is open</strong>?
          Here&apos;s a complete guide to Dogwood Supercuts hours, including
          weekday, weekend, and holiday schedules.
        </p>
        <h2>Standard Supercuts Hours at Dogwood Locations</h2>
        <ul>
          <li>
            <strong>Monday – Friday:</strong> 9:00 AM – 8:00 PM
          </li>
          <li>
            <strong>Saturday:</strong> 9:00 AM – 7:00 PM
          </li>
          <li>
            <strong>Sunday:</strong> 10:00 AM – 6:00 PM
          </li>
        </ul>
        <div className="highlight-box">
          Hours may vary by individual location. Always confirm using the{" "}
          <Link href="/">store finder</Link> or call your local branch directly.
        </div>
        <h2>Supercuts Holiday Hours</h2>
        <p>
          Most Dogwood Supercuts locations remain open on major holidays with
          reduced hours. Here&apos;s a general guide:
        </p>
        <ul>
          <li>
            <strong>New Year&apos;s Day:</strong> Often open 10am–5pm
          </li>
          <li>
            <strong>Memorial Day:</strong> Typically open regular hours
          </li>
          <li>
            <strong>Independence Day:</strong> Reduced hours
          </li>
          <li>
            <strong>Labor Day:</strong> Typically open regular hours
          </li>
          <li>
            <strong>Thanksgiving:</strong> Closed or limited hours
          </li>
          <li>
            <strong>Christmas Eve:</strong> Often close early (4–5pm)
          </li>
          <li>
            <strong>Christmas Day:</strong> Closed at most locations
          </li>
        </ul>
        <h2>How to Check Live Hours</h2>
        <p>
          The most reliable way to confirm current hours is through the store
          finder on this site, Google Maps, or by calling the location directly.
          Real-time hours are especially useful around holidays when schedules
          shift.
        </p>
        <h2>Best Time to Visit Supercuts</h2>
        <p>
          Weekday mornings (9am–noon) are typically the least busy at Dogwood
          Supercuts locations. Saturdays between 10am–2pm and Sunday afternoons
          tend to have the longest wait times. Booking online in advance is the
          best way to guarantee a short wait at any hour.
        </p>
      </>
    ),
    "supercuts-mens-haircuts": (
      <>
        <p>
          Supercuts offers a range of <strong>men&apos;s haircuts</strong>{" "}
          performed by licensed stylists who understand both classic and
          contemporary styles. Whether you want a simple trim or a complete
          style change, here&apos;s everything you need to know about men&apos;s
          cuts at Dogwood Supercuts.
        </p>
        <h2>Popular Men&apos;s Haircut Styles at Supercuts</h2>
        <ul>
          <li>
            <strong>Classic Taper:</strong> Clean fade on the sides, natural
            length on top
          </li>
          <li>
            <strong>Crew Cut:</strong> Short all-around with minimal styling
            required
          </li>
          <li>
            <strong>Buzz Cut:</strong> Uniform length, low-maintenance and sharp
          </li>
          <li>
            <strong>Fade (Low, Mid, High):</strong> Graduated cut popular for
            modern looks
          </li>
          <li>
            <strong>Scissor Cut:</strong> For textured, layered styles with more
            length
          </li>
          <li>
            <strong>Undercut:</strong> Long on top, short and defined on sides
          </li>
        </ul>
        <h2>What&apos;s Included in a Men&apos;s Supercuts Haircut?</h2>
        <p>
          A standard men&apos;s haircut at Supercuts includes a consultation,
          the cut itself, and a neck cleanup. Shampoo, conditioning, and
          blow-dry are available as add-ons. Beard and neck trims are also
          offered at most Dogwood locations.
        </p>
        <h2>How Long Does a Men&apos;s Haircut Take at Supercuts?</h2>
        <p>
          Most men&apos;s cuts take between 15 and 25 minutes. If you add a
          shampoo, the total appointment is typically 30–40 minutes. Online
          booking helps you get in and out faster by reserving your slot.
        </p>
        <h2>Tips for Your Supercuts Visit</h2>
        <ul>
          <li>
            Bring a photo of the style you want — stylists appreciate a
            reference
          </li>
          <li>
            Mention any specific preferences upfront (texture, taper length,
            etc.)
          </li>
          <li>Book online to minimize wait time</li>
          <li>Check for active coupons before your visit</li>
        </ul>
      </>
    ),
    "supercuts-kids-haircuts": (
      <>
        <p>
          Supercuts is a trusted choice for <strong>kids&apos; haircuts</strong>
          , offering affordable pricing, experienced stylists, and a welcoming
          environment for children of all ages. Here&apos;s what parents need to
          know before bringing their child in.
        </p>
        <h2>How Much Is a Kids&apos; Haircut at Supercuts?</h2>
        <p>
          Kids&apos; haircuts (ages 12 and under) are typically priced at
          $14–$18 at Dogwood Supercuts locations. This is significantly less
          than most standalone salons and includes the same professional
          service.
        </p>
        <h2>What Age Is Considered a &quot;Kids Cut&quot; at Supercuts?</h2>
        <p>
          Most Dogwood Supercuts apply the kids&apos; rate for children 12 years
          old and under. Children 13 and older are typically charged the adult
          rate. Confirm with your location when booking.
        </p>
        <h2>Is Supercuts Good for Toddlers and Young Children?</h2>
        <p>
          Yes. Supercuts stylists are experienced with young children and know
          how to make the experience quick and comfortable. That said, calling
          ahead to find the most experienced kids&apos; stylist at your location
          is a smart move for toddlers or first-time haircuts.
        </p>
        <h2>Tips for a Smooth Kids&apos; Haircut Visit</h2>
        <ul>
          <li>Visit during off-peak hours (weekday mornings work best)</li>
          <li>Bring a snack or small toy to keep young children entertained</li>
          <li>Book online to reduce wait time</li>
          <li>Have a photo of the desired style ready for the stylist</li>
          <li>Ask about any current kids&apos; promotions at your location</li>
        </ul>
      </>
    ),
    "supercuts-online-booking": (
      <>
        <p>
          <strong>Booking a Supercuts appointment online</strong> is one of the
          easiest ways to skip the wait and guarantee your spot. Here&apos;s a
          complete guide to using online booking across all 53 Dogwood Supercuts
          locations.
        </p>
        <h2>How to Book a Supercuts Appointment Online</h2>
        <ol>
          <li>
            Find your nearest Dogwood Supercuts using the store finder on our
            homepage
          </li>
          <li>Click the &quot;Book Now&quot; button on your chosen location</li>
          <li>Select your preferred service and time slot</li>
          <li>Confirm your booking — no account required</li>
          <li>Arrive within your window and check in at the front desk</li>
        </ol>
        <h2>Is There a Fee for Online Booking?</h2>
        <p>
          No. Online booking at Dogwood Supercuts is completely free. You pay
          for your service at the salon as usual after your appointment.
        </p>
        <h2>Can I Cancel or Reschedule?</h2>
        <p>
          Yes. Most booking links include an option to cancel or modify your
          appointment. You can also call the location directly to make changes.
          Supercuts doesn&apos;t charge a cancellation fee.
        </p>
        <h2>Do I Need an Account to Book?</h2>
        <p>
          No. Most Dogwood Supercuts booking links work without an account.
          Simply enter your name and phone number to reserve your spot.
        </p>
        <h2>What If I Miss My Booking Window?</h2>
        <p>
          If you arrive late, the salon will typically take you as a walk-in if
          stylists are available. During busy periods, your reserved slot may be
          given to someone else — so aim to arrive a few minutes early.
        </p>
      </>
    ),
    "supercuts-vs-great-clips": (
      <>
        <p>
          <strong>Supercuts vs Great Clips</strong> — which budget haircut chain
          should you choose? Both are popular walk-in salon chains with
          locations nationwide, but there are meaningful differences in pricing,
          services, booking experience, and atmosphere. Here&apos;s an honest
          comparison.
        </p>
        <h2>Price Comparison</h2>
        <ul>
          <li>
            <strong>Supercuts adult cut:</strong> $18 – $28
          </li>
          <li>
            <strong>Great Clips adult cut:</strong> $15 – $22
          </li>
          <li>
            <strong>Supercuts kids cut:</strong> $14 – $18
          </li>
          <li>
            <strong>Great Clips kids cut:</strong> $12 – $17
          </li>
        </ul>
        <p>
          Great Clips tends to be slightly cheaper on base haircut pricing, but
          Supercuts offers more service variety — including color, styling, and
          conditioning treatments — at competitive rates.
        </p>
        <h2>Service Offerings</h2>
        <p>
          Supercuts offers a broader menu including hair color, highlights, and
          shampoo treatments. Great Clips focuses primarily on cuts and
          doesn&apos;t offer color services at most locations.
        </p>
        <h2>Online Booking Experience</h2>
        <p>
          Both chains offer online check-in. Great Clips&apos; Clip Notes
          feature stores your hair preferences from previous visits, which can
          be useful for regulars. Supercuts&apos; booking via Bitly links (used
          by Dogwood locations) is fast and requires no app.
        </p>
        <h2>Quality &amp; Consistency</h2>
        <p>
          Both chains employ licensed stylists. Quality varies by individual
          stylist at either brand. Reading Google and Yelp reviews for your
          specific location is the best way to gauge local service quality.
        </p>
        <h2>Which Should You Choose?</h2>
        <ul>
          <li>
            <strong>Choose Supercuts</strong> if you want more service options,
            a slightly more polished atmosphere, or if you&apos;re in the
            Dogwood area where all 53 locations are optimized for fast online
            booking.
          </li>
          <li>
            <strong>Choose Great Clips</strong> if your primary concern is the
            lowest possible price on a basic haircut or you already have a
            favorite stylist there.
          </li>
        </ul>
        <p>
          Both are solid choices for a no-frills, professional haircut.
          Whichever you pick, booking online is the key to minimizing your wait.
        </p>
      </>
    ),
  };

  return (
    content[slug] || (
      <p>
        This page is being updated with detailed content. In the meantime, use
        our <Link href="/">location finder</Link> to book your nearest
        Supercuts.
      </p>
    )
  );
}
