"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Landmark, Globe2, Building2, Briefcase } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const regulations = [
  {
    icon: Landmark,
    region: "European Union",
    title: "EU AI Act",
    penalty: "Up to 6% of global revenue",
    description:
      "Strict rules and major penalties. Without an AI Use Policy, your organisation faces serious compliance and reputational risk.",
    surface: "bg-gradient-to-br from-white/75 via-brand-100/65 to-brand-200/55",
    glow: "from-brand-400/45 to-transparent",
  },
  {
    icon: Globe2,
    region: "United Arab Emirates",
    title: "UAE AI Office",
    penalty: "Digital Strategy 2025–2027",
    description:
      "The AI Office promotes secure, ethical adoption. A formal AI Use Policy demonstrates alignment with national priorities and supports the Emirates' vision as a global leader in AI-driven government.",
    surface: "bg-gradient-to-br from-brand-100/70 via-white/60 to-brand-200/55",
    glow: "from-brand-300/55 to-transparent",
  },
  {
    icon: Building2,
    region: "Saudi Arabia",
    title: "SDAIA / NCA",
    penalty: "Vision 2030",
    description:
      "The Kingdom has embraced AI compliance and ethics principles through SDAIA and NCA. Being AI Use Policy-ready is crucial to work with government and enterprise stakeholders.",
    surface: "bg-gradient-to-br from-white/75 via-brand-200/45 to-brand-100/70",
    glow: "from-brand-200/55 to-transparent",
  },
  {
    icon: Briefcase,
    region: "Industry-specific",
    title: "Sector frameworks",
    penalty: "EU & GCC",
    description:
      "Finance, legal, healthcare and education now receive sector-specific AI guidelines across the EU and GCC. Organisations with internal AI Use Policy adjust more seamlessly as enforcement begins.",
    surface: "bg-gradient-to-br from-brand-200/55 via-white/55 to-brand-100/70",
    glow: "from-brand-400/45 to-transparent",
  },
];

export function GlobalRegulation() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const head = root.current?.querySelectorAll<HTMLElement>("[data-anim-head]");
      if (head) {
        gsap.from(head, {
          y: 28,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            once: true,
          },
        });
      }

      const cards = root.current?.querySelectorAll<HTMLElement>("[data-card]");
      cards?.forEach((card, i) => {
        gsap.from(card, {
          y: 50,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          delay: i * 0.08,
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });
      });

      const orbs = root.current?.querySelectorAll<HTMLElement>("[data-orb]");
      orbs?.forEach((orb, i) => {
        gsap.to(orb, {
          yPercent: i % 2 === 0 ? -20 : 20,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      id="coverage"
      ref={root}
      className="relative isolate scroll-mt-24 overflow-hidden bg-brand-100/40 py-28 md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 ambient-lavender opacity-90"
      />
      <div
        data-orb
        aria-hidden
        className="pointer-events-none absolute -right-32 top-20 -z-10 size-[36rem] rounded-full bg-brand-400/35 blur-3xl"
      />
      <div
        data-orb
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-32 -z-10 size-[30rem] rounded-full bg-brand-300/30 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-anim-head
            className="inline-flex items-center gap-2 rounded-full border border-brand-300/40 bg-white/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand backdrop-blur"
          >
            Global coverage
          </span>
          <h2
            data-anim-head
            className="font-display mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl"
          >
            Built on the world&apos;s major AI frameworks.
          </h2>
          <p
            data-anim-head
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Stay in sync with worldwide AI governance — especially across the EU
            and the GCC region.
          </p>
        </div>

        <div className="mt-20 grid grid-flow-dense gap-5 md:grid-cols-12">
          {regulations.map((r, i) => {
            const isWide = i === 0 || i === 3;
            return (
              <article
                key={i}
                data-card
                className={`group relative overflow-hidden rounded-3xl border border-brand-300/40 ${r.surface} p-8 backdrop-blur-md transition-all duration-500 hover:border-brand/45 hover:shadow-[0_36px_90px_-36px_rgba(76,63,224,0.5)] md:p-10 ${
                  isWide ? "md:col-span-7" : "md:col-span-5"
                }`}
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-gradient-to-br ${r.glow} blur-3xl transition-transform duration-700 group-hover:scale-110`}
                />

                <div className="relative flex flex-wrap items-center justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-xl bg-white/80 text-brand ring-1 ring-brand-300/40 backdrop-blur transition-all duration-500 group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                    <r.icon className="size-6" strokeWidth={1.5} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand/65">
                    {r.region}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl font-semibold leading-tight tracking-tight text-foreground md:text-3xl">
                  {r.title}
                </h3>
                <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-brand-300/45 bg-white/75 px-3 py-1 text-[12px] font-semibold text-brand backdrop-blur">
                  {r.penalty}
                </p>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                  {r.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
