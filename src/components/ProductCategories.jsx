import React from "react";
import { Link } from "react-router-dom";
import { CATEGORY_LIST, img } from "../data/shopProducts";

export default function ProductCategories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 md:px-10">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em]">
        Our Product Categories
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {CATEGORY_LIST.map((cat) => (
          <Link
            key={cat.slug}
            to={`/categories/${cat.slug}`}
            className="group block"
          >
            <div className="aspect-square overflow-hidden rounded-sm bg-[#eee]">
              <img
                src={img(cat.seed, 500, 500)}
                alt={cat.name}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-sm font-medium">{cat.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
