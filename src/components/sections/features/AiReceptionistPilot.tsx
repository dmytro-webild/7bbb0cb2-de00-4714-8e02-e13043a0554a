import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Bot, CalendarCheck, HelpCircle, ShieldAlert, Sparkle, UserCheck } from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

type AiReceptionistPilotProps = {
  className?: string;
};

export default function AiReceptionistPilot({ className = "" }: AiReceptionistPilotProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  const features = [
    {
      icon: HelpCircle,
      title: "Inquiry Handling",
      description: "Answers customer questions regarding business hours, shop location, pricing, and services.",
    },
    {
      icon: UserCheck,
      title: "Lead Qualification",
      description: "Gathers initial customer details and specific service interest to help prioritize incoming inquiries.",
    },
    {
      icon: CalendarCheck,
      title: "Callback & Appointment Requests",
      description: "Collects consented callback and timing requests so shop owners can respond at their convenience.",
    },
    {
      icon: Bot,
      title: "Human Review First",
      description: "All requests are organized for shop staff review. No automated bookings or live payment processing.",
    },
  ];

  return (
    <section
      aria-label="AI Receptionist Pilot"
      className={`py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            <motion.div
              {...rise(0)}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-[length:var(--text-small)] text-foreground/85"
            >
              <Sparkle size={12} fill="currentColor" aria-hidden="true" />
              <p>Pilot Program · Tapline Lab</p>
            </motion.div>
            <MutedAccentTitle
              text="Testing an AI receptionist for local shops."
              muted="for local shops."
              as="h2"
              className="mt-5 max-w-[18ch] text-[length:var(--text-h1)]"
            />
          </div>
          <div className="min-w-0">
            <motion.p
              {...rise(0.12)}
              className="text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
            >
              We are actively testing a lightweight AI receptionist for local businesses in Saratoga, Los Gatos, and Campbell. It assists shop owners by responding to basic inquiries, qualifying leads, and collecting consented callback requests.
            </motion.p>
            <motion.div {...rise(0.18)} className="mt-6 flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn-primary">
                Request a pilot demo
                <ArrowRight size={14} aria-hidden="true" />
              </a>
              <a href="mailto:hello@tapline.services" className="btn-secondary">
                Email hello@tapline.services
              </a>
            </motion.div>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;
            const light = index % 2 === 0;
            return (
              <motion.div
                key={item.title}
                {...rise(0.15 + index * 0.05)}
                className="kit-card flex flex-col justify-between gap-6 p-[clamp(1.25rem,2vw,1.5rem)]"
              >
                <div>
                  <div
                    aria-hidden="true"
                    className={`grid size-10 place-items-center rounded-lg ${
                      light ? "bg-foreground text-background" : "border border-border bg-secondary text-foreground"
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-5 text-[length:var(--text-body)] font-medium leading-[1.3] text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clear Pilot Disclaimer Callout */}
        <motion.div
          {...rise(0.3)}
          className="kit-card mt-6 flex flex-col gap-4 border border-amber-500/20 bg-amber-500/[0.04] p-6 md:p-8"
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
                This AI receptionist feature is currently an experimental pilot only, not a live automated booking, payment, or scheduling service. No fixed AI pricing, guaranteed sales, or invented figures. All appointment and callback requests are collected with customer consent and passed directly to shop staff for human review and response.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
