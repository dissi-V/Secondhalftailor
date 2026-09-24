import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import customorder from "../assets/customorder.jpeg";

export default function CustomOrderBanner() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-14 md:px-10">
      <div className="grid grid-cols-1 overflow-hidden rounded-sm bg-[#15100c] text-[#F3EFE7] md:grid-cols-2 md:h-[350px]">
        <div className="flex flex-col justify-center px-8 py-12 md:px-12">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96A]">
            Custom Order
          </p>
          <h2 className="font-serif text-3xl leading-tight md:text-4xl">
            Can't find your club?
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F3EFE7]/75">
            Tell us the club you love, the style you want and your size.
            Rahab will search Nairobi's markets for the perfect authentic
            shirt and create a bespoke design exclusively for you.
          </p>
          <Link
            to="/custom-order"
            className="mt-6 flex w-fit items-center gap-2 bg-[#F3EFE7] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#15100c] transition hover:bg-white"
          >
            Request Your Club <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <p className="mt-4 font-serif text-sm italic text-[#F3EFE7]/50">
            Made just for you
          </p>
        </div>
        <div className="h-[280px] overflow-hidden rounded-sm bg-[#eee] md:h-full">
          <img
            src={customorder}
            alt="Custom tailoring detail"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}