import type { Metadata } from "next";

const siteUrl = "https://gravisindia.com";
const productsUrl = `${siteUrl}/products`;

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Gravis India generators and power equipment. Filter by category and find the right portable or industrial generator for your needs.",
  alternates: {
    canonical: productsUrl,
  },
  openGraph: {
    title: "Products | Gravis India",
    description:
      "Browse Gravis India generators and power equipment. Find portable and industrial solutions for home and business.",
    url: productsUrl,
    type: "website",
    siteName: "Gravis India",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Gravis India products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Products | Gravis India",
    description:
      "Browse Gravis India generators and power equipment. Find portable and industrial solutions for home and business.",
    images: ["/og-image.jpg"],
  },
  keywords: [
    "Gravis products",
    "buy generator India",
    "portable generator",
    "industrial generator",
    "power equipment",
    "generator catalogue",
  ],
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
