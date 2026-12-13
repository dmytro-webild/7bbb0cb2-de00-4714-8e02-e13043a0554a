import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };
type Metric = { label: string; value: string; change?: string };
type EventItem = { time: string; title: string; meta?: string };
type ChartPoint = { label: string; value: number };
type DashboardChart = ChartPoint[] | { title?: string; legend?: string[]; bars?: { label: string; value: number; target?: number }[] };

type Dashboard = {
  metric?: Metric;
  events?: EventItem[];
  chart?: DashboardChart;
  [key: string]: unknown;
};

type HeroFluidDashboardProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  variant?: "overview" | "board" | "chart";
  dashboard?: Dashboard;
  introDelay?: number;
  className?: string;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const useCentreOrigins = (ref: RefObject<HTMLElement | null>, key: string) => {
  const [origins, setOrigins] = useState<string[]>([]);
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const measure = () => {
      const cx = box.offsetWidth / 2;
      const cy = box.offsetHeight / 2;
      const words = Array.from(box.querySelectorAll<HTMLElement>("[data-word]"));
      setOrigins(words.map((word) => `${cx - word.offsetLeft}px ${cy - word.offsetTop}px`));
    };
    measure();
    document.fonts?.ready?.then(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [ref, key]);
  return origins;
};

const OutWord = ({ index, total, progress, origin, reduce, children }: { index: number; total: number; progress: MotionValue<number>; origin?: string; reduce: boolean; children: ReactNode }) => {
  const reverse = total - 1 - index;
  const gap = total > 1 ? Math.min(0.08, 0.32 / (total - 1)) : 0;
  const length = 1 - (total - 1) * gap;
  const local = useTransform(progress, (v) => {
    const t = clamp01((v - reverse * gap) / length);
    return t * t;
  });
  const scale = useTransform(local, (t) => (reduce ? 1 : 1 + t));
  const opacity = useTransform(local, (t) => 1 - t);
  const filter = useTransform(local, (t) => (reduce ? "none" : `blur(${8 * t}px)`));
  return (
    <motion.div data-word className="inline-block whitespace-nowrap will-change-transform" style={{ scale, opacity, filter, transformOrigin: origin }}>
      {children}
    </motion.div>
  );
};

export default function HeroFluidDashboard({
  tag = "AI Receptionist Pilot · tapline.services",
  title = "Miss fewer calls. Win more customers.",
  description = "Tapline helps local businesses capture inquiries with an AI receptionist tailored to their business.",
  primaryButton = { text: "Request a free demo", href: "#contact" },
  secondaryButton = { text: "View call flow", href: "#process" },
  dashboard = {
    metric: { label: "Calls Handled (Pilot Demo)", value: "128", change: "+34% saved" },
    events: [
      { time: "09:42 AM", title: "HVAC Repair Inquiry", meta: "Address & Callback Captured" },
      { time: "11:15 AM", title: "Automated FAQ Answered", meta: "Hours & Location Shared" },
      { time: "02:08 PM", title: "Service Request Logged", meta: "Staff Review Queue" },
    ],
  },
  introDelay = 0.4,
  className,
}: HeroFluidDashboardProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const chars = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = Boolean(useReducedMotion());
  const heading = title.trim();
  const titleWords = heading.split(/\s+/).filter(Boolean);
  const hasButtons = Boolean(primaryButton || secondaryButton);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const out = useTransform(scrollYProgress, [0, 0.32], [0, 1]);
  const titleOrigins = useCentreOrigins(titleRef, heading);

  useEffect(() => {
    const list = chars.current.filter((el): el is HTMLDivElement => !!el);
    if (!list.length || reduce) return;
    const probe = list[0];
    const prev = probe.style.color;
    probe.style.color = "var(--accent)";
    const accent = getComputedStyle(probe).color;
    probe.style.color = prev;
    const white = getComputedStyle(probe).color;
    const stagger = Math.min(0.045, 1.2 / list.length);
    const animations = list.map((el, i) =>
      el.animate(
        [
          { opacity: 0, color: accent },
          { opacity: 1, color: accent, offset: 0.4 },
          { opacity: 1, color: white },
        ],
        { duration: 800, delay: (introDelay + 0.2 + i * stagger) * 1000, easing: "cubic-bezier(0.45, 0, 0.55, 1)", fill: "backwards" },
      ),
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, [heading, introDelay, reduce]);

  let charIndex = 0;

  return (
    <section ref={sectionRef} data-scene aria-label="Hero" className={cn("relative z-[2] bg-background text-deep-foreground pt-20", className)}>
      <TerminalNotch bottom={{}} className="-mb-[1.25rem] bg-deep lg:-mb-[2.5rem]">
        <div className="relative min-h-[90svh] overflow-hidden px-[var(--gutter)] py-[clamp(4rem,10vh,8rem)] text-white">
          <div className="mx-auto flex max-w-[56rem] flex-col items-center text-center">
            {tag && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay }}
                className="mb-[clamp(1rem,2vw,1.5rem)] flex items-center gap-[0.625rem]"
              >
                <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent" />
                <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-white/80">
                  {tag}
                </p>
              </motion.div>
            )}

            <h1
              ref={titleRef}
              aria-label={heading}
              className="relative max-w-[min(100%,14em)] text-[length:min(var(--text-display),11vw)] leading-[0.98] tracking-[-0.035em] text-balance"
            >
              {titleWords.map((word, w) => (
                <div key={w} aria-hidden="true" className="inline">
                  {w > 0 && " "}
                  <OutWord index={w} total={titleWords.length} progress={out} origin={titleOrigins[w]} reduce={reduce}>
                    {Array.from(word).map((char) => {
                      const i = charIndex++;
                      return (
                        <div key={i} ref={(el) => void (chars.current[i] = el)} className="inline">
                          {char}
                        </div>
                      );
                    })}
                  </OutWord>
                </div>
              ))}
            </h1>

            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.3 }}
                className="mt-[clamp(1.25rem,2.5vw,2rem)] max-w-[36rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.45] text-white/75"
              >
                {description}
              </motion.p>
            )}

            {hasButtons && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EXPO_OUT, delay: introDelay + 0.5 }}
                className="mt-[clamp(1.75rem,3vw,2.75rem)] flex w-full flex-col items-stretch justify-center gap-[0.75rem] sm:w-auto sm:flex-row"
              >
                {primaryButton && (
                  <a href={primaryButton.href} className="btn-primary min-h-[3.25rem] px-[clamp(1.5rem,3vw,2.5rem)] tracking-[0.12375rem]">
                    <span className="btn-label">{primaryButton.text}</span>
                  </a>
                )}
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary min-h-[3.25rem] bg-card px-[clamp(1.5rem,3vw,2.5rem)] tracking-[0.12375rem]">
                    <span className="btn-label">{secondaryButton.text}</span>
                  </a>
                )}
              </motion.div>
            )}
          </div>

          {/* Live Dashboard Preview Card */}
          {dashboard && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EXPO_OUT, delay: introDelay + 0.7 }}
              className="mx-auto mt-[clamp(3rem,6vw,5rem)] max-w-[48rem] overflow-hidden rounded-[var(--radius-card)] border border-white/15 bg-black/40 p-6 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="size-3 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-white/90">
                    ILLUSTRATIVE CALL FLOW — DEMO ONLY
                  </p>
                </div>
                {dashboard.metric && (
                  <div className="flex items-baseline gap-2">
                    <span className="text-[length:var(--text-body)] font-medium text-white/60">{dashboard.metric.label}:</span>
                    <span className="text-[length:var(--text-h3)] font-bold text-accent">{dashboard.metric.value}</span>
                    {dashboard.metric.change && (
                      <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[length:var(--text-label)] text-emerald-300">
                        {dashboard.metric.change}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {dashboard.events && (
                <ul className="mt-4 flex flex-col gap-3">
                  {dashboard.events.map((event, i) => (
                    <li key={i} className="flex flex-col justify-between gap-1 rounded-lg border border-white/10 bg-white/5 p-3 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[length:var(--text-label)] text-white/50">{event.time}</span>
                        <span className="text-[length:var(--text-small)] font-medium text-white/90">{event.title}</span>
                      </div>
                      {event.meta && (
                        <span className="font-mono text-[length:var(--text-label)] uppercase text-accent/90">{event.meta}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          )}
        </div>
      </TerminalNotch>
    </section>
  );
}
