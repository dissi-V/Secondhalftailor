import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useProducts } from "../hooks/useProducts";

function Badge({ status }) {
  return (
    <span className="absolute left-2 top-2 rounded-sm bg-black/80 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-white">
      {status === "untouched" ? "Untouched" : "One of one"}
    </span>
  );
}

function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-square rounded-sm bg-[#eee]" />
      <div className="mt-3 h-3 w-3/4 rounded bg-[#eee]" />
      <div className="mt-1.5 h-3 w-1/2 rounded bg-[#eee]" />
      <div className="mt-1.5 h-3 w-1/4 rounded bg-[#eee]" />
    </div>
  );
}

/**
 * @param {number} [limit] - cap how many products show (default 12)
 * @param {boolean} [showHeader] - show the "Shop The Collection / View All" header row
 */
export default function ProductGrid({ limit = 12, showHeader = true }) {
  const { products, loading, error } = useProducts();

  // Show featured reimagined products first, then fill remaining
  // slots with any other products up to the limit
  const featured = products.filter((p) => p.featured && p.status === "reimagined");
  const rest = products.filter((p) => !p.featured || p.status !== "reimagined");
  const displayProducts = [...featured, ...rest].slice(0, limit);

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 md:px-10">
      {showHeader && (
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em]">
            Shop The Collection
          </h2>
          <Link
            to="/shop"
            className="flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-[#1B1712]/70 hover:text-[#1B1712]"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Error state */}
      {error && (
        <p className="text-sm text-red-500">
          Could not load products — check your API connection.
        </p>
      )}

      {/* Loading skeleton */}
      {loading && !error && (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-6">
          {Array.from({ length: limit }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Real products */}
      {!loading && !error && (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-6">
          {displayProducts.length > 0 ? (
            displayProducts.map((p) => (
              <Link key={p.id} to={`/products/${p.id}`} className="group block">
                <div className="relative aspect-square overflow-hidden rounded-sm bg-[#eee]">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-[#1B1712]/30">
                      No image
                    </div>
                  )}
                  <Badge status={p.status} />
                </div>
                <p className="mt-3 text-sm font-medium leading-snug">{p.name}</p>
                <p className="text-xs text-[#1B1712]/50">{p.club}</p>
                <p className="mt-0.5 text-sm">{p.price}</p>
              </Link>
            ))
          ) : (
            <p className="col-span-6 text-sm text-[#1B1712]/50">
              No products found. Add some products in WooCommerce to see them here.
            </p>
          )}
        </div>
      )}
    </section>
  );
}