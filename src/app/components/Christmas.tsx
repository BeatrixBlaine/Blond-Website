import { useMemo } from "react";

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
