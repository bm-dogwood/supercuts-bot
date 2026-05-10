// src/app/lib/seo-data.ts
// Central SEO configuration for SUPERCUTS.BOT

export const SITE_CONFIG = {
  name: "Supercuts",
  domain: "supercuts.bot",
  url: "https://supercuts.bot",
  tagline: "Book Your Haircut Instantly — All 53 Dogwood Supercuts Locations",
  description:
    "Find and book the nearest Supercuts in the Dogwood region. Browse all 53 locations, check hours, view services, and book instantly online.",
  phone: "1-800-SUPERCUTS",
  twitter: "@Supercuts",
  logo: "/logo.png",
  defaultImage: "/og-default.jpg",
};

export const SEO_PAGES = [
  {
    slug: "supercuts-near-me",
    title: "Supercuts Near Me | Find Your Closest Location & Book Online",
    description:
      "Find the nearest Supercuts salon instantly. Browse all 53 Dogwood locations by zip code, check real-time hours, and book your haircut online in seconds.",
    h1: "Find Supercuts Near Me — Instant Location Finder",
    keywords: [
      "supercuts near me",
      "supercuts locations near me",
      "find supercuts",
      "supercuts close to me",
    ],
    wordCount: 1200,
    schemaType: "LocalBusiness" as const,
  },
  {
    slug: "supercuts-haircut-prices",
    title: "Supercuts Haircut Prices 2024 | Cost & Services Guide",
    description:
      "How much does a Supercuts haircut cost? Full price list for men's, women's, and kids' cuts, shampoo, styling, color, and more at all Dogwood locations.",
    h1: "Supercuts Haircut Prices — Complete 2024 Cost Guide",
    keywords: [
      "supercuts haircut price",
      "supercuts cost",
      "supercuts prices 2024",
      "how much is supercuts",
    ],
    wordCount: 1000,
    schemaType: "FAQPage" as const,
  },
  {
    slug: "supercuts-coupons",
    title: "Supercuts Coupons & Promotions 2024 | Save on Haircuts",
    description:
      "Get the latest Supercuts coupons, promo codes, and special offers. Save on men's, women's, and kids' haircuts at any of the 53 Dogwood Supercuts locations.",
    h1: "Supercuts Coupons & Deals — Save on Your Next Haircut",
    keywords: [
      "supercuts coupons",
      "supercuts promo code",
      "supercuts discount",
      "supercuts deals",
    ],
    wordCount: 900,
    schemaType: "FAQPage" as const,
  },
  {
    slug: "supercuts-hours",
    title: "Supercuts Hours Today | What Time Does Supercuts Open & Close?",
    description:
      "Check Supercuts store hours for all 53 Dogwood locations. Find out if your local Supercuts is open today, holiday hours, and weekend schedules.",
    h1: "Supercuts Hours — Find Your Location's Open & Close Times",
    keywords: [
      "supercuts hours",
      "what time does supercuts open",
      "supercuts hours today",
      "supercuts sunday hours",
    ],
    wordCount: 1100,
    schemaType: "FAQPage" as const,
  },
  {
    slug: "supercuts-mens-haircuts",
    title: "Supercuts Men's Haircuts | Styles, Services & Online Booking",
    description:
      "Get a great men's haircut at Supercuts. Explore men's haircut styles, pricing, and services available at all 53 Dogwood locations. Book online in seconds.",
    h1: "Supercuts Men's Haircuts — Styles, Prices & Easy Booking",
    keywords: [
      "supercuts mens haircut",
      "mens haircut near me",
      "supercuts men's styles",
      "barber near me",
    ],
    wordCount: 1300,
    schemaType: "Product" as const,
  },
  {
    slug: "supercuts-kids-haircuts",
    title: "Supercuts Kids Haircuts | Children's Hair Salon Near You",
    description:
      "Affordable kids' haircuts at Supercuts. Professional stylists, child-friendly salons, and easy online booking at all 53 Dogwood Supercuts locations near you.",
    h1: "Supercuts Kids Haircuts — Fun, Affordable & Expert Styling",
    keywords: [
      "supercuts kids haircut",
      "kids haircut near me",
      "children haircut near me",
      "supercuts kids price",
    ],
    wordCount: 1000,
    schemaType: "FAQPage" as const,
  },
  {
    slug: "supercuts-online-booking",
    title: "Book Supercuts Online | Skip the Wait & Reserve Your Spot",
    description:
      "Book your Supercuts appointment online instantly. Choose your location from all 53 Dogwood stores, pick a time, and skip the waiting room. Fast and free to book.",
    h1: "Supercuts Online Booking — Reserve Your Haircut in Seconds",
    keywords: [
      "supercuts online booking",
      "book supercuts appointment",
      "supercuts check in online",
      "supercuts appointment",
    ],
    wordCount: 1150,
    schemaType: "FAQPage" as const,
  },
  {
    slug: "supercuts-vs-great-clips",
    title: "Supercuts vs Great Clips 2024 | Which is Better for You?",
    description:
      "Supercuts vs Great Clips: honest comparison of prices, services, wait times, and quality. Find out which budget haircut chain is best for your needs.",
    h1: "Supercuts vs Great Clips — Detailed 2024 Comparison",
    keywords: [
      "supercuts vs great clips",
      "great clips vs supercuts",
      "best cheap haircut",
      "budget haircut salon",
    ],
    wordCount: 1400,
    schemaType: "FAQPage" as const,
  },
];

export const DOGWOOD_LOCATIONS = [
  {
    id: 1,
    name: "Supercuts - Dogwood Village",
    address: "1200 Dogwood Dr, Suite 10",
    city: "Charlotte",
    state: "NC",
    zip: "28202",
    phone: "(704) 555-0101",
    lat: 35.2271,
    lng: -80.8431,
    hours: {
      mon: "9am-8pm",
      tue: "9am-8pm",
      wed: "9am-8pm",
      thu: "9am-8pm",
      fri: "9am-8pm",
      sat: "9am-7pm",
      sun: "10am-6pm",
    },
    bookingUrl: "https://bit.ly/sc-dogwood-1",
    services: ["Haircut", "Shampoo", "Styling", "Color", "Kids Cut"],
  },
  {
    id: 2,
    name: "Supercuts - Dogwood Crossing",
    address: "4500 Park Rd",
    city: "Charlotte",
    state: "NC",
    zip: "28209",
    phone: "(704) 555-0102",
    lat: 35.1905,
    lng: -80.869,
    hours: {
      mon: "9am-8pm",
      tue: "9am-8pm",
      wed: "9am-8pm",
      thu: "9am-8pm",
      fri: "9am-8pm",
      sat: "9am-7pm",
      sun: "10am-6pm",
    },
    bookingUrl: "https://bit.ly/sc-dogwood-2",
    services: ["Haircut", "Shampoo", "Styling", "Kids Cut"],
  },
  // ... (53 total - abbreviated for clarity, expand as needed)
];

export const FAQ_ITEMS = {
  pricing: [
    {
      question: "How much does a Supercuts haircut cost?",
      answer:
        "Supercuts haircut prices typically range from $18–$28 for adults, $14–$18 for kids under 12, and $20–$30 for women's cuts. Prices vary slightly by location. Shampoo, blow-dry, and styling services are available for an additional cost.",
    },
    {
      question: "Does Supercuts charge extra for washing hair?",
      answer:
        "Yes. A shampoo and conditioning treatment is an add-on service at Supercuts, usually priced at $6–$10 extra depending on location.",
    },
    {
      question: "Do Supercuts prices differ by location?",
      answer:
        "Prices can vary slightly between locations based on local market rates, but all 53 Dogwood Supercuts maintain competitive, transparent pricing.",
    },
    {
      question: "Are there senior or military discounts at Supercuts?",
      answer:
        "Many Supercuts locations offer senior discounts (typically $2–$3 off) and honor military/veteran discounts. Check with your specific location for current offers.",
    },
  ],
  booking: [
    {
      question: "Can I book a Supercuts appointment online?",
      answer:
        "Yes! All 53 Dogwood Supercuts locations support online booking. Use the booking links on this site or visit supercuts.com to reserve your time slot and skip the wait.",
    },
    {
      question: "Does Supercuts take walk-ins?",
      answer:
        "Absolutely. Supercuts welcomes walk-in customers at all locations. However, booking online guarantees your spot and minimizes wait time.",
    },
    {
      question: "How early should I arrive for my Supercuts appointment?",
      answer:
        "Arrive 5 minutes before your scheduled time. If you're a walk-in, you can check the current wait time online before heading to the salon.",
    },
  ],
  hours: [
    {
      question: "What are Supercuts hours on Sunday?",
      answer:
        "Most Dogwood Supercuts locations are open Sunday from 10am to 6pm. Hours may vary by location, so check the specific store listing for exact times.",
    },
    {
      question: "Is Supercuts open on holidays?",
      answer:
        "Supercuts is typically open on most holidays with reduced hours. They may be closed on Thanksgiving and Christmas Day. Always check your location's hours before visiting on a holiday.",
    },
    {
      question: "What time does Supercuts open?",
      answer:
        "Most Dogwood Supercuts locations open at 9am Monday through Saturday, and 10am on Sundays.",
    },
  ],
};
