// src/app/lib/schema.ts
// Schema.org JSON-LD generators for Supercuts SEO

import { SITE_CONFIG } from "./seo-data";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface LocationData {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  lat: number;
  lng: number;
  hours: Record<string, string>;
  bookingUrl: string;
  services: string[];
}

// FAQPage schema
export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

// LocalBusiness schema for individual store
export function generateLocalBusinessSchema(location: LocationData) {
  const dayMap: Record<string, string> = {
    mon: "Monday",
    tue: "Tuesday",
    wed: "Wednesday",
    thu: "Thursday",
    fri: "Friday",
    sat: "Saturday",
    sun: "Sunday",
  };

  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: location.name,
    url: SITE_CONFIG.url,
    image: `${SITE_CONFIG.url}/images/supercuts-logo.jpg`,
    telephone: location.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address,
      addressLocality: location.city,
      addressRegion: location.state,
      postalCode: location.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: location.lat,
      longitude: location.lng,
    },
    hasMap: `https://maps.google.com/?q=${location.lat},${location.lng}`,
    openingHoursSpecification: Object.entries(location.hours).map(
      ([day, hours]) => {
        const [open, close] = hours.replace(/am|pm/g, "").split("-");
        return {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: `https://schema.org/${dayMap[day]}`,
          opens: convertTo24h(open, hours.includes("am") ? "am" : "pm"),
          closes: convertTo24h(close, "pm"),
        };
      }
    ),
    priceRange: "$$",
    servesCuisine: undefined,
    amenityFeature: location.services.map((s) => ({
      "@type": "LocationFeatureSpecification",
      name: s,
      value: true,
    })),
    sameAs: [
      "https://www.facebook.com/Supercuts",
      "https://www.instagram.com/supercuts",
      "https://twitter.com/supercuts",
    ],
  };
}

// Organization/Website schema for homepage
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Supercuts",
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logo.png`,
    description: SITE_CONFIG.description,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.phone,
      contactType: "customer service",
    },
    sameAs: [
      "https://www.facebook.com/Supercuts",
      "https://www.instagram.com/supercuts",
      "https://www.yelp.com/biz/supercuts",
    ],
  };
}

// Product schema for service pages
export function generateProductSchema(service: {
  name: string;
  description: string;
  lowPrice: number;
  highPrice: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: service.name,
    description: service.description,
    brand: {
      "@type": "Brand",
      name: "Supercuts",
    },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: service.lowPrice,
      highPrice: service.highPrice,
      priceCurrency: "USD",
      offerCount: 53,
      seller: {
        "@type": "Organization",
        name: "Supercuts",
      },
    },
  };
}

// BreadcrumbList schema
export function generateBreadcrumbSchema(
  crumbs: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${SITE_CONFIG.url}${crumb.url}`,
    })),
  };
}

// WebSite schema with SearchAction (sitelinks searchbox)
export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Supercuts Booking Hub",
    url: SITE_CONFIG.url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_CONFIG.url}/locations?zip={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

function convertTo24h(time: string, period: string): string {
  let hour = parseInt(time, 10);
  if (period === "pm" && hour !== 12) hour += 12;
  if (period === "am" && hour === 12) hour = 0;
  return `${String(hour).padStart(2, "0")}:00`;
}
