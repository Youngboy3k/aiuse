"use client";

import {
  Scale,
  Globe2,
  Landmark,
  ShieldCheck,
  Building2,
  Briefcase,
} from "lucide-react";
import { InfiniteSlider } from "@/components/motion-primitives/infinite-slider";

const badges = [
  { icon: Scale, name: "EU AI Act" },
  { icon: Globe2, name: "UAE AI Office" },
  { icon: Landmark, name: "SDAIA / NCA" },
  { icon: ShieldCheck, name: "GDPR" },
  { icon: Building2, name: "ISO/IEC 42001" },
  { icon: Briefcase, name: "OECD AI Principles" },
];

export function RegulationBadges() {
  return (
    <section className="relative isolate overflow-hidden py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 ambient-deep opacity-95"
      />

      <div className="group relative m-auto max-w-7xl px-6">
        <div className="flex flex-col items-center md:flex-row md:gap-10">
          <div className="md:max-w-48 md:border-r md:border-brand-400/30 md:pr-8">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.32em] text-brand md:text-end">
              Aligned with global AI governance frameworks
            </p>
          </div>

          <div className="relative py-6 md:w-[calc(100%-13rem)]">
            <InfiniteSlider speedOnHover={16} speed={42} gap={56}>
              {badges.map((b) => (
                <div
                  key={b.name}
                  className="flex shrink-0 items-center gap-3 rounded-2xl border border-brand-300/40 bg-white/65 px-4 py-2.5 shadow-[0_10px_30px_-18px_rgba(76,63,224,0.45)] backdrop-blur"
                >
                  <span className="grid size-9 place-items-center rounded-xl bg-brand-light text-brand">
                    <b.icon className="size-4.5" strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-sm font-semibold tracking-tight text-foreground md:text-base">
                    {b.name}
                  </span>
                </div>
              ))}
            </InfiniteSlider>

            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background via-background/70 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background via-background/70 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
