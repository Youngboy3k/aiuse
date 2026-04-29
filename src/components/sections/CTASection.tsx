"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";

export function CTASection() {
  return (
    <section
      id="contacts"
      className="relative isolate scroll-mt-24 overflow-hidden bg-white/40 py-28 md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 ambient-lavender opacity-90"
      />

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative isolate overflow-hidden rounded-[40px] bg-ink px-8 py-20 text-center text-white md:px-20 md:py-32"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10
                       [background:radial-gradient(120%_80%_at_15%_0%,rgba(76,63,224,0.65)_0%,transparent_60%),radial-gradient(70%_60%_at_100%_100%,rgba(110,99,240,0.5)_0%,transparent_70%),radial-gradient(50%_45%_at_85%_15%,rgba(162,154,255,0.35)_0%,transparent_70%)]"
          />

          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
              Ready when you are
            </span>
            <h2 className="font-display mt-7 text-balance text-4xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
              Turn compliance into a strategic advantage.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-white/75 md:text-xl">
              Most organisations will wait for enforcement. The leaders prepare
              now. Let&apos;s draft a policy that fits your business, your
              regulators and your future.
            </p>

            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="mailto:info@pro-klas.com?subject=AI%20Use%20Policy%20Draft%20Request"
                id="requestyourdraft"
                className="group relative inline-flex h-14 items-center justify-center gap-3 rounded-full bg-white px-9 text-base font-semibold text-ink shadow-[0_24px_60px_-20px_rgba(255,255,255,0.55)] transition-all hover:-translate-y-0.5 hover:bg-brand-100 hover:text-brand hover:shadow-[0_30px_70px_-20px_rgba(255,255,255,0.7)]"
              >
                Request your draft
                <span className="grid size-7 place-items-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
              <Link
                href="mailto:info@pro-klas.com"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-7 text-base font-medium text-white backdrop-blur-md transition-colors hover:border-white/45 hover:bg-white/15"
              >
                <Mail className="size-4" />
                info@pro-klas.com
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
