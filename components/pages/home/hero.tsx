import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const trust = [
  { value: "20+", label: "Years Experience" },
  { value: "5K+", label: "Happy Customers" },
  { value: "10+", label: "Service Centers" },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden border-b border-slate-100 bg-[#f4f6f8]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,23,42,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.045) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-primary/[0.07] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-primary/[0.05] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-[1500px] items-center gap-8 px-4 py-10 sm:px-6 md:px-8 md:py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-4 lg:py-14 xl:gap-6">
        <div className="relative z-10 max-w-xl lg:max-w-none lg:pr-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logos/primary.svg"
              alt="Gravis India"
              width={171}
              height={41}
              className="h-9 w-auto sm:h-10"
              priority
            />
            <span className="hidden h-4 w-px bg-slate-200 sm:block" aria-hidden />
            <p className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 sm:block">
              Power solutions
            </p>
          </div>

          <div className="mt-6 border-l-2 border-primary pl-4 sm:mt-7 sm:pl-5">
            <h1
              id="home-hero-heading"
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
            >
              When power goes out,
              <br />
              <span className="text-primary">India stays lit.</span>
            </h1>
          </div>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-500 md:text-[15px] md:leading-7">
            Reliable generators for homes, businesses, and industry — so work
            continues, lights stay on, and life keeps moving across India.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              className="rounded-full bg-primary px-6 shadow-[0_10px_28px_-12px_rgba(0,70,183,0.55)] hover:bg-primary/90"
              asChild
            >
              <Link href="/products" className="gap-2">
                Explore products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-slate-200/90 bg-white/80 px-6 backdrop-blur-sm hover:bg-white"
              asChild
            >
              <Link href="/contact">Get a quote</Link>
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap items-stretch gap-0 border-t border-slate-200/80 pt-5">
            {trust.map((item, index) => (
              <div
                key={item.label}
                className={`min-w-[96px] pr-6 sm:pr-8 ${
                  index > 0 ? "border-l border-slate-200/80 pl-6 sm:pl-8" : ""
                }`}
              >
                <p className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <figure className="mt-7 sm:mt-8">
            <Image
              src="/images/pages/home/tagline-img.png"
              alt="From blackout to bright — Gravis keeps homes and India lit"
              width={1600}
              height={500}
              className="h-auto w-full select-none object-contain"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </figure>
        </div>

        <div className="relative mx-auto w-full max-w-3xl lg:max-w-none lg:justify-self-end">
          <figure className="relative lg:w-[108%] lg:max-w-none">
            <Image
              src="/images/pages/home/showcase.png"
              alt="Gravis generator lineup — portable and industrial power solutions"
              width={1400}
              height={900}
              className="h-auto w-full select-none object-contain"
              sizes="(max-width: 1024px) 100vw, 62vw"
              priority
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
