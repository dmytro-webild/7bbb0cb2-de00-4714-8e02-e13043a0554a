import { Phone, PhoneCall, ArrowRight, ShieldCheck, CheckCircle2, Volume2 } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

type Button = { text: string; href: string };

type HeroFluidDashboardProps = {
  tag?: string;
  title?: string;
  subheadline?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  className?: string;
};

export default function HeroFluidDashboard({
  tag = "24/7 AI RECEPTIONIST FOR US BUSINESSES",
  title = "Your next customer is calling. Make sure someone answers.",
  description = "TapLine provides 24/7 AI receptionists for US small businesses. Our AI receptionist answers inbound calls, handles routine FAQs, and captures consented caller details for team follow-up. Live 15-minute demo scheduling is available; custom client calendar integration requires individual scoping.",
  primaryButton = { text: "Call the live demo", href: "tel:+16692794672" },
  secondaryButton = { text: "See plans", href: "#pricing" },
  className = "",
}: HeroFluidDashboardProps) {
  return (
    <section
      id="hero"
      aria-label="Hero"
      className={`relative z-10 py-[var(--section-space)] overflow-hidden ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 flex flex-col items-start pt-6 lg:pt-10">
            {/* Live Pilot Chip */}
            <AppearOnScroll variant="fade" delay={0}>
              <div className="kit-chip inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] uppercase">{tag}</span>
              </div>
            </AppearOnScroll>

            {/* Headline */}
            <AppearOnScroll variant="fade" delay={0.08} className="w-full">
              <TwoToneSweepTitle
                tag="h1"
                title={title}
                className="text-[length:var(--text-display)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] text-foreground mb-4"
              />
              <h2 className="text-[length:var(--text-h3)] font-medium text-accent mb-4">
                24/7 AI Receptionist & Automated Answering for US Businesses
              </h2>
            </AppearOnScroll>

            {/* Description */}
            <AppearOnScroll variant="fade" delay={0.16}>
              <p className="text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground max-w-2xl mb-8">
                {description}
              </p>
            </AppearOnScroll>

            {/* Call to Action Buttons */}
            <AppearOnScroll variant="fade" delay={0.24} className="w-full sm:w-auto mb-8">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-3">
                <a
                  href={primaryButton.href}
                  className="btn-primary h-12 px-6 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 animate-pulse" />
                  <span>{primaryButton.text}</span>
                  <span className="bg-foreground/15 px-2 py-0.5 rounded text-[11px] font-mono tracking-wider ml-1">
                    (669) 279-4672
                  </span>
                </a>

                <a
                  href={secondaryButton.href}
                  className="btn-secondary h-12 px-6 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium inline-flex items-center justify-center gap-2"
                >
                  <span>{secondaryButton.text}</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                </a>
              </div>

              {/* Secondary Human Contact Call Link */}
              <div className="flex items-center gap-2 text-[length:var(--text-small)]">
                <span className="text-muted-foreground">Prefer a live human conversation?</span>
                <a
                  href="tel:+14155301293"
                  className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-accent underline transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-accent" />
                  <span>Talk to a real person: (415) 530-1293</span>
                </a>
              </div>
            </AppearOnScroll>

            {/* Feature Subtext */}
            <AppearOnScroll variant="fade" delay={0.32} className="mb-8">
              <div className="flex items-center gap-2 text-[length:var(--text-small)] text-muted-foreground font-normal">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>Live demo line (669) 279-4672 • Instant availability check • Nationwide US coverage</span>
              </div>
            </AppearOnScroll>

            {/* Bottom 3 Highlights */}
            <AppearOnScroll variant="fade" delay={0.4} className="w-full">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-foreground/10 w-full">
                <div className="flex items-center gap-2.5 text-[length:var(--text-small)] text-foreground">
                  <div className="p-1.5 rounded-md bg-accent/10 text-accent shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>Inbound Call Answering</span>
                </div>
                <div className="flex items-center gap-2.5 text-[length:var(--text-small)] text-foreground">
                  <div className="p-1.5 rounded-md bg-accent/10 text-accent shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span>Consented Inquiry Intake</span>
                </div>
                <div className="flex items-center gap-2.5 text-[length:var(--text-small)] text-foreground">
                  <div className="p-1.5 rounded-md bg-accent/10 text-accent shrink-0">
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <span>Business-Hours & FAQ Answers</span>
                </div>
              </div>
            </AppearOnScroll>

          </div>

          {/* Right Demo Card Visual */}
          <div className="lg:col-span-5">
            <AppearOnScroll variant="fade" delay={0.15}>
              <div className="kit-card p-6 sm:p-7 relative overflow-hidden">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-foreground/10 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[length:var(--text-label)] font-mono tracking-[var(--label-tracking)] uppercase text-muted-foreground">
                      TAPLINE DEMO AGENT — REAL 15-MIN DEMOS
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-foreground/80 bg-foreground/5 px-2.5 py-1 rounded-md border border-foreground/10">
                    (669) 279-4672
                  </span>
                </div>

                {/* CSS Audio Waveform Visualizer */}
                <div className="bg-foreground text-background rounded-xl p-3.5 mb-5 flex items-center justify-between shadow-inner">
                  <div className="flex items-center gap-2 text-xs font-medium opacity-90">
                    <Volume2 className="w-4 h-4 text-accent animate-pulse" />
                    <span>Live demo conversation</span>
                  </div>
                  <div className="flex items-center gap-1 h-5">
                    <span className="w-1 bg-accent rounded-full h-2 animate-[bounce_1s_infinite_100ms]"></span>
                    <span className="w-1 bg-accent rounded-full h-4 animate-[bounce_1s_infinite_300ms]"></span>
                    <span className="w-1 bg-accent/80 rounded-full h-3 animate-[bounce_1s_infinite_200ms]"></span>
                    <span className="w-1 bg-accent rounded-full h-5 animate-[bounce_1s_infinite_400ms]"></span>
                    <span className="w-1 bg-accent/70 rounded-full h-2.5 animate-[bounce_1s_infinite_150ms]"></span>
                    <span className="w-1 bg-accent rounded-full h-4 animate-[bounce_1s_infinite_250ms]"></span>
                    <span className="w-1 bg-accent/90 rounded-full h-3 animate-[bounce_1s_infinite_350ms]"></span>
                  </div>
                </div>

                {/* Dialogue Conversation */}
                <div className="space-y-3 mb-5 text-[length:var(--text-small)]">
                  
                  {/* Caller */}
                  <div className="flex flex-col items-start max-w-[88%]">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1 ml-1">
                      Caller (Inbound)
                    </span>
                    <div className="bg-foreground/5 text-foreground rounded-2xl rounded-tl-xs px-3.5 py-2.5 border border-foreground/10">
                      "Hi, I'd like to schedule a 15-minute live demo of TapLine for my plumbing business."
                    </div>
                  </div>

                  {/* AI Receptionist */}
                  <div className="flex flex-col items-end ml-auto max-w-[88%]">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-accent mb-1 mr-1">
                      TapLine Demo Agent
                    </span>
                    <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-xs px-3.5 py-2.5 shadow-sm">
                      "I can check availability right now and confirm a 15-minute demo slot with you."
                    </div>
                  </div>

                  {/* Caller */}
                  <div className="flex flex-col items-start max-w-[88%]">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1 ml-1">
                      Caller (Inbound)
                    </span>
                    <div className="bg-foreground/5 text-foreground rounded-2xl rounded-tl-xs px-3.5 py-2.5 border border-foreground/10">
                      "Great, tomorrow at 2 PM works for me."
                    </div>
                  </div>

                  {/* AI Receptionist */}
                  <div className="flex flex-col items-end ml-auto max-w-[88%]">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-accent mb-1 mr-1">
                      TapLine Demo Agent
                    </span>
                    <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-xs px-3.5 py-2.5 shadow-sm">
                      "Confirmed! Your 15-minute demo is scheduled. For your own business, custom calendar integrations require individual scoping before activation."
                    </div>
                  </div>

                </div>

                {/* Status Banner */}
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400 text-xs font-medium mb-3">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Real 15-min demo confirmation by TapLine demo agent</span>
                </div>

                {/* Disclaimer */}
                <p className="text-[11px] text-muted-foreground leading-relaxed text-center">
                  Call demo line (669) 279-4672 anytime. TapLine's demo agent confirms real 15-minute live demos. Customer-specific booking and calendar integrations require individual scoping, setup, and verification.
                </p>

              </div>
            </AppearOnScroll>
          </div>

        </div>
      </div>
    </section>
  );
}
