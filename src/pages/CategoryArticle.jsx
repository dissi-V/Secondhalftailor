import React from "react";
import { useParams, Link } from "react-router-dom";
import { CATEGORY_LIST, img } from "../data/shopProducts";

// Placeholder copy per category — replace with Rahab's real written
// content (model descriptions, size chart, weight) once available.
const CATEGORY_DETAILS = {
  tops: {
    models: ["Cropped Top", "Corset Top", "Classic Cut"],
    sizeChart: "XS – XXL, based on standard EU sizing.",
    weight: "Approx. 150–220g depending on shirt thickness.",
  },
  "tops-with-skirt": {
    models: ["Two-Piece Set", "High-Waist Skirt Pairing"],
    sizeChart: "XS – XL, top and skirt sized separately.",
    weight: "Approx. 300–400g for the full set.",
  },
  dresses: {
    models: ["Silk Dress", "Structured Dress", "Reworked Kit Dress"],
    sizeChart: "XS – XXL, based on standard EU sizing.",
    weight: "Approx. 250–350g depending on design.",
  },
  swimwear: {
    models: ["One-Piece", "Bikini Set"],
    sizeChart: "XS – L.",
    weight: "Approx. 100–180g.",
  },
  dogwear: {
    models: ["Dog Jersey"],
    sizeChart: "XS (small breeds) – L (large breeds) — measure chest girth and back length.",
    weight: "Approx. 80–150g depending on size.",
    note: "We'll do our best to match the original player-name font on your dog's jersey, replacing it with your dog's name.",
  },
};

export default function CategoryArticle() {
  const { slug } = useParams();
  const category = CATEGORY_LIST.find((c) => c.slug === slug);
  const details = CATEGORY_DETAILS[slug];

  if (!category) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center md:px-10">
        <p className="text-sm text-[#1B1712]/60">Category not found.</p>
        <Link to="/shop" className="mt-4 inline-block text-sm text-[#C9A96A] underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:px-10">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96A]">
        Product Category
      </p>
      <h1 className="mt-2 font-serif text-4xl">{category.name}</h1>
      <p className="mt-3 max-w-xl text-sm text-[#1B1712]/60">
        {category.description}
      </p>

      <div className="mt-8 aspect-[16/7] overflow-hidden rounded-sm bg-[#eee]">
        <img
          src={img(category.seed, 1200, 525)}
          alt={category.name}
          className="h-full w-full object-cover"
        />
      </div>

      {details && (
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <h3 className="font-serif text-lg">Models</h3>
            <ul className="mt-2 space-y-1 text-sm text-[#1B1712]/60">
              {details.models.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-lg">Size Chart</h3>
            <p className="mt-2 text-sm text-[#1B1712]/60">{details.sizeChart}</p>
          </div>
          <div>
            <h3 className="font-serif text-lg">Approximate Weight</h3>
            <p className="mt-2 text-sm text-[#1B1712]/60">{details.weight}</p>
          </div>
          {details.note && (
            <div>
              <h3 className="font-serif text-lg">Good to Know</h3>
              <p className="mt-2 text-sm text-[#1B1712]/60">{details.note}</p>
            </div>
          )}
        </div>
      )}

      <Link
        to="/shop"
        className="mt-10 inline-block text-xs font-semibold uppercase tracking-widest text-[#1B1712]/70 underline hover:text-[#1B1712]"
      >
        ← Back to Shop
      </Link>
    </div>
  );
}
