"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Globe2, MessageSquare, Sparkles } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const credentials = [
  {
    icon: Award,
    text: "16+ years of experience in Compliance, Risk Management and GRC",
  },
  {
    icon: Globe2,
    text: "Direct experience working with regulators within the EU, U.S., the UAE",
  },
  {
    icon: MessageSquare,
    text: "Speaks both 'Regulator' and 'pragmatic Business Decision-Maker' fluently",
  },
];

export function WhyUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const head = root.current?.querySelectorAll<HTMLElement>("[data-anim-head]");
      if (head) {
        gsap.from(head, {
          y: 28,
          autoAlpha: 0,
          duration: 0.8,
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
      if (cards) {
        gsap.from(cards, {
          y: 50,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: cards[0],
            start: "top 85%",
            once: true,
          },
        });
      }

      const orbs = root.current?.querySelectorAll<HTMLElement>("[data-orb]");
      orbs?.forEach((orb, i) => {
        gsap.to(orb, {
          yPercent: i % 2 === 0 ? -22 : 18,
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
      id="whyus"
      ref={root}
      className="relative isolate scroll-mt-24 overflow-hidden bg-white/45 py-28 md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 ambient-lavender"
      />
      <div
        data-orb
        aria-hidden
        className="pointer-events-none absolute -left-32 top-32 -z-10 size-[34rem] rounded-full bg-brand-400/35 blur-3xl"
      />
      <div
        data-orb
        aria-hidden
        className="pointer-events-none absolute -right-40 bottom-10 -z-10 size-[30rem] rounded-full bg-brand-300/35 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-anim-head
            className="inline-flex items-center gap-2 rounded-full border border-brand-300/40 bg-white/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand backdrop-blur"
          >
            Why us
          </span>
          <h2
            data-anim-head
            className="font-display mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl"
          >
            Not only compliant. <span className="text-brand">Respected by regulators.</span>
          </h2>
        </div>

        <div className="mt-20 grid grid-flow-dense gap-5 lg:grid-cols-12">
          <div
            data-card
            className="relative overflow-hidden rounded-3xl border border-brand/10 bg-gradient-to-br from-brand to-brand-700 p-10 text-white lg:col-span-7 lg:row-span-2"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-12 size-72 rounded-full bg-brand-300/20 blur-3xl"
            />

            <Sparkles className="size-8 text-white/80" strokeWidth={1.4} />
            <p className="font-display mt-8 text-balance text-3xl font-semibold leading-tight md:text-[2.6rem]">
              Services delivered under <span className="text-brand-100">ProKLAS Services Ltd</span> — built for integrity, security, and transparency.
            </p>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/75">
              Your subject matter expert is{" "}
              <span className="font-semibold text-white">Liudmila Kiriaku</span>,
              an experienced Compliance and GRC professional who translates
              regulatory frameworks into understandable, business-ready action.
            </p>
          </div>

          <div
            data-card
            className="rounded-3xl border border-brand-300/40 bg-gradient-to-br from-white/85 via-white/70 to-brand-100/60 p-8 shadow-[0_30px_80px_-40px_rgba(76,63,224,0.45)] backdrop-blur-md lg:col-span-5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand/70">
              Liudmila brings
            </p>
            <ul className="mt-6 space-y-6">
              {credentials.map((c, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-xl bg-brand-light text-brand">
                    <c.icon className="size-5" strokeWidth={1.5} />
                  </span>
                  <p className="text-[15px] leading-relaxed text-foreground">
                    {c.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-card
            className="rounded-3xl border border-brand-300/40 bg-gradient-to-br from-brand-100/70 via-white/70 to-brand-200/50 p-8 shadow-[0_30px_80px_-40px_rgba(76,63,224,0.45)] backdrop-blur-md lg:col-span-5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand/70">
              Our mission
            </p>
            <p className="font-display mt-4 text-balance text-2xl font-semibold leading-snug tracking-tight text-foreground">
              Help businesses lead AI use{" "}
              <span className="text-brand">responsibly</span> — and turn safety
              into strategy.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              You receive an established framework by which your use of AI is
              made safer, and more importantly — strategic.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
