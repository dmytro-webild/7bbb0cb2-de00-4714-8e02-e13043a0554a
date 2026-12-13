import { useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Avatar = { imageSrc?: string; imageAlt?: string; initials?: string };
type Calendar = { title?: string; days?: { label: string; date: string }[]; activeDay?: number; slots?: string[]; buttonText?: string; href?: string };
type Status = { online?: string; responseLabel?: string; responseValue?: string; queue?: { title: string; meta: string; done?: boolean }[] };

type ContactFluidFormProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  nameLabel?: string;
  emailLabel?: string;
  companyLabel?: string;
  messageLabel?: string;
  submitText?: string;
  variant?: "reply" | "calendar" | "status";
  avatars?: Avatar[];
  note?: string;
  calendar?: Calendar;
  status?: Status;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

export default function ContactFluidForm({
  tag = "Request a Demo",
  title = "Request a free pilot demo.",
  nameLabel = "Your name",
  emailLabel = "Email address",
  companyLabel = "Business name & city",
  messageLabel = "Tell us about your business & requested plan",
  submitText = "Request a Demo",
  note = "Pilot demonstration only · hello@tapline.services",
  ariaLabel,
  className,
}: ContactFluidFormProps) {
  const uid = useId();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const form = useSiteForm();

  const items = [
    "Pilot testing for Saratoga, Los Gatos, & Campbell local businesses",
    "Gathers consented caller inquiries and callback requests for review",
    "Zero automated bookings, transfers, or live payment processing",
  ];

  return (
    <section id="contact" ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {tag && <p className="text-center text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{tag}</p>}
        <TerminalTitleSweep
          text={title}
          className={cn("max-w-[16em] text-balance text-center text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [overflow-wrap:anywhere]", tag && "mt-[clamp(0.75rem,1.4vw,1.25rem)]")}
        />

        <div className="mt-[clamp(2.5rem,6vw,5rem)] grid w-full grid-cols-1 gap-x-[clamp(2rem,6vw,7rem)] gap-y-[clamp(2rem,6vw,4rem)] lg:grid-cols-2">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 flex-col gap-[clamp(1.75rem,4vw,3rem)] lg:pt-[1.75rem]"
          >
            <div className="flex flex-col gap-[1rem]">
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">
                Pilot Details
              </p>
              <ol className="border-b border-border">
                {items.map((item, index) => (
                  <li key={index} className="flex items-baseline gap-[clamp(1rem,2.4vw,2rem)] border-t border-border py-[clamp(0.75rem,1.8vw,1.375rem)]">
                    <p aria-hidden="true" className="w-[2.5ch] shrink-0 font-mono text-[length:var(--text-label)] font-semibold leading-none tracking-[var(--label-tracking)] text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="min-w-0 text-[length:var(--text-body-lg)] leading-[1.3]">{item}</p>
                  </li>
                ))}
              </ol>
            </div>

            {note && (
              <div className="flex items-center gap-[0.75rem]">
                <div aria-hidden="true" className="size-[0.5rem] shrink-0 animate-pulse rounded-full bg-accent shadow-[0_0_0_0.25rem_color-mix(in_srgb,var(--accent)_25%,transparent)]" />
                <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">{note}</p>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className="relative mt-[0.875rem] min-w-0 rounded-[calc(var(--radius-card)*0.7)] bg-deep px-[clamp(1.25rem,3.4vw,3rem)] py-[clamp(1.75rem,3.4vw,3rem)] text-deep-foreground shadow-2xl"
          >
            <div aria-hidden="true" className="absolute bottom-[calc(100%-1px)] left-[16%] right-[16%] h-[0.875rem] bg-deep [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)]" />
            
            <form onSubmit={form.onSubmit} className="flex flex-col gap-[clamp(1.25rem,2.6vw,2.25rem)]">
              {form.honeypot}

              <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.6vw,2.25rem)] sm:grid-cols-2 sm:gap-x-[clamp(1.5rem,2.8vw,2.5rem)]">
                <div className="flex min-w-0 flex-col gap-2">
                  <label htmlFor={`${uid}-name`} className="text-[length:var(--text-body)] leading-[1.4]">
                    {nameLabel} *
                  </label>
                  <input
                    id={`${uid}-name`}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    disabled={form.sent}
                    className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                  />
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                  <label htmlFor={`${uid}-email`} className="text-[length:var(--text-body)] leading-[1.4]">
                    {emailLabel} *
                  </label>
                  <input
                    id={`${uid}-email`}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@email.com"
                    disabled={form.sent}
                    className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-company`} className="text-[length:var(--text-body)] leading-[1.4]">
                  {companyLabel}
                </label>
                <input
                  id={`${uid}-company`}
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="e.g. Saratoga Plumbing, Campbell"
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                />
              </div>

              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-message`} className="text-[length:var(--text-body)] leading-[1.4]">
                  {messageLabel}
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  rows={3}
                  placeholder="Tell us about your business & requested plan..."
                  disabled={form.sent}
                  className="w-full min-w-0 resize-none border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.4] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                />
              </div>

              <div className="mt-[clamp(0.25rem,1vw,0.75rem)] flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  aria-live="polite"
                  className="btn-primary min-h-[3.5rem] w-full tracking-[0.12375rem] disabled:cursor-default disabled:opacity-60"
                >
                  <span className="btn-label">
                    {form.sending ? "Sending..." : form.failed ? "Error - Retry" : form.sent ? "Demo Requested!" : submitText}
                  </span>
                </button>

                <AnimatePresence>
                  {form.sent && (
                    <motion.p
                      role="status"
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
                      className="text-center text-[length:var(--text-body)] leading-[1.4] text-emerald-400 font-medium"
                    >
                      Thank you! Your demo request was sent successfully. We will be in touch soon.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
