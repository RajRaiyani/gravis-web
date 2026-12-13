import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Target,
  Eye,
  Shield,
  Zap,
  Users,
  Award,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";

const siteUrl = "https://gravisindia.com";
const aboutUrl = `${siteUrl}/about`;

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Gravis India — decades of engineering expertise in reliable generators and power solutions, with service support from Rajkot, Gujarat.",
  alternates: {
    canonical: aboutUrl,
  },
  openGraph: {
    title: "About Us | Gravis India",
    description:
      "Learn about Gravis India — decades of engineering expertise in reliable generators and power solutions.",
    url: aboutUrl,
    type: "website",
    siteName: "Gravis India",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "About Gravis India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Gravis India",
    description:
      "Learn about Gravis India — decades of engineering expertise in reliable generators and power solutions.",
    images: ["/og-image.jpg"],
  },
  keywords: [
    "About Gravis India",
    "Gravis generators",
    "power solutions company",
    "generator manufacturer India",
    "Gravis Rajkot",
  ],
};

const stats = [
  { label: "Years of Excellence", value: "20+" },
  { label: "Happy Customers", value: "5K+" },
  { label: "Service Centers", value: "10+" },
];

const coreValues = [
  {
    icon: Shield,
    title: "Self Reliance",
    description:
      "We empower people to take ownership of their work and growth, building confidence and capability.",
  },
  {
    icon: Zap,
    title: "Hard Work",
    description:
      "We value the dedication and discipline required to deliver excellence in everything we do.",
  },
  {
    icon: Award,
    title: "Innovation",
    description:
      "We embrace new ideas and technologies while protecting the environment for future generations.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "We foster a culture of teamwork, communication, and mutual respect to achieve shared goals.",
  },
];

const journey = [
  {
    year: "2003",
    title: "The Beginning",
    tag: "Foundation",
    description:
      "Gravis is founded with a vision to make reliable power generation accessible across India.",
  },
  {
    year: "2006",
    title: "First Innovation",
    tag: "EcoGen",
    description:
      "Launch of EcoGen technology — improving fuel efficiency while reducing emissions.",
  },
  {
    year: "2014",
    title: "National Reach",
    tag: "Growth",
    description:
      "Expanded distribution and service presence, building trust with customers nationwide.",
  },
  {
    year: "2019",
    title: "Industry Recognition",
    tag: "Awards",
    description:
      "Recognized for engineering quality and hybrid solar-generator integration.",
  },
  {
    year: "2024",
    title: "Future Forward",
    tag: "Smart Power",
    description:
      "Next-generation generators with smarter connectivity and optimized performance.",
  },
];

const whyChooseGravis = [
  {
    number: "01",
    title: "Superior Performance",
    description:
      "Strong power output with efficient fuel use designed for everyday and industrial demand.",
  },
  {
    number: "02",
    title: "Unmatched Reliability",
    description:
      "Premium components and rigorous quality control for dependable performance.",
  },
  {
    number: "03",
    title: "Easy Maintenance",
    description:
      "Service-friendly design with accessible points and nationwide support.",
  },
  {
    number: "04",
    title: "Eco-Conscious",
    description:
      "Emission-conscious engineering and options that support cleaner energy goals.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Combined intro — large people art with overlapping story panel */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-[#f4f6f8]">
        <div
          className="pointer-events-none absolute left-[12%] top-[42%] h-[55%] w-[55%] rounded-full bg-primary/[0.05] blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto max-w-[1500px] px-4 py-10 sm:px-6 md:px-8 md:py-14 lg:py-16">
          <div className="relative">
            {/* Dominant people composition */}
            <figure className="overflow-hidden rounded-2xl bg-white shadow-[0_1px_0_rgba(15,23,42,0.04)] ring-1 ring-slate-200/60 lg:w-[72%] md:rounded-3xl">
              <Image
                src="/images/pages/about/logo-with-people.png"
                alt="Gravis India — people forming the map of India and the Gravis brand"
                width={1344}
                height={756}
                className="h-auto w-full select-none"
                sizes="(max-width: 1024px) 100vw, 1080px"
                priority
              />
            </figure>

            {/* Story panel — overlaps the image on desktop */}
            <div className="relative z-10 mt-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.35)] sm:p-7 md:rounded-3xl lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-[38%] lg:max-w-md lg:-translate-y-1/2 lg:p-8 xl:w-[36%]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                About Us
              </p>
              <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Built by people.{" "}
                <span className="text-primary">Powering India.</span>
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Engineers, partners, and customers — one community behind
                reliable power.
              </p>

              <div className="mt-5 flex flex-wrap gap-5 border-b border-slate-100 pb-5">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-lg font-bold tracking-tight text-slate-900">
                      {s.value}
                    </p>
                    <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-slate-400">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              <h2 className="mt-5 text-sm font-bold tracking-tight text-slate-900">
                About Gravis
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                Two decades of reliable generators for homes, businesses, and
                industry — built on quality, innovation, and trust.
              </p>
              <Button
                size="lg"
                className="mt-5 gap-2 rounded-full bg-primary hover:bg-primary/90"
                asChild
              >
                <Link href="/products">
                  Explore products <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 py-16 md:py-20">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Why Choose Gravis
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500 md:text-[15px]">
              Decades of engineering expertise, nationwide service, and
              generators built for lasting reliability.
            </p>
          </div>

          <div className="relative mx-auto max-w-5xl">
            <div className="overflow-hidden rounded-2xl shadow-[0_20px_50px_-24px_rgba(0,70,183,0.35)] ring-1 ring-primary/10 md:rounded-3xl">
              <Image
                src="/images/pages/about/history.png"
                alt="Why choose Gravis"
                width={1344}
                height={756}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 64rem"
              />
            </div>

            <div className="relative z-10 mx-4 -mt-8 grid gap-3 sm:mx-8 sm:-mt-10 sm:grid-cols-2 lg:mx-10 lg:-mt-12 lg:grid-cols-4">
              {whyChooseGravis.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-lg backdrop-blur-sm md:p-5"
                >
                  <p className="text-xs font-bold tracking-widest text-primary">
                    {item.number}
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold tracking-tight text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500 md:text-[13px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-slate-100 bg-[#f4f6f8]">
        <div
          className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-primary/[0.06] blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto max-w-[1500px] lg:grid lg:min-h-[540px] lg:grid-cols-[1.15fr_0.85fr]">
          <figure className="relative min-h-[260px] overflow-hidden sm:min-h-[340px] lg:min-h-full">
            <Image
              src="/images/pages/about/vision-mission.png"
              alt="Gravis Mission & Vision — empowering India's growth and powering communities"
              fill
              className="object-cover object-[20%_center]"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </figure>

          <div className="relative flex flex-col justify-center border-t border-slate-200/70 bg-white px-6 py-10 sm:px-10 sm:py-12 lg:border-t-0 lg:border-l lg:border-slate-200/70 lg:px-12 lg:py-16 xl:px-16">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
              Purpose
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Mission & Vision
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
              Empowering India&apos;s growth. Powering communities.
            </p>

            <div className="mt-8 space-y-0">
              <article className="border-l-2 border-primary pl-5">
                <div className="flex items-center gap-2.5">
                  <Target className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-bold tracking-tight text-slate-900 md:text-base">
                    Our Mission
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-7 text-slate-500 md:leading-8">
                  To deliver innovative, reliable, and sustainable power
                  generation solutions that empower individuals, businesses, and
                  communities — with excellence in engineering and customer
                  service.
                </p>
              </article>

              <article className="mt-7 border-l-2 border-slate-200 pl-5">
                <div className="flex items-center gap-2.5">
                  <Eye className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-bold tracking-tight text-slate-900 md:text-base">
                    Our Vision
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-7 text-slate-500 md:leading-8">
                  To be a leading name in power generation technology —
                  recognized for innovation, sustainability, and customer
                  success across India.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 py-16 md:py-20">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionHeading
            title="Core Values"
            subtitle="These principles shape how we work, innovate, and partner with our customers."
            className="mb-10"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-100 p-6 transition-colors hover:border-primary/20"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold tracking-tight text-slate-800">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 py-16 md:py-20">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionHeading
            title="Journey of Gravis"
            subtitle="Key milestones that shaped who we are today."
            className="mb-10"
          />

          <div className="space-y-0 border-l-2 border-slate-100 pl-6 md:grid md:grid-cols-5 md:gap-5 md:space-y-0 md:border-l-0 md:pl-0">
            {journey.map((item, index) => (
              <div key={item.year} className="relative pb-8 md:pb-0">
                <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-primary bg-white md:hidden" />
                <div className="rounded-2xl border border-slate-100 bg-white p-5 md:h-full">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-primary">
                      {item.year}
                    </span>
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">
                    {item.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 md:text-sm">
                    {item.description}
                  </p>
                  {index < journey.length - 1 && (
                    <div className="mt-4 hidden h-px w-full bg-slate-100 md:block" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100 bg-slate-50 py-16 text-center md:py-20">
        <div className="mx-auto max-w-xl px-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Powering your world, reliably.
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-500 md:text-base">
            Explore our generators and power solutions, or talk to our team
            about the right system for your needs.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              className="rounded-full bg-primary hover:bg-primary/90"
              asChild
            >
              <Link href="/products" className="gap-2">
                View products <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full" asChild>
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
