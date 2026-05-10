// src/app/lib/metadata.ts
// Utility functions for generating Next.js Metadata objects

import type { Metadata } from "next";
import { SITE_CONFIG } from "./seo-data";

interface PageMetadataOptions {
  title: string;
  description: string;
  slug?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
}

export function generateMetadata({
  title,
  description,
  slug = "",
  image,
  noIndex = false,
  keywords = [],
}: PageMetadataOptions): Metadata {
  const canonicalUrl = `${SITE_CONFIG.url}/${slug}`.replace(/\/$/, "");
  const ogImage = image || `${SITE_CONFIG.url}/hero.jpeg`;

  return {
    title,
    description,
    keywords: keywords.join(", "),
    authors: [{ name: "Supercuts" }],
    creator: "Supercuts Dogwood",
    publisher: "Supercuts",
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: SITE_CONFIG.twitter,
      images: [ogImage],
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
    },
  };
}

// Root layout metadata
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.tagline,
    template: `%s | Supercuts Booking Hub`,
  },
  description: SITE_CONFIG.description,
  applicationName: "Supercuts.bot",
  referrer: "origin-when-cross-origin",
  icons: {
    icon: "/hero.jpeg",
    shortcut: "/potrait.jpeg",
    apple: "/tools.jpeg",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: `${SITE_CONFIG.url}/hero.jpeg`,
        width: 1200,
        height: 630,
        alt: "Supercuts — Book Your Haircut Online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_CONFIG.twitter,
  },
};
