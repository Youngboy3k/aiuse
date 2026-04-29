"use client";

import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Why invest in an AI Use Policy if we're a small team?",
    answer:
      "AI risk does not depend on company size. Even a small team using AI tools like ChatGPT or Copilot can inadvertently expose client data, violate GDPR, or lose intellectual property. A tailored AI Use Policy protects your organisation from day one and signals maturity to clients and partners.",
  },
  {
    question: "What if regulations change?",
    answer:
      "Regulations will evolve — that's certain. Our framework is designed to be adaptive. We track regulatory developments across the EU AI Act, UAE AI Office guidelines, and SDAIA/NCA requirements. Your policy includes a review mechanism so it stays current as the landscape shifts.",
  },
  {
    question: "How long does it take?",
    answer:
      "From the initial Discovery Call to a draft AI Use Policy, the process typically takes 2–4 weeks depending on your organisation's size and complexity. The Discovery Call itself takes about 30 minutes, and we work to minimise disruption to your operations.",
  },
  {
    question: "Will the policy fit our specific industry?",
    answer:
      "Yes. Each policy is built around your sector's risk profile, your data flows, and your existing governance. Finance, legal, healthcare, education and consulting each receive tailored guardrails.",
  },
];

export function FAQSection() {
  return (
    <section
      id="faq"
      className="relative isolate scroll-mt-24 overflow-hidden bg-brand-100/40 py-28 md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 ambient-lavender opacity-90"
      />

      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-300/40 bg-white/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand backdrop-blur">
              FAQ
            </span>
            <h2 className="font-display mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl">
              Questions, answered straight.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
              Still wondering about something specific? Send a note — we
              usually respond within one business day.
            </p>
            <a
              href="mailto:info@pro-klas.com"
              className="mt-8 inline-flex items-center gap-2 rounded-xl border border-brand-300/45 bg-white/80 px-5 py-3 text-sm font-medium text-foreground shadow-[0_12px_30px_-18px_rgba(76,63,224,0.5)] backdrop-blur transition-all hover:border-brand hover:bg-brand hover:text-white hover:shadow-[0_18px_40px_-12px_rgba(76,63,224,0.6)]"
            >
              info@pro-klas.com
            </a>
          </motion.div>

          <div className="lg:col-span-7">
            <Accordion className="space-y-3">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  className="overflow-hidden rounded-2xl border border-brand-300/40 bg-gradient-to-br from-white/75 via-white/55 to-brand-200/50 px-6 backdrop-blur-md transition-all duration-300 data-[open]:border-brand/45 data-[open]:from-brand-100/80 data-[open]:via-white/70 data-[open]:to-brand-200/65 data-[open]:shadow-[0_28px_70px_-30px_rgba(76,63,224,0.45)]"
                >
                  <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:no-underline">
                    {f.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-[15px] leading-relaxed text-muted-foreground">
                    {f.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
