import { Globe, ArrowRight, Nfc } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

type CustomWebsitesProps = {
  className?: string;
};

export default function CustomWebsites({ className = "" }: CustomWebsitesProps) {
  return (
    <section
      id="custom-websites"
      aria-label="Custom Websites"
      className={`scroll-mt-20 md:scroll-mt-28 py-10 sm:py-14 ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <AppearOnScroll variant="fade" delay={0.05}>
          <div className="kit-card p-6 sm:p-8 lg:p-10 border border-accent/20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Left Copy & Actions */}
              <div className="lg:col-span-7 flex flex-col items-start min-w-0">
                <div className="kit-chip inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4">
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] uppercase">
                    Custom Websites
                  </span>
                </div>

                <TwoToneSweepTitle
                  tag="h2"
                  title="A new website for your business"
                  className="text-[clamp(2rem,5.5vw,3.25rem)] sm:text-[length:var(--text-h1)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] text-foreground mb-4"
                />

                <p className="text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground max-w-xl mb-6">
                  Let customers explore your services, place orders and request appointments. Manage customer details and requests in one place.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full sm:w-auto">
                  <a
                    href="#contact"
                    className="btn-primary h-12 px-6 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium inline-flex items-center justify-center gap-2 w-full sm:w-auto shadow-sm"
                  >
                    <span>Request a website</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href="#nfc-cards"
                    className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-[length:var(--text-small)] font-medium text-muted-foreground hover:text-accent underline underline-offset-4 transition-colors"
                  >
                    <Nfc className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>Google Review Cards from $20 each</span>
                  </a>
                </div>
              </div>

              {/* Right Pricing Summary */}
              <div className="lg:col-span-5 min-w-0">
                <div className="rounded-xl border border-foreground/12 bg-background/85 p-5 sm:p-6 shadow-xs">
                  <div className="flex flex-col gap-3 pb-4 border-b border-foreground/10">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-[clamp(1.75rem,4.5vw,2.25rem)] font-semibold leading-none tracking-tight text-foreground">
                        $999
                      </span>
                      <span className="text-[length:var(--text-body)] font-medium text-foreground">
                        one-time build
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-[length:var(--text-h3)] font-semibold leading-tight text-accent">
                        $49/month
                      </span>
                      <span className="text-[length:var(--text-small)] font-medium text-muted-foreground">
                        for hosting and maintenance
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-[length:var(--text-small)] font-medium text-foreground leading-relaxed">
                    Pay a $500 deposit to start and the remaining $499 when your site is complete.
                  </p>

                  <p className="mt-3 pt-3 border-t border-foreground/10 text-[12px] text-muted-foreground leading-relaxed">
                    New websites only. Advanced email automation is quoted separately.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AppearOnScroll>
      </div>
    </section>
  );
}
