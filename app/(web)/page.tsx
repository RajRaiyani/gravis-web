import type { Metadata } from "next";
import { Categories } from "@/components/pages/home/categories";
import Hero from "@/components/pages/home/hero";
import { BannerSpotlight } from "@/components/pages/home/banner-spotlight";
import { PopularProducts } from "@/components/pages/home/populer-products";
import { CommunitySection } from "@/components/pages/home/community-section";
import { AboutSection } from "@/components/pages/home/about-section";

export const dynamic = "force-dynamic";

const siteUrl = "https://gravisindia.com";

export const metadata: Metadata = {
  title: {
    absolute: "Gravis India | Leading Provider of Power Solutions",
  },
  description:
    "Gravis India – powering your world, reliably. Explore portable and industrial generators, shop by usage, and find trusted power solutions for home and business.",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Gravis India | Leading Provider of Power Solutions",
    description:
      "Explore portable and industrial generators from Gravis India. Reliable power solutions for home, commercial, and industrial use.",
    url: siteUrl,
    type: "website",
    siteName: "Gravis India",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Gravis India – Powering Your World, Reliably",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gravis India | Leading Provider of Power Solutions",
    description:
      "Explore portable and industrial generators from Gravis India. Reliable power solutions for home, commercial, and industrial use.",
    images: ["/og-image.jpg"],
  },
  keywords: [
    "Gravis India",
    "generators India",
    "portable generator",
    "industrial generator",
    "backup power",
    "power solutions Rajkot",
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Categories />
      <BannerSpotlight />
      <PopularProducts />
      <CommunitySection />
      <AboutSection />
    </div>
  );
}
