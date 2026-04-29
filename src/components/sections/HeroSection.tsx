"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, ChevronRight } from "lucide-react";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { AnimatedGroup } from "@/components/ui/AnimatedGroup";
import { BeamsBackground } from "@/components/ui/BeamsBackground";
import type { GlobeConfig } from "@/components/ui/globe";

const World = dynamic(
  () => import("@/components/ui/globe").then((m) => m.World),
  { ssr: false }
);

const transitionVariants = {
  item: {
    hidden: { opacity: 0, filter: "blur(12px)", y: 12 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { type: "spring" as const, bounce: 0.3, duration: 1.5 },
    },
  },
};

const globeConfig: GlobeConfig = {
  pointSize: 4,
  globeColor: "#1203BD",
  showAtmosphere: true,
  atmosphereColor: "#A29AFF",
  atmosphereAltitude: 0.22,
  emissive: "#4C3FE0",
  emissiveIntensity: 0.28,
  shininess: 0.95,
  polygonColor: "rgba(255,255,255,0.78)",
  ambientLight: "#E8E5FF",
  directionalLeftLight: "#A29AFF",
  directionalTopLight: "#FFFFFF",
  pointLight: "#6E63F0",
  arcTime: 1000,
  arcLength: 0.9,
  rings: 1,
  maxRings: 3,
  initialPosition: { lat: 34.6823, lng: 33.0464 },
  autoRotate: true,
  autoRotateSpeed: 0.6,
};

const arcColors = ["#A29AFF", "#C9C2FF", "#FFFFFF", "#6E63F0"];
const pickColor = (i: number) => arcColors[i % arcColors.length];

const arcs = [
  { order: 1, startLat: 34.68, startLng: 33.05, endLat: 24.45, endLng: 54.38, arcAlt: 0.2 },
  { order: 1, startLat: 34.68, startLng: 33.05, endLat: 51.51, endLng: -0.13, arcAlt: 0.3 },
  { order: 1, startLat: 34.68, startLng: 33.05, endLat: 50.85, endLng: 4.35, arcAlt: 0.25 },
  { order: 2, startLat: 34.68, startLng: 33.05, endLat: 24.71, endLng: 46.68, arcAlt: 0.15 },
  { order: 2, startLat: 34.68, startLng: 33.05, endLat: 50.11, endLng: 8.68, arcAlt: 0.3 },
  { order: 2, startLat: 24.45, startLng: 54.38, endLat: 51.51, endLng: -0.13, arcAlt: 0.4 },
  { order: 3, startLat: 24.45, startLng: 54.38, endLat: 52.52, endLng: 13.41, arcAlt: 0.35 },
  { order: 3, startLat: 25.20, startLng: 55.27, endLat: 48.86, endLng: 2.35, arcAlt: 0.4 },
  { order: 3, startLat: 24.71, startLng: 46.68, endLat: 50.11, endLng: 8.68, arcAlt: 0.3 },
  { order: 4, startLat: 51.51, startLng: -0.13, endLat: 40.71, endLng: -74.01, arcAlt: 0.5 },
  { order: 4, startLat: 50.85, startLng: 4.35, endLat: 34.68, endLng: 33.05, arcAlt: 0.2 },
  { order: 4, startLat: 48.86, startLng: 2.35, endLat: 25.20, endLng: 55.27, arcAlt: 0.4 },
  { order: 5, startLat: 52.52, startLng: 13.41, endLat: 24.45, endLng: 54.38, arcAlt: 0.35 },
  { order: 5, startLat: 1.35, startLng: 103.82, endLat: 34.68, endLng: 33.05, arcAlt: 0.5 },
  { order: 5, startLat: 22.32, startLng: 114.17, endLat: 51.51, endLng: -0.13, arcAlt: 0.6 },
  { order: 6, startLat: 35.69, startLng: 139.69, endLat: 22.32, endLng: 114.17, arcAlt: 0.2 },
  { order: 6, startLat: 28.61, startLng: 77.21, endLat: 24.71, endLng: 46.68, arcAlt: 0.25 },
  { order: 7, startLat: 40.71, startLng: -74.01, endLat: 51.51, endLng: -0.13, arcAlt: 0.3 },
  { order: 7, startLat: 34.05, startLng: -118.24, endLat: 35.69, endLng: 139.69, arcAlt: 0.55 },
  { order: 8, startLat: -33.87, startLng: 151.21, endLat: 1.35, endLng: 103.82, arcAlt: 0.3 },
  { order: 8, startLat: -22.91, startLng: -43.17, endLat: 51.51, endLng: -0.13, arcAlt: 0.5 },
  { order: 9, startLat: 24.71, startLng: 46.68, endLat: 22.32, endLng: 114.17, arcAlt: 0.4 },
  { order: 9, startLat: 50.11, startLng: 8.68, endLat: 40.71, endLng: -74.01, arcAlt: 0.45 },
  { order: 10, startLat: 25.20, startLng: 55.27, endLat: 22.32, endLng: 114.17, arcAlt: 0.3 },
  { order: 10, startLat: 41.90, startLng: 12.50, endLat: 24.45, endLng: 54.38, arcAlt: 0.25 },
  { order: 11, startLat: 52.52, startLng: 13.41, endLat: 22.32, endLng: 114.17, arcAlt: 0.45 },
  { order: 11, startLat: 51.51, startLng: -0.13, endLat: 35.69, endLng: 139.69, arcAlt: 0.55 },
  { order: 12, startLat: 24.45, startLng: 54.38, endLat: 22.32, endLng: 114.17, arcAlt: 0.35 },
  { order: 12, startLat: 34.68, startLng: 33.05, endLat: 22.32, endLng: 114.17, arcAlt: 0.5 },
].map((a, i) => ({ ...a, color: pickColor(i) }));

export function HeroSection() {
  return (
    <BeamsBackground
      intensity="medium"
      className="relative isolate"
    >
      <section className="relative pt-32 md:pt-40 pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center sm:mx-auto lg:mr-auto lg:mt-0 relative z-10">
            <AnimatedGroup variants={transitionVariants}>
              <Link
                href="#requestyourdraft"
                className="group mx-auto flex w-fit items-center gap-4 rounded-full border border-white/15 bg-white/[0.06] p-1 pl-4 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/25"
              >
                <span className="text-sm font-medium text-white/90">
                  Built for the EU AI Act &amp; GCC AI Strategies
                </span>
                <span className="block h-4 w-0.5 border-l border-white/15 bg-transparent" />
                <div className="size-6 overflow-hidden rounded-full bg-brand text-white duration-500 group-hover:bg-brand-400">
                  <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                    <span className="flex size-6">
                      <ArrowRight className="m-auto size-3" />
                    </span>
                    <span className="flex size-6">
                      <ArrowRight className="m-auto size-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </AnimatedGroup>

            <TextEffect
              preset="fade-in-blur"
              speedSegment={0.3}
              as="h1"
              className="mx-auto mt-10 max-w-4xl text-balance text-5xl font-semibold tracking-tight text-white drop-shadow-[0_4px_30px_rgba(76,63,224,0.4)] max-md:font-semibold md:text-7xl lg:mt-16 xl:text-[5.25rem]"
            >
              Turn AI from a liability into your strategic edge.
            </TextEffect>

            <TextEffect
              per="line"
              preset="fade-in-blur"
              speedSegment={0.3}
              delay={0.5}
              as="p"
              className="mx-auto mt-8 max-w-2xl text-balance text-lg text-white/75 font-medium"
            >
              We help organisations craft a transparent, compliant AI Use Policy
              that safeguards data, empowers teams and keeps you ahead of competitors.
            </TextEffect>

            <AnimatedGroup
              variants={{
                container: {
                  visible: {
                    transition: { staggerChildren: 0.05, delayChildren: 0.75 },
                  },
                },
                ...transitionVariants,
              }}
              className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                href="#requestyourdraft"
                className="cta-pop group relative inline-flex h-14 items-center justify-center gap-2 rounded-full px-9 text-base font-semibold text-white"
              >
                <span className="relative text-nowrap">Request your draft</span>
                <ArrowRight className="relative ml-1 size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="#contacts"
                className="inline-flex h-14 items-center justify-center gap-1 rounded-full border border-white/25 bg-white/[0.06] px-8 text-base font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/[0.12] hover:border-white/45"
              >
                <span className="text-nowrap">Book a discovery call</span>
                <ChevronRight className="ml-1 size-4" />
              </Link>
            </AnimatedGroup>
          </div>
        </div>

        {/* Globe — sits inside the dark hero, beams behind, brand-purple lit */}
        <div className="mask-b-from-55% relative mt-8 overflow-hidden px-2 sm:mt-12 md:mt-20">
          <div className="relative mx-auto h-[420px] max-w-6xl md:h-[600px] lg:h-[720px]">
            <div className="absolute inset-0">
              <World data={arcs} globeConfig={globeConfig} />
            </div>
          </div>
        </div>
      </section>
    </BeamsBackground>
  );
}

