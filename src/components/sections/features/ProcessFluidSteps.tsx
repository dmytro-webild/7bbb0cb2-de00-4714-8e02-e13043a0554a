import { PhoneForwarded, Settings2, ClipboardCheck, BellRing, ArrowRight } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

type Step = {
  number: string;
  title: string;
  description: string;
  icon: typeof PhoneForwarded;
  highlight?: string;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "Complete Client Setup Intake & Config",
    description: "Submit your business details and business-hours config. You can complete the client setup intake form anytime to specify your service operating rules.",
    icon: Settings2,
    highlight: "Initial intake & configuration",
  },
  {
    number: "02",
    title: "Configure FAQ & Call Handling Rules",
    description: "Specify your business operating hours, service areas, emergency protocols, and common customer FAQs so your AI receptionist responds accurately to caller questions.",
    icon: ClipboardCheck,
    highlight: "Tailored business FAQ rules",
  },
  {
    number: "03",
    title: "Test Call & Carrier Forwarding Setup",
    description: "Perform test call verification on your dedicated line, then activate standard carrier call forwarding (AT&T, Verizon, T-Mobile) for missed or after-hours calls.",
    icon: PhoneForwarded,
    highlight: "Standard carrier call forwarding",
  },
];

type ProcessFluidStepsProps = {
  tag?: string;
  title?: string;
  description?: string;
  className?: string;
};

export default function ProcessFluidSteps({
  tag = "ONBOARDING & PROCESS",
  title = "How TapLine AI Receptionists Work for US Businesses",
  description = "TapLine's onboarding process takes your service business from initial configuration and FAQ setup to live inbound call answering and consented lead intake.",
  className = "",
}: ProcessFluidStepsProps) {
  return (
    <section
      id="process"
      aria-label="How It Works"
      className={`py-[var(--section-space)] ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-12">
          {tag && (
            <div className="flex items-center gap-2 mb-3">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">{tag}</p>
            </div>
          )}
          <TwoToneSweepTitle
            title={title}
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium mb-4"
          />
          {description && (
            <p className="max-w-[36rem] text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* 3 Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <AppearOnScroll key={step.number} variant="fade" delay={idx * 0.08} className="h-full">
                <div className="kit-card flex h-full flex-col justify-between p-6 lg:p-8 group hover:border-foreground/20 transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xl font-medium font-mono text-accent bg-accent/10 px-3 py-1 rounded-lg">
                        {step.number}
                      </span>
                      <div className="p-2.5 rounded-xl bg-foreground/5 border border-foreground/10 text-foreground group-hover:text-accent group-hover:border-accent/30 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-[length:var(--text-h3)] font-medium text-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-6">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-foreground/10 text-[length:var(--text-small)] font-normal text-muted-foreground flex items-center justify-between">
                    <span>{step.highlight}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </AppearOnScroll>
            );
          })}
        </div>

        {/* Notification Banner */}
        <AppearOnScroll variant="fade" delay={0.3}>
          <div className="kit-card p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 text-foreground">
            <div className="p-3 rounded-xl bg-primary text-primary-foreground shrink-0">
              <BellRing className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-[length:var(--text-body)] text-foreground mb-0.5">
                Human Review & Notification Note
              </p>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                A lead summary is intended for staff review; automated alerts are pilot capabilities. Your team maintains full control over customer callbacks and appointment scheduling.
              </p>
            </div>
            <a
              href="#contact"
              className="btn-secondary h-10 px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)] whitespace-nowrap shrink-0"
            >
              Request Pilot Access &rarr;
            </a>
          </div>
        </AppearOnScroll>

      </div>
    </section>
  );
}
