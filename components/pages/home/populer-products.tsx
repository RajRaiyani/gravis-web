import Link from "next/link";
import { listFeaturedProducts } from "@/services/api/product.api";
import { ProductCard } from "@/components/shared/product-card";
import { SectionHeading } from "@/components/shared/section-heading";

export const PopularProducts = async () => {
  const products = await listFeaturedProducts({ limit: 8 });

  if (!products?.length) {
    return (
      <section className="bg-muted px-4 py-14 md:px-6 md:py-16 lg:px-8">
        <div className="mx-auto w-full text-center">
          <SectionHeading
            title="Best sellers"
            subtitle="No products yet. Please check back soon."
            align="center"
            className="mx-auto"
          />
        </div>
      </section>
    );
  }

  return (
    <section className="bg-muted px-4 py-14 md:px-6 md:py-16 lg:px-8">
      <div className="mx-auto w-full">
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading
            title="Best sellers"
            subtitle="Our most trusted generators — reliable power solutions for homes, businesses, and industry."
          />
          <Link
            href="/products"
            className="hidden shrink-0 text-sm font-semibold text-primary transition-colors hover:text-primary/80 md:inline-flex"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/products"
            className="inline-flex text-sm font-semibold text-primary"
          >
            View all products →
          </Link>
        </div>
      </div>
    </section>
  );
};
