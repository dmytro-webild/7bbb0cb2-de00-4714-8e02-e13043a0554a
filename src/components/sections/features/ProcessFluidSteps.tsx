import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import TerminalReveal from "@/components/kit/TerminalReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const FROM = "color-mix(in srgb, var(--foreground) 34%, var(--background))";

type Step = {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
};

type ProcessFluidStepsProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  primaryButton?: { text: string; href: string };
  items?: Step[];
  className?: string;
};

const DEFAULT_ITEMS: Step[] = [
  {
    title: "1. Missed call answering",
    description: "In the proposed setup, the receptionist would greet callers when your staff is unavailable.",
    imageSrc: "https://img.b2bpic.net/free-photo/people-working-call-center_23-2149288223.jpg",
  },
  {
    title: "2. Instant FAQ responses",
    description: "Answers common caller questions about hours, services, location, and general pricing without staff intervention.",
    imageSrc: "https://img.b2bpic.net/free-photo/man-with-headphones-working-call-center-office_23-2149256157.jpg",
  },
  {
    title: "3. Lead qualification",
    description: "Collects caller contact info, specific service needs, and preferred callback timing.",
    imageSrc: "https://img.b2bpic.net/free-photo/african-man-black-suit_1157-45573.jpg",
  },
  {
    title: "4. Request for human review",
    description: "Summarizes the inquiry and alerts your staff so a team member can review all context before calling back.",
    imageSrc: "https://img.b2bpic.net/free-photo/sales-assistant-planning-business-charts-digital-laptop-working-with-e-commerce-e-shopping-management-company-office-manager-using-statistics-develop-creative-project_482257-39076.jpg",
  },
  {
    title: "5. Consented callback follow-up",
    description: "Your staff reviews the structured lead data and calls back with full context to confirm appointments.",
    imageSrc: "https://img.b2bpic.net/free-photo/happy-business-people-shaking-hands-business-success_1150-2504.jpg",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

const NotchPanel = ({ progress, children }: { progress: MotionValue<number>; children: ReactNode }) => {
  const [position, setPosition] = useState(0.3);
  useMotionValueEvent(progress, "change", (v) => setPosition(Math.round((0.3 + 0.4 * Math.min(1, Math.max(0, v))) * 200) / 200));
  return (
    <TerminalNotch left={{ from: -1, to: -1, size: 0.4, position }} depth={30} cornerRadius={10} className="h-full overflow-hidden bg-card">
      {children}
    </TerminalNotch>
  );
};

const StepBar = ({ progress, index, total, on }: { progress: MotionValue<number>; index: number; total: number; on: boolean }) => {
  const scaleX = useTransform(progress, (v) => Math.min(1, Math.max(0, v * total - index)));
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={cn("absolute inset-x-0 -bottom-px z-[1] h-px origin-left bg-foreground transition-opacity duration-500", on ? "opacity-100" : "opacity-0")}
    />
  );
};

export default function ProcessFluidSteps({
  tag = "How It Works",
  title = "From missed call to qualified customer lead.",
  description = "The proposed AI receptionist pilot is designed to answer common customer questions and collect consented inquiry and callback details for human review. Live call routing and automated alerts are not yet enabled.",
  primaryButton = { text: "Request a free demo", href: "#contact" },
  items = DEFAULT_ITEMS,
  className,
}: ProcessFluidStepsProps) {
  const stepsRef = useRef<HTMLDivElement>(null);
  const chars = useRef<(HTMLDivElement | null)[][]>([]);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const total = items.length;
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(total - 1, Math.max(0, Math.floor(v * total)))));

  useEffect(() => {
    const list = (chars.current[active] ?? []).filter((el): el is HTMLDivElement => !!el);
    if (!list.length || reduce) return;
    const probe = list[0];
    const frames = [FROM, "var(--accent)", "var(--foreground)"].map((value) => {
      probe.style.color = value;
      return getComputedStyle(probe).color;
    });
    const animations = list.map((el, i) => {
      el.style.transition = "none";
      el.style.color = "var(--foreground)";
      return el.animate([{ color: frames[0] }, { color: frames[1], offset: 0.3 }, { color: frames[2] }], { duration: 500, delay: i * 18, fill: "backwards" });
    });
    return () => {
      animations.forEach((animation) => animation.cancel());
      list.forEach((el) => {
        el.style.transition = "color 0.4s";
        el.style.color = FROM;
      });
    };
  }, [active, reduce, items]);

  useEffect(() => {
    const video = videos.current[active];
    if (!video || reduce) return;
    video.currentTime = 0;
    video.play().catch(() => {});
    return () => video.pause();
  }, [active, reduce]);

  const renderChars = (text: string, step: number) => {
    let offset = 0;
    return text
      .split(/\s+/)
      .filter(Boolean)
      .map((word, w, all) => {
        const start = offset;
        offset += word.length;
        return (
          <div key={w} className="inline">
            <div className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, c) => (
                <div
                  key={c}
                  ref={(el) => {
                    (chars.current[step] ??= [])[start + c] = el;
                  }}
                  className="inline"
                  style={{ color: reduce ? undefined : FROM }}
                >
                  {char}
                </div>
              ))}
            </div>
            {w < all.length - 1 ? " " : null}
          </div>
        );
      });
  };

  return (
    <section id="process" data-scene aria-label={title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto mb-[clamp(3rem,7vw,6rem)] flex max-w-[56rem] flex-col items-center text-center">
          {tag && <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{tag}</p>}
          <TerminalTitleSweep
            text={title}
            className={cn("max-w-[18em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]", tag && "mt-[clamp(0.75rem,1.4vw,1.25rem)]")}
          />
          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground">{description}</p>
          )}
          {primaryButton && (
            <div className="mt-6">
              <a href={primaryButton.href} className="btn-primary">
                <span className="btn-label">{primaryButton.text}</span>
              </a>
            </div>
          )}
        </div>

        <ol className="flex flex-col gap-[clamp(3rem,10vw,4rem)] lg:hidden">
          {items.map((step, index) => (
            <li key={`${index}-${step.title}`} className="flex flex-col">
              <TerminalReveal className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)]">
                <Media src={step.imageSrc || "https://img.b2bpic.net/free-photo/voice-call-communication-connect-concept_53876-122688.jpg"} alt={step.imageAlt ?? ""} loading="lazy" decoding="async" className="size-full object-cover" />
              </TerminalReveal>
              <div className="mt-[1.25rem] flex items-center gap-[0.75rem] border-t border-border pt-[1.25rem]">
                <p aria-hidden="true" className="rounded-[0.25rem] bg-accent px-[0.4375rem] py-[0.3125rem] font-mono text-[length:var(--text-label)] font-semibold leading-none tracking-[0.08em] text-accent-foreground">{pad(index + 1)}</p>
                <p aria-hidden="true" className="font-mono text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">/ {pad(total)}</p>
              </div>
              <h3 className="mt-[1rem] text-balance text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.02em] [font-family:var(--font-heading)] [overflow-wrap:anywhere]">{step.title}</h3>
              {step.description && <p className="mt-[0.75rem] text-pretty text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{step.description}</p>}
            </li>
          ))}
        </ol>

        <div ref={stepsRef} className="relative hidden lg:block" style={{ height: `${total * 80 + 20}svh` }}>
          <div className="sticky top-[4rem] grid h-[calc(100svh-6rem)] grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-[clamp(2.5rem,5vw,5rem)]">
            <div className="flex flex-col justify-center">
              <div aria-hidden="true" className="flex items-center gap-[0.625rem] font-mono text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">
                <div className="size-[0.5rem] bg-accent" />
                <p>Process Step</p>
                <div className="flex text-foreground">
                  <p>0</p>
                  <div className="h-[1em] overflow-hidden">
                    <motion.div animate={{ y: `${-(active + 1)}em` }} transition={{ duration: reduce ? 0 : 1, ease: [0.16, 1, 0.3, 1] }}>
                      {Array.from({ length: 10 }, (_, digit) => (
                        <p key={digit} className="h-[1em] leading-none">
                          {digit}
                        </p>
                      ))}
                    </motion.div>
                  </div>
                </div>
                <p aria-hidden="true">/ {pad(total)}</p>
              </div>
              <ol className="mt-[clamp(1.5rem,3vh,2.5rem)] border-b border-border">
                {items.map((step, index) => {
                  const on = index === active;
                  return (
                    <li key={`${index}-${step.title}`} aria-current={on ? "step" : undefined} className="relative grid grid-cols-[3.5rem_minmax(0,1fr)] border-t border-border py-[clamp(1.25rem,2.6vh,1.75rem)]">
                      <p
                        aria-hidden="true"
                        className={cn(
                          "self-start justify-self-start rounded-[0.25rem] px-[0.4375rem] py-[0.3125rem] font-mono text-[length:var(--text-label)] font-semibold leading-none tracking-[0.08em] transition-colors duration-500",
                          on ? "bg-accent text-accent-foreground" : "bg-transparent text-muted-foreground",
                        )}
                      >
                        {pad(index + 1)}
                      </p>
                      <div>
                        <h3 aria-label={step.title} className="text-balance text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.02em] [font-family:var(--font-heading)] [overflow-wrap:anywhere]">
                          <div aria-hidden="true">{renderChars(step.title, index)}</div>
                        </h3>
                        <div className={cn("grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                          <div className="overflow-hidden">
                            {step.description && <p className="max-w-[30rem] pt-[0.875rem] text-pretty text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{step.description}</p>}
                          </div>
                        </div>
                      </div>
                      <StepBar progress={scrollYProgress} index={index} total={total} on={on} />
                    </li>
                  );
                })}
              </ol>
            </div>
            <NotchPanel progress={scrollYProgress}>
              {items.map((step, index) =>
                step.videoSrc ? (
                  <video
                    key={`${index}-${step.videoSrc}`}
                    ref={(el) => {
                      videos.current[index] = el;
                    }}
                    src={step.videoSrc}
                    poster={step.imageSrc || "https://img.b2bpic.net/free-photo/close-up-person-working-call-center_23-2149288229.jpg"}
                    aria-label={step.imageAlt || step.title}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className={cn("absolute inset-0 size-full object-cover transition-opacity duration-500", index === active ? "opacity-100" : "opacity-0")}
                  />
                ) : (
                  <Media
                    key={`${index}-${step.imageSrc || index}`}
                    src={step.imageSrc || "https://img.b2bpic.net/free-photo/technology-hologram-illustrated_23-2151877744.jpg"}
                    alt={index === active ? step.imageAlt ?? "" : ""}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[500ms,1200ms] ease-[ease,cubic-bezier(0.19,1,0.22,1)]",
                      index === active ? "scale-100 opacity-100" : "scale-[1.08] opacity-0",
                    )}
                  />
                ),
              )}
            </NotchPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
