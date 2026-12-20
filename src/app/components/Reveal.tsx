import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

// Scroll animations: things fade and rise into place the first time they scroll into view,
// and photos are unveiled from the top with a slow zoom. The styles live in styles/index.css.
// Visitors who ask their device to reduce motion see the page with no animation.

const STAGGER_MS = 130; // delay between neighbours that share a delay step
const SETTLE_MS = 2000; // when the animation is over, the animation classes are removed

// true once the element has scrolled into view (and stays true)
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true); // very old browsers: just show everything
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, seen] as const;
}

// true a little after `seen`, so hover effects on the element work normally again afterwards
function useSettled(seen: boolean, delay: number) {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (!seen) return;
    const t = window.setTimeout(() => setSettled(true), SETTLE_MS + delay * STAGGER_MS);
    return () => window.clearTimeout(t);
  }, [seen, delay]);
  return settled;
}

interface RevealProps {
  as?: ElementType;
  /** 0, 1, 2... items with a higher number appear a little later */
  delay?: number;
  /** "logo" is a slower fade with a tiny zoom, used for the big logo */
  variant?: "rise" | "logo";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  [prop: string]: unknown;
}

/** Fades and rises into place when scrolled into view. */
export function Reveal({ as: Tag = "div", delay = 0, variant = "rise", className = "", style, children, ...rest }: RevealProps) {
  const [ref, seen] = useInView<HTMLElement>();
  const settled = useSettled(seen, delay);
  const motion = settled ? "" : `reveal${variant === "logo" ? " reveal-logo" : ""}${seen ? " in" : ""}`;

  return (
    <Tag ref={ref} className={`${className} ${motion}`.trim()} style={{ ...style, "--i": delay } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}

interface RevealPhotoProps {
  delay?: number;
  /** size, shape and overflow of the frame, for example "aspect-[4/5] overflow-hidden rounded-2xl" */
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** A photo frame: the picture is unveiled from the top while it settles from a slight zoom. */
export function RevealPhoto({ delay = 0, className = "", style, children }: RevealPhotoProps) {
  // The frame is what we watch: the unveiled layer is clipped to nothing at first,
  // and a fully clipped element would never count as "in view".
  const [ref, seen] = useInView<HTMLDivElement>();
  const settled = useSettled(seen, delay);
  const motion = settled ? "" : `reveal-photo${seen ? " in" : ""}`;

  return (
    <div ref={ref} className={`relative ${className}`} style={style}>
      <div className={`absolute inset-0 ${motion}`.trim()} style={{ "--i": delay } as CSSProperties}>
        {children}
      </div>
    </div>
  );
}
