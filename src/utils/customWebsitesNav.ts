import type Lenis from "lenis";

export const CUSTOM_WEBSITES_ID = "custom-websites";
export const CUSTOM_WEBSITES_HASH = `#${CUSTOM_WEBSITES_ID}`;

const HEADER_CLEARANCE_PX = 16;

export function getCustomWebsitesScrollTop(): number | null {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }

  const section = document.getElementById(CUSTOM_WEBSITES_ID);
  if (!section) return null;

  const header = document.querySelector<HTMLElement>('[data-section="navbar"]');
  const headerHeight = header ? header.getBoundingClientRect().height : 0;
  const fallbackOffset = window.matchMedia("(min-width: 768px)").matches ? 112 : 80;
  const offset = headerHeight > 0 ? headerHeight + HEADER_CLEARANCE_PX : fallbackOffset;

  const top = section.getBoundingClientRect().top + window.scrollY - offset;
  return Math.max(0, Math.round(top));
}

export function scrollToCustomWebsites(
  lenis: Lenis | undefined,
  options: { smooth?: boolean } = {},
): number | null {
  const targetTop = getCustomWebsitesScrollTop();
  if (targetTop === null) return null;

  const prefersReducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const shouldSmooth = Boolean(options.smooth) && !prefersReducedMotion;

  if (lenis) {
    lenis.resize();
    lenis.scrollTo(targetTop, {
      immediate: !shouldSmooth,
      force: true,
    });
    if (!shouldSmooth) {
      window.scrollTo(0, targetTop);
    }
    return targetTop;
  }

  if (shouldSmooth) {
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  } else {
    window.scrollTo(0, targetTop);
  }
  return targetTop;
}
