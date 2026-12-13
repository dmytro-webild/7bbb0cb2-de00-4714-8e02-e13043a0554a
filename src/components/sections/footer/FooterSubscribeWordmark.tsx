import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { text: string; href: string };
type Column = { title: string; links: Link[] };

type FooterSubscribeWordmarkProps = {
  brand?: string;
  description?: string;
  subscribe?: { placeholder?: string; button?: string };
  columns?: Column[];
  socials?: Link[];
  copyright?: string;
  className?: string;
};

const DEFAULT_COLUMNS: Column[] = [
  { title: "Navigation", links: [{ text: "Process", href: "#process" }, { text: "Pilot Lab", href: "#pilot" }, { text: "Industries", href: "#industries" }, { text: "Pricing Plans", href: "#pricing" }] },
  { title: "Services", links: [{ text: "AI Receptionist", href: "#pilot" }, { text: "Google NFC Cards", href: "#offers" }, { text: "Tapline Pro Dashboard", href: "https://tapline-pro.vercel.app" }, { text: "Website Hosting", href: "#offers" }] },
  { title: "Support", links: [{ text: "FAQ", href: "#faq" }, { text: "Request Demo", href: "#contact" }, { text: "Email Support", href: "mailto:hello@tapline.services" }] },
];

export default function FooterSubscribeWordmark({
  brand = "Tapline",
  description = "AI Receptionist pilot & local business tools for Saratoga, Los Gatos, and Campbell.",
  columns = DEFAULT_COLUMNS,
  socials = [
    { text: "Pro Dashboard", href: "https://tapline-pro.vercel.app" },
    { text: "Email Support", href: "mailto:hello@tapline.services" },
  ],
  copyright = "© 2026 Tapline Services. All rights reserved.",
  className,
}: FooterSubscribeWordmarkProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);

  return (
    <footer ref={ref} aria-label={`${brand} footer`} className={cn("relative z-[2] -mt-[1.25rem] text-deep-foreground lg:-mt-[2.5rem]", className)}>
      <TerminalNotch top={{ from: 1, to: -1 }} className="overflow-hidden bg-deep">
        <motion.div style={reduce ? undefined : ({ y } as MotionStyle)} className="mx-auto w-[var(--container)] pb-[clamp(1.5rem,3vw,2.5rem)] pt-[calc(var(--section-space)+2.5rem)]">
          <div className="grid gap-[clamp(3rem,6vw,4rem)] lg:grid-cols-12 lg:gap-x-[var(--gap)]">
            <div className="flex min-w-0 flex-col items-start gap-[clamp(1.5rem,3vw,2.5rem)] lg:col-span-4">
              <a href="#" className="block max-w-full">
                <span className="text-[length:var(--text-h3)] font-bold tracking-[-0.03em] text-white">
                  {brand}
                </span>
              </a>
              {description && <p className="max-w-[18rem] text-pretty text-[length:var(--text-small)] leading-[1.45] text-deep-foreground/70">{description}</p>}
            </div>

            {(columns.length > 0 || socials.length > 0) && (
              <div className="grid min-w-0 grid-cols-2 gap-x-[var(--gap)] gap-y-[clamp(2.5rem,5vw,3rem)] sm:grid-cols-3 lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-6">
                {columns.map((column, i) => (
                  <nav key={`${i}-${column.title}`} aria-label={column.title} className="min-w-0">
                    <p className="font-mono text-[0.6875rem] font-semibold uppercase leading-none tracking-[var(--label-tracking)] text-white/50">{column.title}</p>
                    <ul className="mt-[clamp(1.25rem,2.5vw,2rem)] flex flex-col gap-[0.6rem]">
                      {column.links.map((link, j) => (
                        <li key={`${j}-${link.text}`}>
                          <a href={link.href} className="text-[length:var(--text-body)] leading-[1.3] text-deep-foreground/80 transition-colors duration-300 hover:text-accent">
                            {link.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ))}
                {socials.length > 0 && (
                  <nav aria-label="Links" className="col-span-2 min-w-0 sm:col-span-1">
                    <p className="font-mono text-[0.6875rem] font-semibold uppercase leading-none tracking-[var(--label-tracking)] text-white/50 mb-[clamp(1.25rem,2.5vw,2rem)]">Direct Links</p>
                    <ul className="flex flex-wrap gap-x-[1.25rem] gap-y-[0.75rem] sm:flex-col">
                      {socials.map((social, i) => (
                        <li key={`${i}-${social.text}`}>
                          <a href={social.href} className="btn-link text-deep-foreground hover:text-accent">
                            {social.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </div>
            )}
          </div>

          <div className="mt-[clamp(3.5rem,8vw,6rem)] flex flex-col gap-[0.5rem] sm:flex-row sm:items-end sm:justify-between sm:gap-[var(--gap)] border-t border-white/10 pt-6">
            <p className="text-[length:var(--text-small)] leading-[1.6] text-deep-foreground/60">{copyright}</p>
            <p className="text-[length:var(--text-small)] leading-[1.6] text-deep-foreground/60 sm:text-right">
              Demonstration Pilot · Saratoga, Los Gatos, Campbell
            </p>
          </div>
        </motion.div>
      </TerminalNotch>
    </footer>
  );
}
