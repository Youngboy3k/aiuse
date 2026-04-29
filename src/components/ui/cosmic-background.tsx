"use client";

// Deterministic pseudo-random so server and client render identical positions
// (no hydration mismatch).
function rand(seed: number) {
  const x = Math.sin(seed * 9173.117) * 43758.5453;
  return x - Math.floor(x);
}

const stars = Array.from({ length: 110 }, (_, i) => {
  const tier = i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
  // Round to 2 decimals so SSR and client serialize identically (no hydration mismatch).
  const round = (n: number) => Math.round(n * 100) / 100;
  return {
    id: i,
    top: round(rand(i + 1) * 100),
    left: round(rand(i + 211) * 100),
    size: tier === 2 ? 2.4 : tier === 1 ? 1.6 : 0.9,
    opacity: tier === 2 ? 0.95 : tier === 1 ? 0.7 : 0.4,
    delay: round(rand(i + 503) * 4),
    duration: round(2.5 + rand(i + 977) * 3),
    tier,
  };
});

export function CosmicBackground() {

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Deep cosmic base — dark from top so white headline text reads cleanly.
          The Header has its own glass background for legibility. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.22 0.06 282) 0%, oklch(0.18 0.05 278) 35%, oklch(0.15 0.04 272) 70%, oklch(0.17 0.05 268) 90%, oklch(0.965 0.028 258) 100%)",
        }}
      />

      {/* Purple bloom, top-left */}
      <div
        className="absolute -left-[10%] top-[10%] h-[55vh] w-[55vh] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.50 0.22 295 / 0.55), transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Blue bloom, mid-right */}
      <div
        className="absolute -right-[12%] top-[42%] h-[68vh] w-[68vh] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.55 0.18 250 / 0.45), transparent 72%)",
          filter: "blur(90px)",
        }}
      />

      {/* Lavender lift, lower-center */}
      <div
        className="absolute left-[24%] top-[60%] h-[42vh] w-[42vh] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.62 0.15 290 / 0.32), transparent 75%)",
          filter: "blur(70px)",
        }}
      />

      {/* Stars — pure DOM, CSS twinkle, no JS animation loop */}
      <div className="absolute inset-0">
        {stars.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-white twinkle"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
              boxShadow:
                s.tier === 2
                  ? "0 0 6px rgba(210, 200, 255, 0.7)"
                  : undefined,
            }}
          />
        ))}
      </div>

      {/* Subtle grain */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />

    </div>
  );
}
