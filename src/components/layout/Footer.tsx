import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";

const legalLinks = [
  { name: "Privacy Policy", href: "#" },
  { name: "Cookies Policy", href: "#" },
  { name: "Terms of Use", href: "#" },
  { name: "Disclaimer", href: "#" },
  { name: "Copyright", href: "#" },
];

const navColumns = [
  {
    heading: "Solution",
    links: [
      { name: "Why us", href: "#whyus" },
      { name: "How it works", href: "#how" },
      { name: "What you get", href: "#deliverables" },
      { name: "Coverage", href: "#coverage" },
    ],
  },
  {
    heading: "Company",
    links: [
      { name: "Request draft", href: "#requestyourdraft" },
      { name: "Contact", href: "#contacts" },
      { name: "FAQ", href: "#faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-80
                   [background:radial-gradient(60%_50%_at_50%_0%,rgba(76,63,224,0.55)_0%,rgba(0,0,0,0)_70%),radial-gradient(38%_32%_at_85%_85%,rgba(110,99,240,0.32)_0%,rgba(0,0,0,0)_75%),radial-gradient(40%_36%_at_12%_70%,rgba(162,154,255,0.22)_0%,rgba(0,0,0,0)_75%)]"
      />

      <div className="mx-auto max-w-7xl px-6 pb-16 pt-24 md:pt-32">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mb-8 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                <Image
                  src="/images/logo-icon.png"
                  alt=""
                  width={32}
                  height={32}
                  className="size-7 object-contain brightness-0 invert"
                />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                AI Use Policy
              </span>
            </div>
            <p className="max-w-md text-balance text-base leading-relaxed text-white/70">
              We help organisations craft a transparent, compliant AI Use Policy
              that safeguards data, empowers teams and keeps you ahead of competitors.
            </p>

            <Link
              href="#requestyourdraft"
              className="group mt-10 inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:bg-brand-100 hover:text-brand"
            >
              Request your draft
              <span className="grid size-7 place-items-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:translate-x-1">
                <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          </div>

          {navColumns.map((col) => (
            <div key={col.heading} className="md:col-span-2">
              <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-200/80">
                {col.heading}
              </h4>
              <ul className="space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.name}>
                    <Link
                      href={l.href}
                      className="text-white/75 transition-colors hover:text-white"
                    >
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-3">
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-200/80">
              Reach us
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5 text-white/80">
                <Mail className="size-4 shrink-0 text-brand-300" />
                <a
                  href="mailto:info@pro-klas.com"
                  className="transition-colors hover:text-white"
                >
                  info@pro-klas.com
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/80">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" />
                <span>Limassol, Cyprus</span>
              </li>
              <li className="flex items-start gap-2.5 text-white/80">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" />
                <span>Abu Dhabi, UAE</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} Liudmila Kiriaku. ProKLAS Services
            Ltd. All Rights Reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/55">
            {legalLinks.map((l) => (
              <li key={l.name}>
                <Link
                  href={l.href}
                  className="transition-colors hover:text-white"
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pointer-events-none select-none px-2 text-center">
        <div className="font-display whitespace-nowrap text-[18vw] font-bold leading-[0.85] text-white/[0.04]">
          AI USE POLICY
        </div>
      </div>
    </footer>
  );
}
