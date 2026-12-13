import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/services/api/product.api";

interface ProductCardProps {
  product: Product;
}

function getPrimaryImageUrl(product: Product): string | null {
  return (
    product.primary_image?.url ??
    product.images?.find((i) => i.is_primary)?.image?.url ??
    product.images?.[0]?.image?.url ??
    null
  );
}

function formatPrice(rupee: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(rupee);
}

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl = getPrimaryImageUrl(product);
  const displayPrice = formatPrice(product.sale_price_in_rupee);
  const mrpPrice = formatPrice(Math.round(product.sale_price_in_rupee * 1.5));

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0046B7]/50 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-white">
        {product.product_label && (
          <div className="absolute left-3 top-3 z-10 inline-flex items-center rounded-md bg-slate-900 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white @3xs:text-xs">
            {product.product_label}
          </div>
        )}

        {product.warranty_label && (
          <div className="warranty-flag z-10 text-[10px] text-nowrap @3xs:text-xs">
            {product.warranty_label}
          </div>
        )}

        <div className="flex h-full w-full items-center justify-center p-5 @2xs:p-7">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={product.name}
              width={320}
              height={320}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              unoptimized={imageUrl.startsWith("http://")}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
              No image
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 border-t border-slate-100 p-3 @2xs:p-4">
        <p className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800 transition-colors group-hover:text-[#0046B7] @2xs:text-base">
          {product.name}
        </p>

        {product.points?.length > 0 && (
          <ul className="hidden space-y-1 sm:block">
            {product.points.slice(0, 2).map((point, index) => (
              <li
                key={index}
                className="flex items-start gap-1.5 text-xs leading-relaxed text-slate-500 @2xs:text-sm"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0046B7]" />
                <span className="line-clamp-1">{point}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-baseline gap-1.5">
            <span className="text-base font-extrabold tracking-tight text-slate-900 @2xs:text-lg">
              {displayPrice}
            </span>
            <span className="text-xs text-slate-400 line-through @2xs:text-sm">
              {mrpPrice}
            </span>
          </div>
          <span
            aria-hidden
            className="translate-x-0 text-xs font-semibold text-[#0046B7] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
          >
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
