"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertTriangle,
  ShieldAlert,
  Smartphone,
  EyeOff,
  FileWarning,
  UserX,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const risks = [
  {
    icon: AlertTriangle,
    title: "Employees are already leveraging AI tools",
    description:
      "ChatGPT, Google Gemini, Microsoft Copilot and others are being used to automate tasks — sometimes with clients' sensitive data.",
  },
  {
    icon: ShieldAlert,
    title: "Without sufficient guidance from within",
    description:
      "It generates legal risk — GDPR violations, IP disclosure, client goodwill loss and others.",
  },
  {
    icon: Smartphone,
    title: "Tools accessed through individual devices",
    description:
      "Corporate and client information can be sent to third-party or open-source models — oftentimes without the knowledge or consent of the organisation.",
  },
  {
    icon: EyeOff,
    title: "Happening without formal approval or oversight",
    description: "Often leaving organizations unaware of the scale or risk.",
  },
  {
    icon: FileWarning,
    title: "Generic IT policies are not enough",
    description:
      "They cannot solve the distinct and developing risks posed by the use of AI.",
  },
  {
    icon: UserX,
    title: "Would we be comfortable?",
    description:
      "Would we, as individuals, be at ease if artificial intelligence systems used our data without us even knowing?",
  },
];

export function ShadowAIRisk() {
  const root = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (headRef.current) {
        const lines = headRef.current.querySelectorAll<HTMLElement>("[data-anim]");
        gsap.from(lines, {
          y: 28,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: headRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }

      const items = root.current?.querySelectorAll<HTMLLIElement>("li[data-risk]");
      if (items) {
        items.forEach((item) => {
          const num = item.querySelector("[data-num]");
          const body = item.querySelector("[data-body]");
          const rule = item.querySelector("[data-rule]");
          gsap
            .timeline({
              scrollTrigger: {
                trigger: item,
                start: "top 85%",
                once: true,
              },
            })
            .from(rule, { scaleX: 0, transformOrigin: "left", duration: 0.6, ease: "power2.out" })
            .from(num, { y: 20, autoAlpha: 0, duration: 0.55, ease: "power3.out" }, "-=0.3")
            .from(body, { y: 18, autoAlpha: 0, duration: 0.55, ease: "power3.out" }, "-=0.4");
        });
      }

      if (orbRef.current) {
        gsap.to(orbRef.current, {
          yPercent: -25,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    },
    { scope: root }
  );

  return (
    <section
      id="aiuse"
      ref={root}
      className="relative isolate scroll-mt-24 overflow-hidden bg-brand-100/35 py-28 md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 ambient-frost"
      />
      <div
        ref={orbRef}
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 -z-10 size-[36rem] rounded-full bg-brand-400/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-10 -z-10 size-[30rem] rounded-full bg-brand-300/35 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div ref={headRef} className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <span
              data-anim
              className="inline-flex items-center gap-2 rounded-full border border-brand-300/40 bg-white/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand backdrop-blur"
            >
              <span className="size-1.5 rounded-full bg-brand animate-pulse" />
              Shadow AI
            </span>
            <h2
              data-anim
              className="font-display mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl"
            >
              Shadow AI is already inside your business
              <span className="text-brand"> = silent risk.</span>
            </h2>
            <p
              data-anim
              className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              Most leaders cannot answer the simple question: which AI tools are
              our people using, and with which data? That gap is where exposure
              lives.
            </p>

            <div
              data-anim
              className="relative mt-10 overflow-hidden rounded-2xl border border-brand-300/40 bg-gradient-to-br from-brand-100/80 via-white/55 to-brand-200/65 p-7 backdrop-blur-md shadow-[0_30px_60px_-30px_rgba(76,63,224,0.4)]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-brand-300/40 blur-3xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -left-12 -bottom-16 size-40 rounded-full bg-brand-400/25 blur-3xl"
              />
              <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-brand/85">
                Why this is strategic
              </p>
              <p className="relative mt-3 text-[15px] leading-relaxed text-foreground">
                The majority of companies remain unprepared. Adopting an AI Use
                Policy today is a sign of maturity, vision, and readiness to
                clients and regulators.
              </p>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {risks.map((r, i) => (
              <li
                key={i}
                data-risk
                className="group relative grid grid-cols-[auto_1fr] items-start gap-6 py-7 md:gap-10 md:py-9"
              >
                <span
                  data-rule
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-px bg-brand/20 ${i === 0 ? "hidden" : ""}`}
                />
                <span
                  data-num
                  className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-none tracking-tight text-brand/30 transition-colors duration-500 group-hover:text-brand/70"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div data-body className="min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-lg bg-brand-light text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <r.icon className="size-4.5" strokeWidth={1.6} />
                    </span>
                    <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-foreground md:text-xl">
                      {r.title}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-muted-foreground">
                    {r.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
