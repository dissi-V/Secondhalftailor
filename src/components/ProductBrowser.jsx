import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { CATEGORY_FILTERS } from "../data/shopProducts";

const STATUS_OPTIONS = [
  { value: "reimagined", label: "Reimagined, available products" },
  { value: "untouched", label: "Untouched, vintage t-shirts" },
  { value: "all", label: "All products" },
];

function Checkbox({ checked, onChange, label }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-[#C9A96A]"
      />
      {label}
    </label>
  );
}

function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-sm bg-[#eee]">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#eee] text-xs text-[#1B1712]/30">
            No image
          </div>
        )}
        <span className="absolute left-2 top-2 rounded-sm bg-black/80 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-white">
          {product.status === "untouched" ? "Untouched" : "One of one"}
        </span>
      </div>
      <p className="mt-3 text-sm font-medium leading-snug">{product.name}</p>
      <p className="text-xs text-[#1B1712]/50">{product.club}</p>
      <p className="mt-0.5 text-sm">{product.price}</p>
    </Link>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-square rounded-sm bg-[#eee]" />
          <div className="mt-3 h-3 w-3/4 rounded bg-[#eee]" />
          <div className="mt-1.5 h-3 w-1/2 rounded bg-[#eee]" />
          <div className="mt-1.5 h-3 w-1/4 rounded bg-[#eee]" />
        </div>
      ))}
    </div>
  );
}

export default function ProductBrowser({ clubFilter }) {
  const { products, loading, error } = useProducts();
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilters, setCategoryFilters] = useState([]);

  const toggleCategory = (slug) => {
    setCategoryFilters((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  const filtersActive =
    statusFilter !== "all" || categoryFilters.length > 0 || !!clubFilter;

  const filteredResults = useMemo(() => {
    return products.filter((p) => {
      if (clubFilter && p.club.toLowerCase() !== clubFilter.toLowerCase()) return false;
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (categoryFilters.length > 0 && !categoryFilters.includes(p.category)) return false;
      return true;
    });
  }, [products, statusFilter, categoryFilters, clubFilter]);

  const defaultReimagined = products
    .filter((p) => p.status === "reimagined" && p.featured)
    .slice(0, 18);
  const defaultUntouched = products
    .filter((p) => p.status === "untouched" && p.featured)
    .slice(0, 6);

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 md:px-10">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em]">
        Our Products
      </h2>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-6 border-y border-[#1B1712]/10 py-6 sm:flex-row sm:gap-12">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#1B1712]/50">
            Product Status
          </p>
          <div className="flex flex-col gap-2">
            {STATUS_OPTIONS.map((opt) => (
              <label key={opt.value} className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="status"
                  checked={statusFilter === opt.value}
                  onChange={() => setStatusFilter(opt.value)}
                  className="h-4 w-4 accent-[#C9A96A]"
                />
                {opt.label}
              </label>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#1B1712]/50">
            Product Category
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
            {CATEGORY_FILTERS.map((cat) => (
              <Checkbox
                key={cat.slug}
                checked={categoryFilters.includes(cat.slug)}
                onChange={() => toggleCategory(cat.slug)}
                label={cat.label}
              />
            ))}
          </div>
        </div>
      </div>

      {/* States */}
      {error && (
        <div className="mt-8 rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Could not load products: {error}. Check your API connection and environment variables.
        </div>
      )}

      {loading && !error && <div className="mt-8"><LoadingSkeleton /></div>}

      {!loading && !error && (
        <>
          {filtersActive ? (
            <div className="mt-8">
              <p className="mb-4 text-sm text-[#1B1712]/50">
                {filteredResults.length} product{filteredResults.length !== 1 ? "s" : ""}
              </p>
              {filteredResults.length > 0 ? (
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-6">
                  {filteredResults.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#1B1712]/60">
                  No products match those filters. Try a different combination or{" "}
                  <a href="mailto:rahab@secondhalftailor.com" className="text-[#C9A96A] underline">
                    email us
                  </a>
                  .
                </p>
              )}
            </div>
          ) : (
            <>
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-6">
                {defaultReimagined.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
              {defaultUntouched.length > 0 && (
                <>
                  <h3 className="mt-14 text-xs font-semibold uppercase tracking-[0.2em] text-[#1B1712]/50">
                    Untouched, Vintage T-Shirts
                  </h3>
                  <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-6">
                    {defaultUntouched.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
}
