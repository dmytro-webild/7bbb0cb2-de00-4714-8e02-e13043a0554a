import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus, PhoneCall } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does the Tapline AI Receptionist do?",
    answer: "Tapline provides an automated AI phone receptionist that answers inbound calls, responds to common business FAQs (hours, service areas, pricing structure), and records consented caller inquiry details for staff review.",
  },
  {
    question: "What geographic areas does Tapline serve?",
    answer: "Tapline serves local service businesses nationwide across the United States. Based in the Bay Area, California, our AI receptionist solutions and Google NFC review cards are available to merchants anywhere in the U.S.",
  },
  {
    question: "Is the AI Receptionist fully automated for live customer dispatch?",
    answer: "No. The AI receptionist is currently in pilot testing. It logs consented callback and appointment requests for human staff review. It does not automatically dispatch crews, book unverified calendars, or process live payment cards.",
  },
  {
    question: "How does caller forwarding work with my existing phone number?",
    answer: "You simply configure standard conditional call forwarding with your existing phone carrier (AT&T, Verizon, T-Mobile, etc.) to forward unanswered or after-hours calls to your assigned Tapline demo line (669-279-4672 or your dedicated pilot line). For onboarding assistance, talk to a real person at (415) 530-1293.",
  },
  {
    question: "Which local service industries are supported?",
    answer: "We specialize in local service businesses nationwide including Property Management (leasing & maintenance), HVAC & Plumbing, Auto Repair & Towing, Electricians, Cleaning, Salons & Spas, and Landscaping.",
  },
  {
    question: "How do the proposed monthly pricing plans work?",
    answer: "We offer three proposed pilot plans: Starter ($199/mo), Growth ($349/mo), and Pro ($499/mo). All plans allow you to test custom call flows with zero upfront credit card requirement. Pricing is finalized upon pilot setup.",
  },
  {
    question: "Are Google NFC Review Cards and Website Services still available?",
    answer: "Yes! Tapline continues to offer verified Google NFC Review Cards ($19.99 one-time plus $3.99 U.S. shipping), Tapline Pro link analytics ($9.99/mo), and custom local website builds ($29.99/mo) as secondary services.",
  },
];

type FaqStickyAccordionProps = {
  label?: string;
  title?: string;
  description?: string;
  className?: string;
};

export default function FaqStickyAccordion({
  label = "FREQUENTLY ASKED QUESTIONS",
  title = "Got Questions? We Have Answers.",
  description = "Learn more about automated inquiry handling, pilot capabilities, phone forwarding, and service details.",
  className = "",
}: FaqStickyAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const reduce = useReducedMotion();

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className={`py-[var(--section-space)] ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Header & Demo Support Card Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-3">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
                {label}
              </p>
            </div>
            <TwoToneSweepTitle
              title={title}
              className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium mb-4"
            />
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed mb-8">
              {description}
            </p>

            {/* Support Callout Box */}
            <AppearOnScroll variant="fade" delay={0.1}>
              <div className="kit-card p-6 space-y-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2.5 rounded-xl bg-accent text-accent-foreground">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[length:var(--text-h3)] font-medium text-foreground">
                        Test the Live Demo Now
                      </h3>
                      <p className="text-[length:var(--text-small)] text-muted-foreground">
                        Direct automated voice line
                      </p>
                    </div>
                  </div>
                  <p className="text-[length:var(--text-small)] text-muted-foreground mb-3 leading-relaxed">
                    Call (669) 279-4672 right now to experience how our AI receptionist greets callers and records inquiry details.
                  </p>
                  <a
                    href="tel:+16692794672"
                    className="btn-primary h-11 w-full rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium inline-flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call AI demo: (669) 279-4672</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-foreground/10">
                  <div className="flex items-center justify-between gap-2 text-[length:var(--text-small)]">
                    <span className="text-muted-foreground font-medium">Questions or setup help?</span>
                    <a
                      href="tel:+14155301293"
                      className="text-accent font-medium hover:underline inline-flex items-center gap-1"
                    >
                      <span>Talk to a real person: (415) 530-1293 &rarr;</span>
                    </a>
                  </div>
                </div>
              </div>
            </AppearOnScroll>
          </div>

          {/* Accordion List Column */}
          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <AppearOnScroll key={idx} variant="fade" delay={idx * 0.05}>
                  <div className="kit-card overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggle(idx)}
                      className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <h3 className="text-[length:var(--text-body-lg)] font-medium text-foreground leading-snug">
                        {item.question}
                      </h3>
                      <motion.div
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: reduce ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="shrink-0 text-foreground p-1 rounded-lg bg-foreground/5 border border-foreground/10"
                      >
                        <Plus className="w-5 h-5" strokeWidth={1.5} />
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reduce ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 pt-0 text-[length:var(--text-body)] text-muted-foreground leading-relaxed border-t border-foreground/10 mt-1 pt-4">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </AppearOnScroll>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
