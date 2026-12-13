import { listCategoryBanners } from "@/services/api/product-category.api";
import HeroCarouselClient from "./hero-carousel-client";

interface BannerImage {
  id?: string;
  url: string;
  alt: string;
}

export async function BannerSpotlight() {
  let apiBanners: BannerImage[] = [];

  try {
    const banners = await listCategoryBanners();
    apiBanners = (banners ?? [])
      .filter((banner) => banner?.banner_image?.url)
      .map((banner) => ({
        id: banner.id,
        url: banner.banner_image!.url,
        alt: banner.name ?? "Banner",
      }));
  } catch (error) {
    console.error("Failed to fetch banners:", error);
  }

  return (
    <section className="relative overflow-hidden border-y border-slate-100 bg-white">
      <div className="mx-auto max-w-[1500px] px-4 py-10 sm:px-6 md:px-8 md:py-12">
        <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
              Featured ranges
            </p>
            <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
              Find power built for how you work
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-500">
            Browse spotlight categories — tap a banner to jump straight into
            that range.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-[0_18px_50px_-28px_rgba(0,70,183,0.28)] ring-1 ring-primary/10 md:rounded-3xl">
          <HeroCarouselClient banners={apiBanners} />
        </div>
      </div>
    </section>
  );
}
