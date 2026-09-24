import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { img } from "../data/products";

export default function Story() {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-10 md:grid-cols-2 md:items-center md:px-10 md:py-16">
      <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#eee]">
        <img
          src={img("rahab-sewing", 900, 675)}
          alt="Rahab Musungu tailoring a shirt"
          className="h-full w-full object-cover"
        />
      </div>
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96A]">
          Our Story
        </p>
        <h2 className="font-serif text-3xl leading-tight md:text-4xl">
          From Europe to Africa
          <br /> and back again.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#1B1712]/70">
          Every year, thousands of football shirts leave Europe through
          second-hand donations. Many end up in East Africa. Rahab Musungu
          sees potential where others see the end of the road. She searches,
          selects and redesigns each shirt by hand in Nairobi, giving it a
          new purpose and a new story. Each piece then begins its journey
          back to you — one of a kind.
        </p>
        <Link
          to="/our-story"
          className="mt-6 flex w-fit items-center gap-2 border border-[#1B1712] px-6 py-3 text-xs font-semibold uppercase tracking-widest transition hover:bg-[#1B1712] hover:text-white"
        >
          Read Our Story <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
