import { useMemo, type ReactNode } from "react";
import { CHRISTMAS_ON, NIGHT_BG } from "@/lib/christmas";

// Winter-night hero decorations: glowing lights and falling snow.
// Both sit behind the content, never block clicks, and stop moving for visitors who reduce motion.

const BOKEH = [
  { x: 8, y: 22, s: 26, c: "#C9A24B", d: 0 },
  { x: 18, y: 60, s: 18, c: "#E8D8B0", d: 1 },
  { x: 30, y: 30, s: 22, c: "#8E3B3B", d: 0.6 },
  { x: 72, y: 26, s: 28, c: "#C9A24B", d: 1.3 },
  { x: 86, y: 56, s: 20, c: "#E8D8B0", d: 0.3 },
  { x: 64, y: 70, s: 16, c: "#8E3B3B", d: 2 },
  { x: 92, y: 20, s: 16, c: "#E8D8B0", d: 1.7 },
  { x: 45, y: 78, s: 20, c: "#C9A24B", d: 0.9 },
];

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

export function NightSky() {
  const flakes = useMemo(() => {
    const count = window.innerWidth < 640 ? 24 : 40;
    return Array.from({ length: count }, () => ({
      left: Math.random() * 100,
      size: 3 + Math.random() * 4,
      opacity: 0.6 + Math.random() * 0.4,
      drift: (Math.random() - 0.5) * 80,
      duration: 9 + Math.random() * 10,
      delay: Math.random() * 18,
    }));
  }, []);
  const still = prefersReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {BOKEH.map((b, i) => (
        <i
          key={i}
          className="night-light"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: b.s,
            height: b.s,
            background: b.c,
            animationDelay: `${b.d}s`,
          }}
        />
      ))}
      {!still &&
        flakes.map((f, i) => (
          <i
            key={i}
            className="night-flake"
            style={
              {
                left: `${f.left}%`,
                width: f.size,
                height: f.size,
                opacity: f.opacity,
                animationDuration: `${f.duration}s`,
                animationDelay: `-${f.delay}s`,
                "--dx": `${f.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
    </div>
  );
}

// ── Winter-night page headers, ribbon and bow for the Story, Menu and Cart pages ──

/** Thin berry ribbon with a stitched line, along the bottom edge of a night header. */
function RibbonEdge() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-3.5"
      style={{ backgroundColor: "#8E3B3B", borderTop: "1px solid rgba(201,162,75,0.7)", borderBottom: "1px solid rgba(201,162,75,0.7)" }}
    >
      <span className="absolute inset-x-0 top-1/2 block border-t border-dashed" style={{ borderColor: "rgba(246,238,221,0.55)" }} />
    </div>
  );
}

/** Page title area in the same winter-night scene as the Home hero. Plain wrapper outside Christmas. */
export function NightSection({ className = "", children }: { className?: string; children: ReactNode }) {
  if (!CHRISTMAS_ON) return <section className={className}>{children}</section>;
  return (
    <section className={`relative overflow-hidden ${className}`} style={{ background: NIGHT_BG }}>
      <NightSky />
      <div className="relative">{children}</div>
      <RibbonEdge />
    </section>
  );
}

/** Small ribbon bow resting on the corner of a card. */
export function Bow({ className = "" }: { className?: string }) {
  if (!CHRISTMAS_ON) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 60"
      width="84"
      className={`pointer-events-none absolute z-10 ${className}`}
      style={{ filter: "drop-shadow(0 3px 5px rgba(0,0,0,0.3))" }}
    >
      <path d="M50 32 C30 4 6 8 10 28 C12 42 36 40 50 32z" fill="#8E3B3B" />
      <path d="M50 32 C70 4 94 8 90 28 C88 42 64 40 50 32z" fill="#8E3B3B" />
      <path d="M50 32 L34 56 L44 54 L50 40 L56 54 L66 56z" fill="#A24B4B" />
      <circle cx="50" cy="32" r="7" fill="#7A2F2F" />
    </svg>
  );
}
