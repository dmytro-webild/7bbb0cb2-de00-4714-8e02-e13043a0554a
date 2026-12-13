import { motion, useReducedMotion } from "motion/react";
import {
  Building,
  Car,
  Heart,
  Home,
  Leaf,
  Scissors,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Integration = { name: string; category?: string; icon?: string };

type IntegrationsTileGridProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  button?: { text: string; href: string };
  items?: Integration[];
  className?: string;
};

const ICONS: Record<string, LucideIcon> = {
  home: Home,
  wrench: Wrench,
  building: Building,
  car: Car,
  scissors: Scissors,
  zap: Zap,
  leaf: Leaf,
  heart: Heart,
};

const DEFAULT_ITEMS: Integration[] = [
  { name: "Home Services", category: "Handyman, Cleaning, Repair", icon: "home" },
  { name: "HVAC & Plumbing", category: "Heating, AC, Leaks", icon: "wrench" },
  { name: "Contractors", category: "Roofing, Remodeling, Painting", icon: "building" },
  { name: "Auto Repair", category: "Mechanics, Oil Change, Body", icon: "car" },
  { name: "Salons & Spas", category: "Hair Salons, Barber, Nails", icon: "scissors" },
  { name: "Electricians", category: "Electrical, Lighting, Panel", icon: "zap" },
  { name: "Landscaping", category: "Lawn Care, Tree, Patio", icon: "leaf" },
  { name: "Property Management", category: "Leasing, Maintenance, Tenant inquiries", icon: "building" },
];

const pad = (value: number) => String(value).padStart(2, "0");

export default function IntegrationsTileGrid({
  label = "Target Industries",
  title = "AI receptionist built for your industry.",
  description = "Tailored call workflows and pre-trained FAQ handling for key local service industries across Saratoga, Los Gatos, and Campbell.",
  button = { text: "Request a free demo", href: "#contact" },
  items = DEFAULT_ITEMS,
  className,
}: IntegrationsTileGridProps) {
  const reduce = useReducedMotion();

  return (
    <section id="industries" aria-label={label || title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center">
          {label && <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{label}</p>}
          <TerminalTitleSweep
            text={title}
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[16em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-muted-foreground">{description}</p>
          )}
          {button && (
            <div className="mt-6">
              <a href={button.href} className="btn-primary">
                <span className="btn-label">{button.text}</span>
              </a>
            </div>
          )}
        </div>

        <ul className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = (item.icon && ICONS[item.icon]) || Home;
            return (
              <motion.li
                key={`${item.name}-${index}`}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: index * 0.05 }}
                className="kit-card flex flex-col justify-between p-[clamp(1.25rem,2.4vw,2rem)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {pad(index + 1)}
                    </p>
                    <div className="grid size-9 place-items-center rounded-lg border border-border bg-secondary text-foreground">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-6 text-[length:var(--text-body-lg)] font-medium leading-[1.25] text-foreground">
                    {item.name}
                  </h3>
                  {item.category && (
                    <p className="mt-2 text-[length:var(--text-small)] leading-[1.45] text-muted-foreground">
                      {item.category}
                    </p>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
