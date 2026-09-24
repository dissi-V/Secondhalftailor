import React from "react";
import { Leaf, PenTool, Recycle } from "lucide-react";

const FEATURES = [
  {
    icon: Leaf,
    title: "Authentic Shirts",
    body: "We rescue quality football shirts that already exist and give them a brand new life.",
  },
  {
    icon: PenTool,
    title: "Handcrafted.",
    body: "Every piece is designed and sewn by hand with care and attention to detail.",
  },
  {
    icon: Recycle,
    title: "Waste Reduced",
    body: "By reimagining what's already made, we help reduce textile waste.",
  },
];

export default function Features() {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 border-t border-[#1B1712]/10 px-6 py-14 sm:grid-cols-3 md:px-10">
      {FEATURES.map((f) => {
        const Icon = f.icon;
        return (
          <div key={f.title} className="text-center sm:text-left">
            <Icon className="mx-auto h-6 w-6 sm:mx-0" strokeWidth={1.5} />
            <h3 className="mt-3 font-serif text-lg">{f.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#1B1712]/60">
              {f.body}
            </p>
          </div>
        );
      })}
    </section>
  );
}
