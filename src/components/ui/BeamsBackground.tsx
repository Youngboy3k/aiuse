"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface BeamsBackgroundProps {
  className?: string;
  children?: React.ReactNode;
  intensity?: "subtle" | "medium" | "strong";
}

interface Beam {
  x: number;
  y: number;
  width: number;
  length: number;
  angle: number;
  speed: number;
  opacity: number;
  hue: number;
  saturation: number;
  lightness: number;
  pulse: number;
  pulseSpeed: number;
}

// Hue range matches our brand palette: brand-700 (#0D0287, hsl ~250)
// to brand-300 (#A29AFF, hsl ~245). Keep narrow so beams feel like one family.
const BRAND_HUE_MIN = 250;
const BRAND_HUE_RANGE = 22;

function createBeam(width: number, height: number): Beam {
  const angle = -35 + Math.random() * 10;
  return {
    x: Math.random() * width * 1.5 - width * 0.25,
    y: Math.random() * height * 1.5 - height * 0.25,
    width: 30 + Math.random() * 60,
    length: height * 2.5,
    angle,
    speed: 0.6 + Math.random() * 1.2,
    opacity: 0.12 + Math.random() * 0.14,
    hue: BRAND_HUE_MIN + Math.random() * BRAND_HUE_RANGE,
    saturation: 70 + Math.random() * 14,
    lightness: 65 + Math.random() * 12,
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.02 + Math.random() * 0.03,
  };
}

export function BeamsBackground({
  className,
  children,
  intensity = "strong",
}: BeamsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beamsRef = useRef<Beam[]>([]);
  const animationFrameRef = useRef<number>(0);
  const MINIMUM_BEAMS = 10;

  const opacityMap = {
    subtle: 0.7,
    medium: 0.85,
    strong: 1,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const updateCanvasSize = () => {
      // Cap DPR at 1.25 — the canvas is heavily blurred so high DPR is wasted GPU.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      const totalBeams = MINIMUM_BEAMS * 1.5;
      beamsRef.current = Array.from({ length: totalBeams }, () =>
        createBeam(canvas.width, canvas.height)
      );
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    // Pause beams when the hero is scrolled out of view — saves a lot of CPU/GPU.
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    function resetBeam(beam: Beam, index: number, totalBeams: number) {
      if (!canvas) return beam;

      const column = index % 3;
      const spacing = canvas.width / 3;

      beam.y = canvas.height + 100;
      beam.x =
        column * spacing +
        spacing / 2 +
        (Math.random() - 0.5) * spacing * 0.5;
      beam.width = 100 + Math.random() * 100;
      beam.speed = 0.5 + Math.random() * 0.4;
      beam.hue = BRAND_HUE_MIN + (index * BRAND_HUE_RANGE) / totalBeams;
      beam.saturation = 80 + Math.random() * 12;
      beam.lightness = 60 + Math.random() * 14;
      beam.opacity = 0.22 + Math.random() * 0.12;
      return beam;
    }

    function drawBeam(c: CanvasRenderingContext2D, beam: Beam) {
      c.save();
      c.translate(beam.x, beam.y);
      c.rotate((beam.angle * Math.PI) / 180);

      const pulsingOpacity =
        beam.opacity *
        (0.8 + Math.sin(beam.pulse) * 0.2) *
        opacityMap[intensity];

      const gradient = c.createLinearGradient(0, 0, 0, beam.length);
      const colorStop = (a: number) =>
        `hsla(${beam.hue}, ${beam.saturation}%, ${beam.lightness}%, ${a})`;

      gradient.addColorStop(0, colorStop(0));
      gradient.addColorStop(0.1, colorStop(pulsingOpacity * 0.5));
      gradient.addColorStop(0.4, colorStop(pulsingOpacity));
      gradient.addColorStop(0.6, colorStop(pulsingOpacity));
      gradient.addColorStop(0.9, colorStop(pulsingOpacity * 0.5));
      gradient.addColorStop(1, colorStop(0));

      c.fillStyle = gradient;
      c.fillRect(-beam.width / 2, 0, beam.width, beam.length);
      c.restore();
    }

    function animate() {
      if (!canvas || !ctx) return;

      if (isVisible) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.filter = "blur(35px)";

        const totalBeams = beamsRef.current.length;
        beamsRef.current.forEach((beam, index) => {
          beam.y -= beam.speed;
          beam.pulse += beam.pulseSpeed;

          if (beam.y + beam.length < -100) {
            resetBeam(beam, index, totalBeams);
          }

          drawBeam(ctx, beam);
        });
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      observer.disconnect();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [intensity]);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-[#0A0A1A]",
        className
      )}
    >
      {/* Static brand-purple radial wash matching the footer gradient. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0
                   [background:radial-gradient(60%_50%_at_50%_0%,rgba(76,63,224,0.55)_0%,transparent_70%),radial-gradient(38%_32%_at_85%_85%,rgba(110,99,240,0.32)_0%,transparent_75%),radial-gradient(40%_36%_at_12%_70%,rgba(162,154,255,0.22)_0%,transparent_75%)]"
      />

      <canvas
        ref={canvasRef}
        aria-hidden
        className="absolute inset-0"
        style={{ filter: "blur(12px)" }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
