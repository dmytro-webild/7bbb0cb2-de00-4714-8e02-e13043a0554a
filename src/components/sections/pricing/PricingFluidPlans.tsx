import { Check, Sparkles, ShieldCheck } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

type Plan = {
  id: string;
  name: string;
  price: string;
  period: string;
  popular?: boolean;
  description: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
};

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$199",
    period: "/month",
    description: "Essential 24/7 inbound AI receptionist coverage for single-location local businesses.",
    features: [
      "Up to 300 call minutes / month",
      "24/7 Inbound AI Call Answering",
      "Business FAQ, Hours & Location info",
      "Consented caller inquiry capture",
      "Structured email lead summaries",
      "Standard carrier phone line forwarding",
    ],
    ctaText: "Choose Starter Plan",
    ctaHref: "#contact",
  },
  {
    id: "growth",
    name: "Growth",
    price: "$349",
    period: "/month",
    popular: true,
    description: "Advanced call handling and appointment-request workflows for growing service providers.",
    features: [
      "Up to 800 call minutes / month",
      "Everything in Starter plan",
      "Appointment & callback timing capture",
      "Service area & pricing guidance rules",
      "Priority staff email lead alerts",
      "Custom knowledge base training",
      "Monthly call flow optimizations",
    ],
    ctaText: "Choose Growth Plan",
    ctaHref: "#contact",
  },
  {
    id: "pro",
    name: "Pro",
    price: "$499",
    period: "/month",
    description: "Full-service AI receptionist capacity for high-volume or multi-location teams.",
    features: [
      "Up to 1,500 call minutes / month",
      "Everything in Growth plan",
      "Multi-location call handling",
      "Custom CRM & calendar export formats",
      "Dedicated account manager",
      "Priority onboarding & setup",
      "24/7 urgent call routing logic",
    ],
    ctaText: "Choose Pro Plan",
    ctaHref: "#contact",
  },
];

type PricingFluidPlansProps = {
  label?: string;
  title?: string;
  description?: string;
  className?: string;
};

export default function PricingFluidPlans({
  label = "PROPOSED PILOT PRICING",
  title = "Simple, Transparent AI Receptionist Plans",
  description = "Proposed monthly plans for local service businesses. Request a pilot demo to tailor a plan to your business—no upfront payment or credit card required.",
  className = "",
}: PricingFluidPlansProps) {
  return (
    <section
      id="pricing"
      aria-label="Pricing Plans"
      className={`py-[var(--section-space)] ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          {label && (
            <div className="flex items-center gap-2 mb-3">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">{label}</p>
            </div>
          )}
          <TwoToneSweepTitle
            title={title}
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium mb-4"
          />
          {description && (
            <p className="max-w-[34rem] text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch mb-8">
          {PLANS.map((plan, i) => (
            <AppearOnScroll key={plan.id} variant="fade" delay={i * 0.08} className="h-full">
              <div
                className={`kit-card relative flex h-full flex-col justify-between p-6 lg:p-8 ${
                  plan.popular ? "border-2 border-accent/60 shadow-lg" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-accent-foreground text-[10px] font-mono font-medium tracking-wider uppercase">
                    <Sparkles className="w-3 h-3" />
                    <span>MOST POPULAR PILOT PLAN</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4 pt-1">
                    <h3 className="text-[length:var(--text-h3)] font-medium text-foreground">{plan.name}</h3>
                    <span className="text-[11px] font-mono text-muted-foreground uppercase">
                      Pilot Tier
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-[length:var(--text-h1)] font-medium leading-none text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-[length:var(--text-small)] text-muted-foreground font-normal">
                      {plan.period}
                    </span>
                  </div>

                  <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  <a
                    href={plan.ctaHref}
                    className={`inline-flex h-11 w-full items-center justify-center px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium transition-all ${
                      plan.popular ? "btn-primary" : "btn-secondary"
                    }`}
                  >
                    {plan.ctaText}
                  </a>

                  <div aria-hidden="true" className="my-6 h-px w-full bg-foreground/10" />

                  <ul className="flex flex-col gap-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={1.5} />
                        <p className="text-[length:var(--text-body)] text-muted-foreground">{feature}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AppearOnScroll>
          ))}
        </div>

        {/* Footer Note */}
        <AppearOnScroll variant="fade" delay={0.3}>
          <div className="kit-card p-4 text-center text-[length:var(--text-small)] text-muted-foreground max-w-2xl mx-auto flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-muted-foreground shrink-0" />
            <span>
              All plans are proposed pilot tiers. No payment is collected online; custom pricing and call volumes can be tailored during your demo call.
            </span>
          </div>
        </AppearOnScroll>

      </div>
    </section>
  );
}
