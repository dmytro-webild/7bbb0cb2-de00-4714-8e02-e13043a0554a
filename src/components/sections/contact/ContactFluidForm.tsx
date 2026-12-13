import { useId, useRef } from "react";
import { CheckCircle2, AlertCircle, Send, Mail, Phone, PhoneCall, MapPin } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import { useSiteForm } from "@/components/kit/submitForm";

type ContactFluidFormProps = {
  tag?: string;
  title?: string;
  nameLabel?: string;
  emailLabel?: string;
  companyLabel?: string;
  messageLabel?: string;
  submitText?: string;
  className?: string;
};

export default function ContactFluidForm({
  tag = "REQUEST A PILOT DEMO",
  title = "Ready to test the AI Receptionist for your business?",
  nameLabel = "Full Name",
  emailLabel = "Email Address",
  companyLabel = "Business Name & City",
  messageLabel = "Tell us about your service business & call needs",
  submitText = "Request Free Demo",
  className = "",
}: ContactFluidFormProps) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => formRef.current?.reset());

  return (
    <section
      id="contact"
      aria-label="Request a Demo"
      className={`py-[var(--section-space)] ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          {tag && (
            <div className="flex items-center gap-2 mb-3">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
                {tag}
              </p>
            </div>
          )}
          <TwoToneSweepTitle
            title={title}
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium mb-4"
          />
          <p className="max-w-[36rem] text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
            Fill out the form below, call our AI demo line at (669) 279-4672, or talk to a real person at (415) 530-1293. No credit card required.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch max-w-5xl mx-auto">
          
          {/* Info Side Panel */}
          <div className="lg:col-span-5">
            <AppearOnScroll variant="fade" delay={0} className="h-full">
              <div className="kit-card bg-foreground text-background p-6 lg:p-8 flex flex-col justify-between h-full">
                <div>
                  <span className="text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-accent font-medium block mb-2">
                    Pilot Program Details
                  </span>
                  <h3 className="text-[length:var(--text-h2)] font-medium text-background mb-6">
                    Let’s build your custom call flow.
                  </h3>

                  <div className="space-y-6 text-[length:var(--text-small)] text-background/80">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-background/10 text-accent shrink-0 mt-0.5">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-medium text-background block">Talk to a Real Person</span>
                        <a href="tel:+14155301293" className="text-accent hover:underline font-mono">
                          (415) 530-1293
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-background/10 text-accent shrink-0 mt-0.5">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-medium text-background block">Call AI Demo Line</span>
                        <a href="tel:+16692794672" className="text-accent hover:underline font-mono">
                          (669) 279-4672
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-background/10 text-accent shrink-0 mt-0.5">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-medium text-background block">Email Support</span>
                        <a href="mailto:hello@tapline.services" className="text-accent hover:underline">
                          hello@tapline.services
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-background/10 text-accent shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-medium text-background block">Service Coverage</span>
                        <span>Serving businesses nationwide across the United States • Based in the Bay Area, California</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-background/15 text-[11px] text-background/60 leading-relaxed">
                  * AI receptionist capabilities are pilot-phase tools. Staff reviews all inquiry notes before taking customer action.
                </div>
              </div>
            </AppearOnScroll>
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-7">
            <AppearOnScroll variant="fade" delay={0.1} className="h-full">
              <form ref={formRef} onSubmit={form.onSubmit} className="kit-card flex h-full flex-col gap-5 p-6 lg:p-8">
                {form.honeypot}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${uid}-name`} className="text-[length:var(--text-small)] font-medium text-foreground">
                      {nameLabel} *
                    </label>
                    <input
                      id={`${uid}-name`}
                      name="name"
                      type="text"
                      required
                      disabled={form.sent}
                      placeholder="Jane Smith"
                      className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-60"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${uid}-email`} className="text-[length:var(--text-small)] font-medium text-foreground">
                      {emailLabel} *
                    </label>
                    <input
                      id={`${uid}-email`}
                      name="email"
                      type="email"
                      required
                      disabled={form.sent}
                      placeholder=""
                      className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${uid}-company`} className="text-[length:var(--text-small)] font-medium text-foreground">
                      {companyLabel}
                    </label>
                    <input
                      id={`${uid}-company`}
                      name="company"
                      type="text"
                      disabled={form.sent}
                      placeholder="Apex Plumbing"
                      className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-60"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${uid}-phone`} className="text-[length:var(--text-small)] font-medium text-foreground">
                      Phone Number
                    </label>
                    <input
                      id={`${uid}-phone`}
                      name="phone"
                      type="tel"
                      disabled={form.sent}
                      placeholder=""
                      className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor={`${uid}-message`} className="text-[length:var(--text-small)] font-medium text-foreground">
                    {messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    disabled={form.sent}
                    placeholder="Tell us about your current call volume, missed calls, or requested pricing plan..."
                    className="kit-card min-h-[7rem] w-full resize-none rounded-[var(--radius-button)] px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-60"
                  />
                </div>

                {/* Status Messages */}
                {form.sent && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[length:var(--text-small)] flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Thank you! Your demo request has been received. Our team will contact you shortly.</span>
                  </div>
                )}

                {form.failed && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-[length:var(--text-small)] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <span>Submission failed. Please try again or email hello@tapline.services directly.</span>
                    </div>
                    <a
                      href="mailto:hello@tapline.services"
                      className="text-xs font-bold underline shrink-0 hover:opacity-80"
                    >
                      Email Direct
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={form.sending || form.sent}
                  className="btn-primary h-12 w-full rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{form.sending ? "Sending Request..." : form.sent ? "Request Sent" : submitText}</span>
                </button>
              </form>
            </AppearOnScroll>
          </div>

        </div>
      </div>
    </section>
  );
}
