import React from "react";
import { ArrowRight } from "lucide-react";
import { JOURNEY_STEPS } from "../data/journey";

export default function Journey() {
  return (
    <section className="border-y border-[#1B1712]/10 bg-[#F3EFE7]/60 py-12">
      <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#1B1712]/60">
        The Journey
      </p>
      <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-center gap-x-2 gap-y-8 px-6 md:px-10">
        {JOURNEY_STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <React.Fragment key={step.label}>
              <div className="flex w-24 flex-col items-center text-center">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full border border-[#1B1712]/20">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wide">
                  {step.label}
                </p>
                <p className="mt-0.5 text-[10px] text-[#1B1712]/50">
                  {step.sub}
                </p>
              </div>
              {i < JOURNEY_STEPS.length - 1 && (
                <ArrowRight className="mt-4 hidden h-4 w-4 shrink-0 text-[#1B1712]/30 sm:block" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}
