"use client";

import { motion, type Variants } from "motion/react";
import React from "react";

type Preset = "fade" | "fade-in-blur" | "slide" | "scale";
type Per = "word" | "char" | "line";
type AsTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";

const presets: Record<Preset, { container: Variants; item: Variants }> = {
  fade: {
    container: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
    },
    item: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
  },
  "fade-in-blur": {
    container: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
    },
    item: {
      hidden: { opacity: 0, y: 14, filter: "blur(12px)" },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { type: "spring", bounce: 0.2, duration: 1.2 },
      },
    },
  },
  slide: {
    container: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
    },
    item: {
      hidden: { opacity: 0, y: 18 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    },
  },
  scale: {
    container: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
    },
    item: {
      hidden: { opacity: 0, scale: 0.92 },
      visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
    },
  },
};

interface TextEffectProps {
  children: string;
  preset?: Preset;
  per?: Per;
  speedSegment?: number;
  delay?: number;
  as?: AsTag;
  className?: string;
}

export function TextEffect({
  children,
  preset = "fade-in-blur",
  per = "word",
  speedSegment = 0.05,
  delay = 0,
  as = "p",
  className,
}: TextEffectProps) {
  const { container, item } = presets[preset];

  const containerVariants: Variants = {
    ...container,
    visible: {
      ...(container.visible as object),
      transition: {
        staggerChildren: speedSegment,
        delayChildren: delay,
      },
    },
  };

  const splitContent = (() => {
    if (per === "char") return children.split("");
    if (per === "line") return children.split("\n");
    return children.split(/(\s+)/);
  })();

  const Tag = motion[as] as typeof motion.div;

  return (
    <Tag
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className={className}
      aria-label={children}
    >
      {splitContent.map((segment, i) => {
        const isWhitespace = /^\s+$/.test(segment);
        if (isWhitespace) return <span key={i}>{segment}</span>;
        return (
          <motion.span
            key={i}
            variants={item}
            className="inline-block"
            style={per === "line" ? { display: "block" } : undefined}
          >
            {segment}
          </motion.span>
        );
      })}
    </Tag>
  );
}
