import React, { useState } from "react";
import ClubSearch from "../components/ClubSearch";
import ProductCategories from "../components/ProductCategories";
import ProductBrowser from "../components/ProductBrowser";

export default function Shop() {
  const [clubFilter, setClubFilter] = useState("");

  return (
    <div>
      <div className="mx-auto max-w-7xl px-6 pt-16 md:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A96A]">
          Shop
        </p>
        <h1 className="mt-2 font-serif text-4xl">The Full Collection</h1>
        <p className="mt-3 max-w-md text-sm text-[#1B1712]/60">
          Every piece is one of one — once it's gone, it's gone.
        </p>

        <div className="mt-8">
          <ClubSearch onSelectClub={setClubFilter} />
        </div>
      </div>

      <ProductCategories />
      <ProductBrowser clubFilter={clubFilter} />
    </div>
  );
}
