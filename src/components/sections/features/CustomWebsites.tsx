import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { Globe, ArrowRight, Nfc } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import {
  CUSTOM_WEBSITES_HASH,
  CUSTOM_WEBSITES_ID,
  getCustomWebsitesScrollTop,
  scrollToCustomWebsites,
} from "@/utils/customWebsitesNav";

const SETTLE_WINDOW_MS = 2000;
const SETTLE_DELAYS_MS = [80, 220, 500, 1000, 1600];
const ALIGN_TOLERANCE_PX = 12;
const USER_DRIFT_TOLERANCE_PX = 80;
const MAX_ALIGN_ATTEMPTS = 12;
const MODIFIER_KEYS = new Set(["Meta", "Control", "Alt", "Shift", "CapsLock"]);

type CustomWebsitesProps = {
  className?: string;
};

export default function CustomWebsites({ className = "" }: CustomWebsitesProps) {
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  const userInteractedRef = useRef(false);
  const settleDoneRef = useRef(false);
  const lastTargetTopRef = useRef<number | null>(null);
  const isProgrammaticRef = useRef(false);
  const alignAttemptsRef = useRef(0);

  useEffect(() => {
    lenisRef.current = lenis;
    if (
      lenis &&
      !userInteractedRef.current &&
      !settleDoneRef.current &&
      window.location.hash === CUSTOM_WEBSITES_HASH
    ) {
      const targetTop = getCustomWebsitesScrollTop();
      if (targetTop !== null && Math.abs(window.scrollY - targetTop) > ALIGN_TOLERANCE_PX) {
        isProgrammaticRef.current = true;
        scrollToCustomWebsites(lenis, { smooth: false });
        lastTargetTopRef.current = targetTop;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            isProgrammaticRef.current = false;
          });
        });
      }
    }
  }, [lenis]);

  useEffect(() => {
    let active = true;
    let rafId = 0;
    let clearProgRaf1 = 0;
    let clearProgRaf2 = 0;
    let settleTimers: number[] = [];
    let endTimer = 0;
    let resizeObserver: ResizeObserver | null = null;
    let settleCleaned = false;

    const alignIfNeeded = (forceCheck = false) => {
      if (!active || userInteractedRef.current) return;
      if (window.location.hash !== CUSTOM_WEBSITES_HASH) return;
      if (!forceCheck && alignAttemptsRef.current >= MAX_ALIGN_ATTEMPTS) return;

      const targetTop = getCustomWebsitesScrollTop();
      if (targetTop === null) return;

      if (Math.abs(window.scrollY - targetTop) <= ALIGN_TOLERANCE_PX) {
        lastTargetTopRef.current = targetTop;
        return;
      }

      alignAttemptsRef.current += 1;
      isProgrammaticRef.current = true;
      lastTargetTopRef.current = targetTop;
      scrollToCustomWebsites(lenisRef.current, { smooth: false });

      cancelAnimationFrame(clearProgRaf1);
      cancelAnimationFrame(clearProgRaf2);
      clearProgRaf1 = requestAnimationFrame(() => {
        clearProgRaf2 = requestAnimationFrame(() => {
          isProgrammaticRef.current = false;
        });
      });
    };

    const scheduleAlign = () => {
      if (!active || userInteractedRef.current) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => alignIfNeeded());
    };

    const onWheel = () => markUserInteracted();
    const onTouchStart = () => markUserInteracted();
    const onTouchMove = () => markUserInteracted();
    const onPointerDown = () => markUserInteracted();
    const onKeyDown = (e: KeyboardEvent) => {
      if (MODIFIER_KEYS.has(e.key)) return;
      markUserInteracted();
    };
    const onLoad = () => alignIfNeeded(true);
    const onPageShow = () => alignIfNeeded(true);

    const onScroll = () => {
      if (!active || isProgrammaticRef.current || userInteractedRef.current) return;
      if (window.location.hash !== CUSTOM_WEBSITES_HASH) return;

      const targetTop = getCustomWebsitesScrollTop();
      if (targetTop === null) return;

      if (window.scrollY <= 4 && targetTop > 60) {
        scheduleAlign();
        return;
      }

      if (
        lastTargetTopRef.current !== null &&
        Math.abs(window.scrollY - lastTargetTopRef.current) > USER_DRIFT_TOLERANCE_PX
      ) {
        markUserInteracted();
      }
    };

    const cleanupSettle = () => {
      if (settleCleaned) return;
      settleCleaned = true;
      settleDoneRef.current = true;
      cancelAnimationFrame(rafId);
      settleTimers.forEach((id) => window.clearTimeout(id));
      settleTimers = [];
      window.clearTimeout(endTimer);
      resizeObserver?.disconnect();
      resizeObserver = null;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("load", onLoad);
    };

    const markUserInteracted = () => {
      userInteractedRef.current = true;
      cleanupSettle();
    };

    const onHashChange = () => {
      if (window.location.hash === CUSTOM_WEBSITES_HASH) {
        userInteractedRef.current = false;
        alignAttemptsRef.current = 0;
        alignIfNeeded(true);
      } else {
        cleanupSettle();
      }
    };

    window.addEventListener("hashchange", onHashChange);

    if (window.location.hash === CUSTOM_WEBSITES_HASH) {
      userInteractedRef.current = false;
      settleDoneRef.current = false;
      alignAttemptsRef.current = 0;

      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pageshow", onPageShow);

      if (document.readyState !== "complete") {
        window.addEventListener("load", onLoad, { once: true });
      }

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (active && !userInteractedRef.current && !settleCleaned && !settleDoneRef.current) {
            alignIfNeeded(true);
          }
        });
      }

      alignIfNeeded();
      scheduleAlign();

      settleTimers = SETTLE_DELAYS_MS.map((delay) =>
        window.setTimeout(() => alignIfNeeded(), delay),
      );

      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(() => scheduleAlign());
        resizeObserver.observe(document.body);
      }

      endTimer = window.setTimeout(cleanupSettle, SETTLE_WINDOW_MS);
    }

    return () => {
      active = false;
      cancelAnimationFrame(clearProgRaf1);
      cancelAnimationFrame(clearProgRaf2);
      window.removeEventListener("hashchange", onHashChange);
      cleanupSettle();
    };
  }, []);

  return (
    <section
      id={CUSTOM_WEBSITES_ID}
      aria-label="Custom Websites"
      className={`scroll-mt-20 md:scroll-mt-28 py-10 sm:py-14 ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <AppearOnScroll variant="fade" delay={0.05}>
          <div className="kit-card p-6 sm:p-8 lg:p-10 border border-accent/20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Left Copy & Actions */}
              <div className="lg:col-span-7 flex flex-col items-start min-w-0">
                <div className="kit-chip inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4">
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] uppercase">
                    Custom Websites
                  </span>
                </div>

                <TwoToneSweepTitle
                  tag="h2"
                  title="A new website for your business"
                  className="text-[clamp(2rem,5.5vw,3.25rem)] sm:text-[length:var(--text-h1)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] text-foreground mb-4"
                />

                <p className="text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground max-w-xl mb-6">
                  Let customers explore your services, place orders and request appointments. Manage customer details and requests in one place.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full sm:w-auto">
                  <a
                    href="#contact"
                    className="btn-primary h-12 px-6 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium inline-flex items-center justify-center gap-2 w-full sm:w-auto shadow-sm"
                  >
                    <span>Request a website</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href="#nfc-cards"
                    className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-[length:var(--text-small)] font-medium text-muted-foreground hover:text-accent underline underline-offset-4 transition-colors"
                  >
                    <Nfc className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>Google Review Cards from $20 each</span>
                  </a>
                </div>
              </div>

              {/* Right Pricing Summary */}
              <div className="lg:col-span-5 min-w-0">
                <div className="rounded-xl border border-foreground/12 bg-background/85 p-5 sm:p-6 shadow-xs">
                  <div className="flex flex-col gap-3 pb-4 border-b border-foreground/10">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-[clamp(1.75rem,4.5vw,2.25rem)] font-semibold leading-none tracking-tight text-foreground">
                        $999
                      </span>
                      <span className="text-[length:var(--text-body)] font-medium text-foreground">
                        one-time build
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-[length:var(--text-h3)] font-semibold leading-tight text-accent">
                        $49/month
                      </span>
                      <span className="text-[length:var(--text-small)] font-medium text-muted-foreground">
                        for hosting and maintenance
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-[length:var(--text-small)] font-medium text-foreground leading-relaxed">
                    Pay a $500 deposit to start and the remaining $499 when your site is complete.
                  </p>

                  <p className="mt-3 pt-3 border-t border-foreground/10 text-[12px] text-muted-foreground leading-relaxed">
                    New websites only. Advanced email automation is quoted separately.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AppearOnScroll>
      </div>
    </section>
  );
}
