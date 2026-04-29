"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Phone,
  Compass,
  PencilRuler,
  CheckCircle2,
  Rocket,
  ArrowRight,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const steps = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "A focused conversation. We surface your exposure, your stakeholders, and the questions you can't answer yet.",
    icon: Phone,
  },
  {
    number: "02",
    title: "AI Usage Mapping",
    description:
      "Interviews, tooling sweeps, and a heat-map of where AI already lives in your workflows.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Drafting Your Policy",
    description:
      "Tailored to your industry, your business and your culture. Plain language. Approval-ready.",
    icon: PencilRuler,
  },
  {
    number: "04",
    title: "Review & Approval",
    description:
      "Stakeholder alignment across legal, security, HR and the executive line.",
    icon: CheckCircle2,
  },
  {
    number: "05",
    title: "Implementation Support",
    description:
      "Rollout playbook, training collateral and a regulatory tracker — so the policy keeps doing its job.",
    icon: Rocket,
  },
];

export function HowItWorks() {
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

      const cards = root.current?.querySelectorAll<HTMLElement>("[data-step]");
      cards?.forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          autoAlpha: 0,
          duration: 0.85,
          ease: "expo.out",
          delay: i * 0.08,
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });
      });

      const rail = root.current?.querySelector<HTMLElement>("[data-rail]");
      if (rail) {
        gsap.from(rail, {
          scaleX: 0,
          transformOrigin: "left",
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: {
            trigger: rail,
            start: "top 80%",
            once: true,
          },
        });
      }

      const orbs = root.current?.querySelectorAll<HTMLElement>("[data-orb]");
      orbs?.forEach((orb, i) => {
        gsap.to(orb, {
          yPercent: i % 2 === 0 ? -18 : 14,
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
      id="how"
      ref={root}
      className="relative isolate scroll-mt-24 overflow-hidden bg-white/40 py-28 md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 ambient-frost opacity-90"
      />
      <div
        data-orb
        aria-hidden
        className="pointer-events-none absolute -left-32 top-32 -z-10 size-[28rem] rounded-full bg-brand-400/35 blur-3xl"
      />
      <div
        data-orb
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-20 -z-10 size-[30rem] rounded-full bg-brand-300/35 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <span
              data-anim-head
              className="inline-flex items-center gap-2 rounded-full border border-brand-300/40 bg-white/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand backdrop-blur"
            >
              The process
            </span>
            <h2
              data-anim-head
              className="font-display mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl"
            >
              Simple. Clear. Quick.
            </h2>
          </div>
          <p
            data-anim-head
            className="text-base leading-relaxed text-muted-foreground lg:col-span-5 md:text-lg"
          >
            From first conversation to deployment. Each step is scoped so you
            always know what comes next.
          </p>
        </div>

        <div className="relative mt-20">
          <div
            data-rail
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-brand/35 to-transparent lg:block"
          />

          <ol className="grid gap-6 lg:grid-cols-5 lg:gap-5">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <li
                  key={s.title}
                  data-step
                  className="relative"
                >
                  <div className="relative flex flex-col">
                    <span className="relative z-10 mb-6 grid size-[6.5rem] place-items-center self-start rounded-2xl bg-gradient-to-br from-brand-500 via-brand to-brand-700 text-white shadow-[0_24px_60px_-20px_rgba(76,63,224,0.6)] ring-4 ring-white/40 lg:self-auto lg:mx-auto">
                      <Icon className="size-7" strokeWidth={1.6} />
                      <span className="absolute -right-2 -top-2 rounded-lg border border-brand-300/50 bg-white/85 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-brand backdrop-blur">
                        {s.number}
                      </span>
                    </span>

                    <div className="rounded-2xl border border-brand-300/40 bg-gradient-to-br from-white/80 via-white/55 to-brand-200/55 p-6 shadow-[0_24px_60px_-30px_rgba(76,63,224,0.45)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-brand/45 hover:shadow-[0_36px_80px_-30px_rgba(76,63,224,0.55)]">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                        {s.title}
                      </h3>
                      <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                        {s.description}
                      </p>
                    </div>

                    {i < steps.length - 1 && (
                      <ArrowRight
                        aria-hidden
                        className="absolute right-[-1.25rem] top-[2.25rem] hidden size-5 text-brand/40 lg:block"
                        strokeWidth={2}
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
