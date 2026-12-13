import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ShieldAlert } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Card = {
  label?: string;
  title: string;
  description: string;
  cta?: { text: string; href: string };
};

type AiReceptionistPilotProps = {
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");
const DESKTOP = "(min-width: 880px)";

export default function AiReceptionistPilot({ className }: AiReceptionistPilotProps) {
  const [active, setActive] = useState(0);
  const [desktop, setDesktop] = useState(() => typeof window !== "undefined" && window.matchMedia(DESKTOP).matches);
  const intent = useRef<number | undefined>(undefined);
  const reduce = useReducedMotion();

  const items: Card[] = [
    {
      label: "Feature 01",
      title: "Inquiry Handling",
      description: "Can be configured to answer common questions about your services, hours and location.",
      cta: { text: "Request demo", href: "#contact" },
    },
    {
      label: "Feature 02",
      title: "Lead Qualification",
      description: "Gathers initial customer details and specific service interest to help prioritize incoming inquiries.",
      cta: { text: "Learn more", href: "#process" },
    },
    {
      label: "Feature 03",
      title: "Callback & Appointment Requests",
      description: "Collects consented callback and timing requests so shop owners can respond at their convenience.",
      cta: { text: "View options", href: "#pricing" },
    },
    {
      label: "Feature 04",
      title: "Human Review First",
      description: "All requests are organized for shop staff review. No automated bookings or live payment processing.",
      cta: { text: "Contact team", href: "#contact" },
    },
  ];

  const count = items.length;
  const grow = Math.max(2.4, count * 0.65);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => {
      query.removeEventListener("change", update);
      window.clearTimeout(intent.current);
    };
  }, []);

  const hoverOpen = (index: number) => {
    window.clearTimeout(intent.current);
    intent.current = window.setTimeout(() => setActive(index), 140);
  };

  const rise = (open: boolean, step: number): CSSProperties =>
    reduce
      ? {}
      : {
          opacity: open ? 1 : 0,
          transform: open ? "translate3d(0,0,0)" : "translate3d(0,1.5rem,0)",
          transitionProperty: "opacity, transform",
          transitionDuration: open ? "900ms" : "200ms",
          transitionTimingFunction: "cubic-bezier(0.19, 1, 0.22, 1)",
          transitionDelay: open ? `${0.22 + step * 0.08}s` : "0s",
        };

  return (
    <section id="pilot" aria-label="AI Receptionist Pilot Program" className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center">
          <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">Pilot Program · Tapline Lab</p>
          <TerminalTitleSweep
            text="Testing an AI receptionist for local shops."
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[16em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em]">
            We are actively testing a lightweight AI receptionist for local businesses in Saratoga, Los Gatos, and Campbell. It assists shop owners by responding to basic inquiries, qualifying leads, and collecting consented callback requests.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a href="#contact" className="btn-primary">
              <span className="btn-label">Request a pilot demo</span>
            </a>
            <a href="mailto:hello@tapline.services" className="btn-secondary">
              <span className="btn-label">Email hello@tapline.services</span>
            </a>
          </div>
        </div>

        <ul
          onPointerLeave={() => window.clearTimeout(intent.current)}
          style={{ "--n": count, "--g": grow } as CSSProperties}
          className="@container mt-[clamp(3rem,6vw,5rem)] flex flex-col gap-[var(--gap)] lg:min-h-[clamp(28rem,36vw,34rem)] lg:flex-row lg:pt-[0.875rem]"
        >
          {items.map((card, index) => {
            const open = !desktop || index === active;
            return (
              <motion.li
                key={`${index}-${card.title}`}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: index * 0.08 }}
                onPointerEnter={desktop ? () => hoverOpen(index) : undefined}
                style={{ flexGrow: desktop ? (open ? grow : 1) : undefined }}
                className="relative min-w-0 transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] lg:basis-0"
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-[calc(100%-1px)] left-[14%] right-[14%] hidden h-[0.875rem] origin-bottom bg-deep transition-transform duration-[700ms] ease-[cubic-bezier(0.19,1,0.22,1)] [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)] lg:block",
                    open ? "scale-y-100 delay-200" : "scale-y-0",
                  )}
                />
                <div
                  className={cn(
                    "relative isolate flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-card)*0.85)] transition-colors duration-500",
                    open ? "bg-deep text-white" : "bg-card text-foreground hover:bg-card/80",
                  )}
                >
                  <div className="relative flex min-h-[18rem] grow flex-col p-[clamp(1.5rem,4vw,3rem)] lg:min-h-0 lg:w-[calc((100cqw-(var(--n)-1)*var(--gap))*var(--g)/(var(--g)+var(--n)-1))]">
                    <div style={rise(open, 0)} className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] opacity-60">
                      <p aria-hidden="true" className="inline">{pad(index + 1)}</p>
                      {card.label && <>{" "}<p className="inline">{card.label}</p></>}
                    </div>
                    <h3
                      style={rise(open, 1)}
                      className="mt-3 text-balance text-[length:var(--text-h3)] leading-[1.15] xl:text-[length:var(--text-h2)] tracking-[-0.01em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
                    >
                      {card.title}
                    </h3>
                    <p style={rise(open, 2)} className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[36rem] text-[length:var(--text-body)] leading-[1.45] opacity-80">
                      {card.description}
                    </p>
                    {card.cta && (
                      <div style={rise(open, 3)} className="mt-auto flex justify-end pt-[clamp(1.5rem,3vw,2rem)]">
                        <a href={card.cta.href} tabIndex={open ? undefined : -1} className="btn-secondary min-h-[3rem] w-full bg-secondary tracking-[0.12375rem] sm:w-auto sm:min-w-[11rem]">
                          <span className="btn-label">{card.cta.text}</span>
                        </a>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-expanded={open}
                    aria-label={card.title}
                    tabIndex={open ? -1 : undefined}
                    onClick={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    className={cn(
                      "group absolute inset-0 hidden cursor-pointer flex-col justify-between p-[clamp(1.25rem,2vw,2rem)] text-left transition-[opacity,display] transition-discrete focus-visible:outline-2 focus-visible:outline-offset-[-4px]",
                      open ? "pointer-events-none opacity-0 duration-200" : "opacity-100 delay-300 duration-500 starting:opacity-0 lg:flex",
                    )}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <p aria-hidden="true" className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-foreground/60">{pad(index + 1)}</p>
                      <div aria-hidden="true" className="relative size-[0.875rem] shrink-0 transition-transform duration-500 group-hover:rotate-90">
                        <div className="absolute left-0 top-1/2 h-px w-full bg-current" />
                        <div className="absolute left-1/2 top-0 h-full w-px bg-current" />
                      </div>
                    </div>
                    <p className="max-h-full whitespace-nowrap text-[length:clamp(1.125rem,0.85rem+0.7vw,1.625rem)] leading-none tracking-[-0.01em] [font-family:var(--font-heading)] [writing-mode:vertical-rl] rotate-180">
                      {card.title}
                    </p>
                  </button>
                </div>
              </motion.li>
            );
          })}
        </ul>

        {/* Clear Pilot Disclaimer Callout */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: 0.3 }}
          className="kit-card mt-8 flex flex-col gap-4 border border-amber-500/25 bg-amber-500/[0.04] p-6 md:p-8"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-400">
              <ShieldAlert size={20} aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-[length:var(--text-body-lg)] font-medium text-foreground">
                Pilot Testing Disclosure
              </h4>
              <p className="mt-2 text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                This is an experimental demonstration. The pilot is designed to collect consented inquiries and appointment or callback requests for human review. It does not yet automatically deliver leads, book appointments, transfer calls or process payments. Contact us to discuss a pilot.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
