// Shared look and layout for every page, so sections line up everywhere:
// one container width, one section spacing and one heading style.
export const BRAND = "#9E8465";
export const BG = "#FFF9F1";
export const DEEP = "#F4E9D8"; // slightly deeper cream, used to alternate section backgrounds

export const CONTAINER = "max-w-6xl mx-auto px-6 lg:px-12";
export const SECTION = "py-20 md:py-28";
export const H2 = "font-display text-5xl md:text-6xl leading-[1.05]";
export const EYEBROW = "mb-4 text-xs uppercase tracking-[0.28em] font-sans";

export function r(opacity: number) {
  return `rgba(158,132,101,${opacity})`;
}
