"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Mail,
  Users,
  Shield,
  Sparkles,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const pillars = [
  {
    icon: Users,
    title: "Empower Your People",
    description:
      "Focus on enabling individuals to thrive in compliance-driven environments — clear guardrails, real autonomy.",
  },
  {
    icon: Shield,
    title: "Protect Your Brand",
    description:
      "Ensure the integrity and reputation of your organisation through smart, transparent systems.",
  },
  {
    icon: Sparkles,
    title: "Make a Lasting Difference",
    description:
      "Leverage AI and automation to create sustainable, ethical and impactful solutions.",
  },
];

export function InvitationSection() {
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

      const pillarEls = root.current?.querySelectorAll<HTMLElement>("[data-pillar]");
      pillarEls?.forEach((el, i) => {
        gsap.from(el, {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          delay: i * 0.1,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      id="invitation"
      ref={root}
      className="relative isolate scroll-mt-24 overflow-hidden bg-white/45 py-28 md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 ambient-lavender"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-20 -z-10 size-[34rem] rounded-full bg-brand-400/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-10 -z-10 size-[30rem] rounded-full bg-brand-300/35 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-anim-head
            className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand backdrop-blur"
          >
            An invitation
          </span>
          <h2
            data-anim-head
            className="font-display mt-7 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl"
          >
            I&apos;m inviting you to{" "}
            <span className="bg-gradient-to-r from-brand-700 via-brand-500 to-brand-300 bg-clip-text text-transparent">
              build together
            </span>
            .
          </h2>
          <p
            data-anim-head
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Sustainable systems that empower people, protect what you&apos;ve built,
            and leave a difference worth standing behind.
          </p>
        </div>

        <ol className="mt-20 grid gap-5 md:grid-cols-3 md:gap-6">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <li
                key={p.title}
                data-pillar
                className="group relative overflow-hidden rounded-3xl border border-brand/15 bg-gradient-to-br from-white/80 via-white/55 to-brand-100/40 p-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-brand/35 hover:shadow-[0_36px_80px_-30px_rgba(76,63,224,0.45)] md:p-9"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-gradient-to-br from-brand-400/35 to-transparent blur-3xl transition-transform duration-700 group-hover:scale-110"
                />

                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brand/70">
                    0{i + 1}
                  </span>
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-700 via-brand-500 to-brand-400 text-white shadow-[0_18px_40px_-12px_rgba(76,63,224,0.7)] ring-1 ring-white/20">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                </div>

                <h3 className="font-display relative mt-10 text-2xl font-semibold leading-tight tracking-tight text-foreground">
                  {p.title}
                </h3>
                <p className="relative mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
              </li>
            );
          })}
        </ol>

        <div
          data-anim-head
          className="mt-20 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="#requestyourdraft"
            className="cta-pop group relative inline-flex h-14 items-center justify-center gap-2 rounded-full px-9 text-base font-semibold text-white"
          >
            <span className="relative">Book a Consultation</span>
            <ArrowUpRight className="relative size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="mailto:info@pro-klas.com"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-brand/30 bg-white/70 px-7 text-base font-medium text-brand-700 backdrop-blur-md transition-all hover:border-brand/55 hover:bg-white"
          >
            <Mail className="size-4" />
            See contact options
          </Link>
        </div>
      </div>
    </section>
  );
}
