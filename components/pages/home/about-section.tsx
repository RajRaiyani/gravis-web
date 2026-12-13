import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

export function AboutSection() {
  return (
    <section className="px-4 py-14 md:px-6 md:py-16 lg:px-8">
      <div className="mx-auto w-full">
        <div className="grid items-center gap-10 rounded-2xl border border-slate-200/80 bg-white px-6 py-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-12 md:px-10 md:py-12">
          <div className="flex flex-col justify-center gap-6">
            <div>
              <SectionHeading
                title="About Gravis"
                subtitle="Reliable, efficient power solutions engineered for homes, businesses, and industry."
              />
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-slate-600 md:text-[15px] md:leading-7">
              <p>
                Gravis has been at the forefront of power generation solutions
                in India for over two decades. We deliver reliable, efficient
                generator systems that keep your world running smoothly.
              </p>
              <p>
                From portable units to industrial power systems, our range is
                built for quality, innovation, and lasting customer trust across
                residential, commercial, and industrial sectors.
              </p>
            </div>

            <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-4 text-center sm:grid-cols-3 sm:text-left">
              <div className="border-b border-slate-200 pb-3 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
                <div className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                  20+
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                  Years of Excellence
                </div>
              </div>
              <div className="border-b border-slate-200 pb-3 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
                <div className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                  5K+
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                  Happy Customers
                </div>
              </div>
              <div className="sm:pl-4">
                <div className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                  10+
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                  Service Centers
                </div>
              </div>
            </div>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
              >
                Learn more
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <Image
              src="/images/pages/home/about.png"
              alt="Gravis generator system"
              width={1048}
              height={716}
              className="h-auto w-full rounded-2xl"
              sizes="(max-width: 768px) 100vw, 40vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
