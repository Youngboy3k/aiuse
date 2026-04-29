"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FileText,
  Search,
  Users,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const offerings = [
  {
    icon: FileText,
    title: "Custom Policy Framework",
    description:
      "Specifically fit to your organization's size, risk level, and industry context.",
    detail:
      "A bespoke document that names what's in scope, what's out, and how the policy lives alongside your existing governance.",
  },
  {
    icon: Search,
    title: "AI Risk & Exposure Audit",
    description: "Learn where AI is currently utilized and by whom.",
    detail:
      "Interviews, tooling sweeps, and a heat-map of your real-world AI usage so leadership stops guessing.",
  },
  {
    icon: Users,
    title: "Employee Guidelines",
    description: "Clear do's and don'ts with practical examples.",
    detail:
      "Plain-language playbooks every team can actually use, with redaction patterns built in.",
  },
  {
    icon: ShieldCheck,
    title: "Data Protection & Compliance Layering",
    description:
      "Alignment with GDPR / UAE AI Strategy / KSA Vision 2030 provisions.",
    detail:
      "Every clause mapped to the regulatory frameworks that matter to your business.",
  },
  {
    icon: GraduationCap,
    title: "Optional Training",
    description:
      "Awareness sessions to support policy adoption across your teams.",
    detail:
      "Calibrated to executives, managers and front-line staff — live or recorded.",
  },
];

export function WhatYouGet() {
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
          duration: 0.85,
          ease: "expo.out",
          delay: i * 0.07,
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            once: true,
          },
        });
      });

      const orbs = root.current?.querySelectorAll<HTMLElement>("[data-orb]");
      orbs?.forEach((orb, i) => {
        gsap.to(orb, {
          yPercent: i % 2 === 0 ? -18 : 18,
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

  const [hero, ...rest] = offerings;
  const HeroIcon = hero.icon;

  return (
    <section
      id="deliverables"
      ref={root}
      className="relative isolate scroll-mt-24 overflow-hidden bg-brand-100/40 py-28 md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 ambient-mist opacity-80"
      />
      <div
        data-orb
        aria-hidden
        className="pointer-events-none absolute -right-40 top-32 -z-10 size-[36rem] rounded-full bg-brand-300/35 blur-3xl"
      />
      <div
        data-orb
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-32 -z-10 size-[30rem] rounded-full bg-brand-400/35 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <span
              data-anim-head
              className="inline-flex items-center gap-2 rounded-full border border-brand-300/40 bg-white/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand backdrop-blur"
            >
              Deliverables
            </span>
            <h2
              data-anim-head
              className="font-display mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl"
            >
              Your tailored AI Use Policy, end-to-end.
            </h2>
          </div>
          <p
            data-anim-head
            className="text-base leading-relaxed text-muted-foreground lg:col-span-5 md:text-lg"
          >
            Each engagement is built around your team and your data. Five tracks
            we ship as one cohesive policy.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-12 md:gap-6">
          <article
            data-card
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500 via-brand to-brand-700 p-8 text-white shadow-[0_50px_120px_-40px_rgba(18,3,189,0.5)] transition-all duration-500 hover:-translate-y-1 md:col-span-7 md:row-span-2 md:p-12"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-32 -right-32 size-[32rem] rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-40 -left-32 size-[28rem] rounded-full bg-brand-300/30 blur-3xl"
            />

            <div className="relative flex items-start justify-between gap-6">
              <span className="grid size-14 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
                <HeroIcon className="size-6" strokeWidth={1.5} />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
                Track 01
              </span>
            </div>

            <div className="relative mt-12 md:mt-24">
              <h3 className="font-display text-balance text-3xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
                {hero.title}
              </h3>
              <p className="mt-5 max-w-md text-balance text-base leading-relaxed text-white/85 md:text-lg">
                {hero.description}
              </p>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/65">
                {hero.detail}
              </p>
            </div>
          </article>

          {rest.map((o, i) => {
            const Icon = o.icon;
            const surfaces = [
              "bg-gradient-to-br from-white/80 via-white/55 to-brand-200/55",
              "bg-gradient-to-br from-brand-100/65 via-white/65 to-brand-200/45",
              "bg-gradient-to-br from-white/80 via-brand-100/55 to-brand-200/55",
              "bg-gradient-to-br from-brand-200/55 via-white/65 to-brand-100/65",
            ];
            return (
              <article
                key={o.title}
                data-card
                className={`group relative overflow-hidden rounded-3xl border border-brand-300/40 ${surfaces[i]} p-7 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-brand/45 hover:shadow-[0_36px_80px_-30px_rgba(76,63,224,0.5)] md:col-span-5 md:p-9`}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand-300/25 blur-3xl transition-transform duration-700 group-hover:scale-110"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-xl bg-white/80 text-brand ring-1 ring-brand-300/40 backdrop-blur transition-colors duration-500 group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                    <Icon className="size-5" strokeWidth={1.5} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand/55">
                    Track 0{i + 2}
                  </span>
                </div>

                <h3 className="relative mt-8 font-display text-xl font-semibold leading-tight tracking-tight text-foreground md:text-2xl">
                  {o.title}
                </h3>
                <p className="relative mt-3 text-[14px] leading-relaxed text-muted-foreground">
                  {o.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
