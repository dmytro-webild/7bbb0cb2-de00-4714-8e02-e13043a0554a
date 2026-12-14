import { Shield, PhoneCall, HelpCircle, UserCheck, Calendar } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

type Capability = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof PhoneCall;
  tags: string[];
};

const CAPABILITIES: Capability[] = [
  {
    id: "inbound",
    number: "01",
    title: "Inbound Call Answering",
    subtitle: "24/7 natural voice response",
    description: "Answers incoming business phone calls with natural voice interaction 24/7. Greets callers professionally, identifies customer needs, and operates after hours or during peak call volumes.",
    icon: PhoneCall,
    tags: ["24/7 Inbound Answering", "Natural Voice Response", "After-Hours Answering"],
  },
  {
    id: "faq",
    number: "02",
    title: "Business-Hours & FAQ Guidance",
    subtitle: "Automated business rules",
    description: "Configured with your custom business rules to answer common questions regarding operating hours, service areas, general pricing structure, and location directions without staff interruption.",
    icon: HelpCircle,
    tags: ["Business-Hours Config", "Service Area FAQ", "Pricing Guidance"],
  },
  {
    id: "capture",
    number: "03",
    title: "Consented Lead Intake",
    subtitle: "Structured caller details",
    description: "Captures essential caller details—including customer name, phone number, service request, and job address—with explicit caller consent for accurate staff recordkeeping.",
    icon: UserCheck,
    tags: ["Consented Intake", "Caller Contact Info", "Structured Lead Notes"],
  },
  {
    id: "appointments",
    number: "04",
    title: "Demo & Calendar Scheduling",
    subtitle: "15-minute demos & scoped setup",
    description: "TapLine's own demo agent can check availability and confirm real 15-minute live demos when callers agree. Customer-specific booking and calendar integrations require individual scoping, setup, and verification before activation.",
    icon: Calendar,
    tags: ["Real 15-Min Demos", "Calendar Integration Scoping", "Staff Verification"],
  },
];

type AiReceptionistPilotProps = {
  className?: string;
};

export default function AiReceptionistPilot({ className = "" }: AiReceptionistPilotProps) {
  return (
    <section
      id="ai-receptionist"
      aria-label="AI Receptionist Capabilities"
      className={`py-[var(--section-space)] ${className}`}
    >
      <div id="pilot" aria-hidden="true" className="sr-only" />

      <div className="mx-auto w-[var(--container)]">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 mb-3">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
              FEATURED CAPABILITIES
            </p>
          </div>
          <TwoToneSweepTitle
            title="AI Receptionist for US Businesses"
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium mb-4"
          />
          <p className="max-w-[36rem] text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
            TapLine provides 24/7 AI receptionists for service businesses across the United States to handle inbound calls, answer business FAQs, capture customer intake, and schedule live demos.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <AppearOnScroll key={item.id} variant="fade" delay={idx * 0.08} className="h-full">
                <div className="kit-card flex h-full flex-col justify-between p-6 lg:p-8 group hover:border-foreground/20 transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-2.5 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[length:var(--text-small)] font-mono font-medium text-muted-foreground">
                        FEATURE {item.number}
                      </span>
                    </div>

                    <h3 className="text-[length:var(--text-h3)] font-medium text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-accent mb-4">
                      {item.subtitle}
                    </p>

                    <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-foreground/10">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] bg-foreground/5 text-foreground/80 font-normal px-2.5 py-1 rounded-md border border-foreground/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </AppearOnScroll>
            );
          })}
        </div>

        {/* Human-in-the-Loop Card */}
        <AppearOnScroll variant="fade" delay={0.3}>
          <div className="kit-card p-6 lg:p-8 bg-foreground text-background flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="p-3 rounded-xl bg-accent text-accent-foreground shrink-0 mt-0.5">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-[length:var(--text-h3)] font-medium text-background mb-1 flex items-center gap-2">
                  <span>Human-in-the-Loop Architecture</span>
                  <span className="text-[10px] font-mono uppercase bg-background/20 text-background px-2 py-0.5 rounded">
                    Pilot Phase
                  </span>
                </h4>
                <p className="text-[length:var(--text-small)] text-background/80 leading-relaxed">
                  All lead data and appointment requests captured during the pilot are structured for staff verification before action. No automated charge processing or unverified commitments.
                </p>
              </div>
            </div>

            <a
              href="#contact"
              className="btn-primary h-11 px-5 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium shrink-0 w-full md:w-auto text-center"
            >
              Request Pilot Demo
            </a>
          </div>
        </AppearOnScroll>

      </div>
    </section>
  );
}
