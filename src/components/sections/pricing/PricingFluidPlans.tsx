import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Plan = {
  name: string;
  price: string;
  period?: string;
  description?: string;
  note?: string;
  features?: string[];
  button?: { text: string; href: string };
  imageSrc?: string;
  imageAlt?: string;
};

type PricingFluidPlansProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  button?: { text: string; href: string };
  items?: Plan[];
  className?: string;
};

const DEFAULT_ITEMS: Plan[] = [
  {
    name: "Starter",
    price: "$199",
    period: "/month",
    description: "AI receptionist for common questions and inquiry capture.",
    features: [
      "AI receptionist for common questions",
      "Basic call flow & inquiry capture",
      "After-hours call answering",
      "Web dashboard inquiry log",
      "Human review workflow"
    ],
    button: { text: "Request a demo", href: "#contact" },
  },
  {
    name: "Growth",
    price: "$349",
    period: "/month",
    description: "Add appointment-request workflows and lead summaries.",
    features: [
      "Everything in Starter",
      "Appointment-request workflows",
      "Detailed lead qualification summaries",
      "Custom service catalog & FAQ training",
      "Priority callback request routing"
    ],
    button: { text: "Request a demo", href: "#contact" },
  },
  {
    name: "Pro",
    price: "$499",
    period: "/month",
    description: "Add consented follow-up workflows and customized integrations.",
    features: [
      "Everything in Growth",
      "Consented follow-up workflows",
      "Customized CRM & calendar integrations",
      "Multi-location call handling",
      "Dedicated pilot onboarding & support"
    ],
    button: { text: "Discuss plan", href: "#contact" },
  },
];

const pad = (value: number) => String(value).padStart(2, "0");

export default function PricingFluidPlans({
  label = "Proposed Monthly Plans",
  title = "Simple, transparent AI receptionist plans.",
  description = "Proposed monthly plans, subject to pilot scope and availability. Request a demo or discuss a plan to fit your business — no checkout required.",
  button,
  items = DEFAULT_ITEMS,
  className,
}: PricingFluidPlansProps) {
  const reduce = useReducedMotion();
  const count = items.length;
  const cols = count === 1 ? "lg:mx-auto lg:max-w-[36rem]" : count === 2 ? "lg:grid-cols-2" : count === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2 xl:grid-cols-4";

  return (
    <section id="pricing" aria-label={label || title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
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

        <ul className={cn("mt-[clamp(3rem,6vw,5rem)] grid gap-[var(--gap)]", cols)}>
          {items.map((plan, index) => (
            <motion.li
              key={`${index}-${plan.name}`}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
              className="min-w-0"
            >
              <article className="kit-card @container flex h-full flex-col p-[clamp(1.5rem,2.8vw,2.5rem)]">
                <div className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">
                  <p aria-hidden="true" className="inline">{pad(index + 1)}</p>{" "}<p className="inline">{plan.name}</p>
                </div>

                {plan.price && (
                  <div className="mt-[clamp(1.25rem,2vw,1.75rem)] flex min-w-0 flex-col gap-1">
                    <p className="text-[length:var(--text-h1)] font-medium leading-none tracking-[var(--heading-tracking)] tabular-nums [font-family:var(--font-heading)]">
                      {plan.price}
                    </p>
                    {plan.period && (
                      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        {plan.period}
                      </p>
                    )}
                  </div>
                )}

                {plan.description && (
                  <p className="mt-[clamp(1rem,1.6vw,1.5rem)] text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
                    {plan.description}
                  </p>
                )}

                {plan.features && plan.features.length > 0 && (
                  <ul className="mt-[clamp(1.5rem,2.4vw,2.25rem)] flex flex-col gap-3 border-t border-border/60 pt-5">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={`${featureIndex}-${feature}`} className="flex items-baseline gap-3">
                        <div aria-hidden="true" className="size-[0.5rem] shrink-0 translate-y-[-0.1em] rounded-full bg-accent" />
                        <p className="min-w-0 text-[length:var(--text-small)] leading-[1.45] text-foreground/90">{feature}</p>
                      </li>
                    ))}
                  </ul>
                )}

                {plan.button && (
                  <div className="mt-auto pt-[clamp(1.75rem,2.4vw,2.25rem)]">
                    <a href={plan.button.href} className="btn-primary w-full min-h-[3.25rem]">
                      <span className="btn-label">{plan.button.text}</span>
                    </a>
                  </div>
                )}

                {plan.note && (
                  <p className="mt-3 text-[length:var(--text-small)] font-medium text-amber-400 text-center">
                    {plan.note}
                  </p>
                )}
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
