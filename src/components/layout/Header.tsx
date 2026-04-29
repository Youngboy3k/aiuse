"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const menuItems = [
  { name: "Why us", href: "#whyus" },
  { name: "How it works", href: "#how" },
  { name: "What you get", href: "#deliverables" },
  { name: "Coverage", href: "#coverage" },
  { name: "FAQ", href: "#faq" },
];

export function Header() {
  const [menuState, setMenuState] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <nav
        data-state={menuState ? "active" : "inactive"}
        data-scrolled={isScrolled ? "true" : "false"}
        className="fixed top-0 z-50 w-full px-2"
      >
        <div
          className={cn(
            "mx-auto mt-2 max-w-6xl px-6 transition-all duration-300 lg:px-12",
            !isScrolled &&
              "rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.4)] backdrop-blur-md",
            isScrolled &&
              "max-w-4xl rounded-2xl border border-brand-200/40 bg-white/85 shadow-[0_10px_40px_-20px_rgba(76,63,224,0.4)] px-5 backdrop-blur-lg"
          )}
        >
          <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
            <div className="flex w-full justify-between lg:w-auto">
              <Link
                href="/"
                aria-label="AI Use Policy — home"
                className="flex items-center gap-2.5"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-400 text-white shadow-[0_8px_24px_-8px_rgba(76,63,224,0.6)] ring-1 ring-white/10">
                  <Image
                    src="/images/logo-icon.png"
                    alt=""
                    width={28}
                    height={28}
                    className="size-7 object-contain brightness-0 invert"
                  />
                </span>
                <span
                  className={cn(
                    "font-display text-[15px] font-semibold tracking-tight transition-colors duration-300",
                    isScrolled ? "text-ink" : "text-white"
                  )}
                >
                  AI Use Policy
                </span>
              </Link>

              <button
                onClick={() => setMenuState((s) => !s)}
                aria-label={menuState ? "Close menu" : "Open menu"}
                className={cn(
                  "relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 transition-colors duration-300 lg:hidden",
                  isScrolled ? "text-ink" : "text-white"
                )}
              >
                <Menu
                  className={cn(
                    "m-auto size-6 duration-200",
                    menuState && "rotate-180 scale-0 opacity-0"
                  )}
                />
                <X
                  className={cn(
                    "absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200",
                    menuState && "rotate-0 scale-100 opacity-100"
                  )}
                />
              </button>
            </div>

            <div className="absolute inset-0 m-auto hidden size-fit lg:block">
              <ul className="flex gap-8 text-sm font-medium">
                {menuItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={cn(
                        "block duration-150 transition-colors",
                        isScrolled
                          ? "text-ink-soft/75 hover:text-brand"
                          : "text-white/80 hover:text-white"
                      )}
                    >
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={cn(
                "mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border border-brand-100/50 bg-white/95 p-6 shadow-2xl shadow-brand-900/5 backdrop-blur-xl md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none",
                menuState && "block"
              )}
            >
              <div className="lg:hidden">
                <ul className="space-y-6 text-base font-medium">
                  {menuItems.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuState(false)}
                        className="block text-ink-soft/80 duration-150 hover:text-brand"
                      >
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                <Link
                  href="#contacts"
                  onClick={() => setMenuState(false)}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "h-9 rounded-lg px-4 transition-colors",
                    isScrolled
                      ? "border-brand-200 bg-brand-50 text-brand-700 hover:bg-brand-100 hover:text-brand lg:hidden"
                      : "border-white/25 bg-white/[0.06] text-white hover:bg-white/15 hover:text-white"
                  )}
                >
                  <span>Contact</span>
                </Link>
                <Link
                  href="#requestyourdraft"
                  onClick={() => setMenuState(false)}
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "h-9 rounded-lg bg-gradient-to-br from-brand-700 via-brand-600 to-brand-400 px-4 text-white shadow-[0_6px_18px_-6px_rgba(76,63,224,0.55)] ring-1 ring-white/10 transition-shadow hover:shadow-[0_8px_22px_-6px_rgba(76,63,224,0.7)]",
                    isScrolled && "lg:hidden"
                  )}
                >
                  <span>Request draft</span>
                </Link>
                <Link
                  href="#requestyourdraft"
                  onClick={() => setMenuState(false)}
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "h-9 rounded-lg bg-gradient-to-br from-brand-700 via-brand-600 to-brand-400 px-4 text-white shadow-[0_6px_18px_-6px_rgba(76,63,224,0.55)] ring-1 ring-white/10 transition-shadow hover:shadow-[0_8px_22px_-6px_rgba(76,63,224,0.7)]",
                    isScrolled ? "lg:inline-flex" : "hidden"
                  )}
                >
                  <span>Get started</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
