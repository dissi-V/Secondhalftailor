import React from "react";
import { ArrowRight } from "lucide-react";

// Put your 3 photos in src/assets/, then import them here.
// Rename these filenames to match your actual files.
import worn from "../assets/word.jpeg";
import rediscovered from "../assets/Rediscovered.jpeg";
import reimagined from "../assets/Rediscovered.jpeg";

const STEPS = [
  { image: worn, title: "Worn.", body: "Once loved on the pitch in Europe." },
  { image: rediscovered, title: "Rediscovered.", body: "Found in Nairobi's vibrant markets." },
  { image: reimagined, title: "Reimagined.", body: "Transformed into unique fashion." },
];

export default function Triptych() {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-14 md:grid-cols-3 md:px-10">
      {STEPS.map((step, i) => (
        <div key={step.title} className="relative">
          <div className="aspect-square overflow-hidden rounded-sm bg-[#eee]">
            <img
              src={step.image}
              alt={step.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-4 flex items-center gap-2">
            <h3 className="font-serif text-lg">{step.title}</h3>
            {i < STEPS.length - 1 && (
              <ArrowRight className="hidden h-4 w-4 text-[#C9A96A] md:block" />
            )}
          </div>
          <p className="mt-1 text-sm text-[#1B1712]/60">{step.body}</p>
        </div>
      ))}
    </section>
  );
}