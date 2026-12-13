import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const pillars = [
  "Homes & farms",
  "Shops & offices",
  "Industry & infrastructure",
];

export function CommunitySection() {
  return (
    <section className="relative overflow-hidden border-y border-slate-100 bg-[#f4f6f8]">
      <div
        className="pointer-events-none absolute -left-16 top-10 h-56 w-56 rounded-full bg-primary/[0.06] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 md:px-8 md:py-14 lg:py-16">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-10 lg:gap-14">
          <div className="order-2 md:order-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
              People of Gravis
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-[1.75rem] md:leading-snug">
              One brand.{" "}
              <span className="text-primary">Countless hands</span> behind
              every spark of power.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500 md:text-[15px] md:leading-7">
              From engineers on the floor to partners in the field — Gravis is
              shaped by people who keep India running when the lights go out.
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {pillars.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-[11px] font-medium tracking-wide text-slate-600"
                >
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Meet the story behind the brand
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <figure className="order-1 mx-auto w-full max-w-[420px] overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)] ring-1 ring-slate-200/70 md:order-2 md:max-w-none md:rounded-3xl">
            <Image
              src="/images/pages/about/logo-with-people.png"
              alt="Gravis India — people forming the map of India and the Gravis brand"
              width={1344}
              height={756}
              className="h-auto w-full select-none"
              sizes="(max-width: 768px) 420px, 520px"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
