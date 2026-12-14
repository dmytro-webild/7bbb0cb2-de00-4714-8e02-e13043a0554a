import { useState } from "react";
import { Check, Sparkles, ShieldCheck, Lock, ExternalLink, Info } from "lucide-react";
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
  stripeUrl: string;
};

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$199",
    period: "/month",
    description: "Inbound answering, tailored basic FAQ, consented inquiry intake, human review, forwarding setup after test.",
    features: [
      "Inbound answering",
      "Tailored basic FAQ",
      "Consented inquiry intake",
      "Human review",
      "Forwarding setup after test",
    ],
    ctaText: "Choose Starter Plan",
    ctaHref: "#contact",
    stripeUrl: "https://buy.stripe.com/8x2dR96kj1L48Gv8l63oA00",
  },
  {
    id: "growth",
    name: "Growth",
    price: "$349",
    period: "/month",
    popular: true,
    description: "Starter plus appointment-request flow, tailored intake questions, structured summaries, priority setup.",
    features: [
      "Starter plus appointment-request flow",
      "Tailored intake questions",
      "Structured summaries",
      "Priority setup",
    ],
    ctaText: "Choose Growth Plan",
    ctaHref: "#contact",
    stripeUrl: "https://buy.stripe.com/4gM3cv0ZZ0H07Cr8l63oA01",
  },
  {
    id: "pro",
    name: "Pro",
    price: "$499",
    period: "/month",
    description: "Growth plus scoped multi-location and custom CRM/calendar integration options subject to implementation, dedicated onboarding.",
    features: [
      "Growth features included",
      "Scoped multi-location options",
      "Custom CRM/calendar integration options subject to implementation",
      "Dedicated onboarding",
    ],
    ctaText: "Choose Pro Plan",
    ctaHref: "#contact",
    stripeUrl: "https://buy.stripe.com/28E00jbEDfBU7Cr0SE3oA02",
  },
];

type PricingFluidPlansProps = {
  label?: string;
  title?: string;
  description?: string;
  className?: string;
};

export default function PricingFluidPlans({
  label = "TRANSPARENT PRICING",
  title = "AI Receptionist Pricing Plans for US Businesses",
  description = "TapLine offers three monthly plans for US service businesses nationwide: Starter ($199/mo), Growth ($349/mo), and Pro ($499/mo). Individual plan scope and setup terms are verified prior to activation.",
  className = "",
}: PricingFluidPlansProps) {
  const [agreed, setAgreed] = useState(false);
  const [showWarning, setShowWarning] = useState(false);

  const handleSelectPlan = (planName: string) => {
    const el = document.getElementById("contact-message") as HTMLTextAreaElement | null;
    if (el) {
      el.value = `Selected plan: ${planName}. `;
      el.focus();
    }
  };

  const handleSubscribeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!agreed) {
      e.preventDefault();
      setShowWarning(true);
      const checkboxEl = document.getElementById("scope-confirmation-checkbox");
      if (checkboxEl) {
        checkboxEl.scrollIntoView({ behavior: "smooth", block: "center" });
        checkboxEl.focus();
      }
    } else {
      setShowWarning(false);
    }
  };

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
                    <span>Recommended</span>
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

                  <div className="flex flex-col gap-2.5">
                    {/* Primary CTA */}
                    <a
                      href={plan.ctaHref}
                      onClick={() => handleSelectPlan(plan.name)}
                      className={`inline-flex h-11 w-full items-center justify-center px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium transition-all ${
                        plan.popular ? "btn-primary" : "btn-secondary"
                      }`}
                    >
                      {plan.ctaText}
                    </a>

                    {/* Secondary Stripe Subscribe Link */}
                    <a
                      href={agreed ? plan.stripeUrl : "#pricing"}
                      target={agreed ? "_blank" : undefined}
                      rel={agreed ? "noopener noreferrer" : undefined}
                      onClick={(e) => handleSubscribeClick(e)}
                      className={`inline-flex h-10 w-full items-center justify-center gap-1.5 px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium transition-all border ${
                        agreed
                          ? "bg-accent/10 hover:bg-accent/20 text-accent border-accent/40 shadow-xs"
                          : "bg-muted/30 text-muted-foreground/70 border-border/40 hover:bg-muted/50 cursor-pointer opacity-80"
                      }`}
                      aria-disabled={!agreed}
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Subscribe ({plan.price}/mo)</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  </div>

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

        {/* Already Approved Plan Scope & Direct Stripe Checkout Section */}
        <AppearOnScroll variant="fade" delay={0.25}>
          <div className="kit-card p-6 md:p-8 max-w-3xl mx-auto border border-border/80 bg-background/60 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-4 border-b border-foreground/10">
              <div>
                <h4 className="text-[length:var(--text-h3)] font-medium text-foreground flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
                  Already approved your plan scope?
                </h4>
                <p className="text-[length:var(--text-small)] text-muted-foreground mt-1">
                  Direct Stripe subscription links for prospects who have already confirmed their plan scope.
                </p>
              </div>
            </div>

            {/* Scope Confirmation Checkbox */}
            <div className="mb-6 p-4 rounded-lg bg-muted/30 border border-border/60">
              <label
                htmlFor="scope-confirmation-checkbox"
                className="flex items-start gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  id="scope-confirmation-checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked);
                    if (e.target.checked) setShowWarning(false);
                  }}
                  className="mt-1 h-4 w-4 shrink-0 rounded border-border text-accent focus:ring-accent accent-accent cursor-pointer"
                />
                <span className="text-[length:var(--text-small)] text-foreground/90 leading-snug font-normal select-none">
                  I have received and agreed to my plan scope, call usage allowance, onboarding timeline and cancellation terms from Tapline
                </span>
              </label>

              {showWarning && !agreed && (
                <p className="mt-2 text-[length:var(--text-small)] text-amber-600 dark:text-amber-400 font-medium flex items-center gap-1.5 animate-pulse">
                  <Info className="w-4 h-4 shrink-0" />
                  Please toggle the confirmation checkbox above to activate the Stripe checkout links.
                </p>
              )}
            </div>

            {/* Compact Quick-Subscribe Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              {PLANS.map((plan) => (
                <a
                  key={`direct-${plan.id}`}
                  href={agreed ? plan.stripeUrl : "#pricing"}
                  target={agreed ? "_blank" : undefined}
                  rel={agreed ? "noopener noreferrer" : undefined}
                  onClick={(e) => handleSubscribeClick(e)}
                  className={`inline-flex h-10 items-center justify-center gap-1.5 px-3 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium transition-all border ${
                    agreed
                      ? "btn-primary shadow-xs"
                      : "bg-muted/50 text-muted-foreground border-border/60 cursor-pointer opacity-75"
                  }`}
                  aria-disabled={!agreed}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Subscribe {plan.name} ({plan.price})</span>
                </a>
              ))}
            </div>

            {/* Payment & Terms Notice */}
            <div className="text-[12px] text-muted-foreground leading-relaxed flex flex-col gap-1.5 pt-2 border-t border-foreground/5">
              <p>
                • <strong>Payment Terms:</strong> Payments are processed via secure Stripe-hosted checkout (no card details collected on site). Stripe bills monthly until canceled.
              </p>
              <p>
                • <strong>New Prospects:</strong> These checkout links do not represent a legal agreement or automatic provisioning by themselves. New prospects should select a plan above to request a written quote and confirmed scope before subscribing.
              </p>
              <p>
                • <strong>Onboarding:</strong> Onboarding and forwarding setup follow your agreed written plan scope.
              </p>
            </div>
          </div>
        </AppearOnScroll>

        {/* Footer Note */}
        <AppearOnScroll variant="fade" delay={0.35}>
          <div className="kit-card p-4 text-center text-[length:var(--text-small)] text-muted-foreground max-w-2xl mx-auto flex items-center justify-center gap-2 mt-6">
            <ShieldCheck className="w-4 h-4 text-muted-foreground shrink-0" />
            <span>
              All plans are proposed pilot tiers. Call usage allowances and any additional charges are agreed in writing before signup.
            </span>
          </div>
        </AppearOnScroll>

      </div>
    </section>
  );
}
