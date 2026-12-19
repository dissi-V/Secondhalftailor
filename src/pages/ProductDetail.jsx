import React from "react";
import { useParams, Link } from "react-router-dom";
import { Leaf, PenTool, Recycle, Shirt as ShirtIcon } from "lucide-react";
import { useProduct } from "../hooks/useProducts";
import { CATEGORY_LIST, getPassportData } from "../data/shopProducts";
import ProductGallery from "../components/ProductGallery";
import PassportCard from "../components/PassportCard";
import BuyButton from "../components/BuyButton";

const FEATURES = [
  { icon: ShirtIcon, title: "Authentic Football Shirts", body: "We use genuine football shirts with real history and heritage." },
  { icon: PenTool, title: "Handcrafted", body: "Designed and sewn by hand in Nairobi, Kenya." },
  { icon: Leaf, title: "One of One", body: "No duplicates. Every piece is completely unique." },
  { icon: Recycle, title: "Waste Reduced", body: "By reimagining what's already made, we help reduce textile waste." },
];

function Breadcrumbs({ product, categoryName }) {
  return (
    <div className="flex flex-wrap items-center gap-1 text-xs text-[#1B1712]/50">
      <Link to="/" className="hover:text-[#1B1712]">Home</Link>
      <span>/</span>
      <Link to="/shop" className="hover:text-[#1B1712]">Shop</Link>
      <span>/</span>
      <span>{categoryName}</span>
      <span>/</span>
      <span className="text-[#1B1712]">{product.name}</span>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-6 py-10 md:px-10">
      <div className="h-3 w-48 rounded bg-[#eee]" />
      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="aspect-square rounded-sm bg-[#eee]" />
        <div className="space-y-4">
          <div className="h-3 w-1/3 rounded bg-[#eee]" />
          <div className="h-6 w-2/3 rounded bg-[#eee]" />
          <div className="h-4 w-1/4 rounded bg-[#eee]" />
          <div className="h-20 w-full rounded bg-[#eee]" />
        </div>
        <div className="h-96 rounded bg-[#eee]" />
      </div>
    </div>
  );
}

function ReimaginedProductPage({ product, categoryName }) {
  const passport = getPassportData(product);
  // Use real WooCommerce images, fallback to placeholder if none uploaded yet
  const images = product.images?.length > 0
    ? product.images
    : [`https://picsum.photos/seed/${product.id}/900/1125`];

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
      <Breadcrumbs product={product} categoryName={categoryName} />

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr_360px]">
        <div className="lg:col-span-1">
          <ProductGallery images={images} alt={product.name} />
        </div>

        <div>
          <p className="text-xs text-[#1B1712]/40">1 of 1</p>
          <h1 className="mt-1 font-serif text-3xl leading-tight">{product.name}</h1>
          <p className="mt-2 text-lg">{product.price}</p>

          {product.description ? (
            <div
              className="mt-4 text-sm leading-relaxed text-[#1B1712]/60"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-[#1B1712]/60">
              Reimagined from an authentic {product.club} football shirt.
              Individually redesigned and handmade in Nairobi by Rahab Musungu.
            </p>
          )}

          <ul className="mt-6 space-y-2 text-sm text-[#1B1712]/70">
            <li>· One of one — only one in existence</li>
            <li>· Handmade in Kenya</li>
            <li>· Authentic &amp; reimagined — created from an original football shirt</li>
          </ul>

          <div className="mt-6 border border-[#1B1712]/10 bg-[#F3EFE7]/50 p-4 text-xs text-[#1B1712]/60">
            Every piece has a story. Thank you for supporting conscious
            fashion with purpose.
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <BuyButton product={product} />
            <Link
            to="/custom-order"
            className="inline-flex w-fit items-center gap-2 border border-[#1B1712] px-6 py-3 text-xs font-semibold uppercase tracking-widest transition hover:bg-[#1B1712] hover:text-white"
            >
              Enquire About This Piece
            </Link>
          </div>
        </div>

        <div>
          <PassportCard product={product} passport={passport} />
        </div>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#1B1712]/10 pt-8 sm:grid-cols-4">
        {FEATURES.map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="text-center sm:text-left">
              <Icon className="mx-auto h-5 w-5 sm:mx-0" strokeWidth={1.5} />
              <h3 className="mt-2 text-sm font-medium">{f.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#1B1712]/50">{f.body}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function UntouchedProductPage({ product, categoryName }) {
  const images = product.images?.length >= 2
    ? [product.images[0], product.images[1]]
    : [
        `https://picsum.photos/seed/${product.id}-front/900/1125`,
        `https://picsum.photos/seed/${product.id}-back/900/1125`,
      ];

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 md:px-10">
      <Breadcrumbs product={product} categoryName={categoryName} />

      <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-3">
          <div className="aspect-4/5 overflow-hidden rounded-sm bg-[#eee]">
            <img src={images[0]} alt={`${product.name} — front`} className="h-full w-full object-cover" />
          </div>
          <div className="aspect-4/5 overflow-hidden rounded-sm bg-[#eee]">
            <img src={images[1]} alt={`${product.name} — back`} className="h-full w-full object-cover" />
          </div>
          <p className="col-span-2 text-center text-xs text-[#1B1712]/40">
            Front &amp; back — untouched, original condition
          </p>
        </div>

        <div>
          <span className="inline-block rounded-sm bg-black/80 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-white">
            Untouched
          </span>
          <h1 className="mt-3 font-serif text-3xl leading-tight">{product.name}</h1>
          <p className="mt-2 text-lg">{product.price}</p>

          <dl className="mt-6 space-y-3 border-t border-[#1B1712]/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#1B1712]/50">Club</dt>
              <dd className="font-medium">{product.club}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#1B1712]/50">Size</dt>
              <dd className="font-medium">{product.size || "—"}</dd>
            </div>
          </dl>

          {product.description && (
            <div
              className="mt-4 text-sm leading-relaxed text-[#1B1712]/60"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          )}

          <p className="mt-6 text-sm leading-relaxed text-[#1B1712]/60">
            This is an original, pre-owned football shirt sourced from
            Nairobi's markets — sold as found, not yet redesigned. Want it
            reimagined into something new instead?{" "}
            <BuyButton product={product} />
            <Link to="/custom-order" className="text-[#C9A96A] underline">
              Send a custom order
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const { product, loading, error } = useProduct(id);

  if (loading) return <LoadingState />;

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center md:px-10">
        <p className="text-sm text-red-600">Failed to load product: {error}</p>
        <Link to="/shop" className="mt-4 inline-block text-sm text-[#C9A96A] underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center md:px-10">
        <p className="text-sm text-[#1B1712]/60">Product not found.</p>
        <Link to="/shop" className="mt-4 inline-block text-sm text-[#C9A96A] underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  const categoryName =
    CATEGORY_LIST.find((c) => c.slug === product.category)?.name || product.category;

  return product.status === "untouched" ? (
    <UntouchedProductPage product={product} categoryName={categoryName} />
  ) : (
    <ReimaginedProductPage product={product} categoryName={categoryName} />
  );
}
