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
    question: "What is TapLine's AI Receptionist for US businesses?",
    answer: "TapLine provides a 24/7 AI receptionist for US businesses that automatically answers inbound phone calls, responds to business-hours and service FAQs, captures consented customer intake, and schedules live product demos.",
  },
  {
    question: "How does demo scheduling versus customer calendar integration work?",
    answer: "TapLine's own demo agent can check availability and confirm real 15-minute live demos when the caller agrees. Customer-specific booking and calendar integrations for your business require individual scoping, setup, and verification before activation.",
  },
  {
    question: "What geographic areas does TapLine serve?",
    answer: "TapLine serves local service businesses nationwide across the United States. Based in the Bay Area, California, our 24/7 AI receptionist solution, client onboarding, and physical Google NFC review cards are available to merchants in all 50 states.",
  },
  {
    question: "How does call forwarding and business-hours configuration work?",
    answer: "Onboarding begins with setting up your business operating hours, service areas, and custom FAQ rules. You then enable standard carrier call forwarding (AT&T, Verizon, T-Mobile, etc.) to forward unanswered or after-hours calls to your dedicated TapLine receptionist number.",
  },
  {
    question: "Where can I complete the client setup intake form?",
    answer: "You can complete the public client setup intake form online at https://docs.google.com/forms/d/e/1FAIpQLSc_i_DbYeMDAKHv9pdNezpmMxdVXFNK5jieXZ45knVMPgSIEA/viewform . This form collects your business operating hours and call handling preferences (no payment or sensitive credentials requested).",
  },
  {
    question: "What are TapLine's pricing plans for AI receptionists?",
    answer: "TapLine offers three transparent monthly plans for US businesses: Starter ($199/mo), Growth ($349/mo), and Pro ($499/mo). All plans include inbound call answering, business-hours FAQ configuration, and consented lead intake. Specific scope and call usage allowances are verified prior to subscription.",
  },
  {
    question: "Are Google NFC Review Cards and Website Services still available?",
    answer: "Yes. TapLine continues to offer physical Google Review Cards ($20 each for 1–5, $15 each for 6–10, and $10 for each additional card; US standard shipping is $3.99 for 1–4 cards or free for 5+, tax at checkout), TapLine Pro link management ($9.99/mo), and custom local business website hosting ($29.99/mo) alongside our AI receptionist service.",
  },
  {
    question: "What information can TapLine collect for a callback?",
    answer: "For example, a mobile detailer can set up TapLine to collect the customer's vehicle details, requested service (such as interior detailing or ceramic coating), city, caller name, and callback number with explicit permission so staff can return the call with accurate details.",
  },
  {
    question: "Does a callback request mean a job is booked?",
    answer: "No. A callback request collects caller information for staff follow-up and does not constitute a confirmed job booking. Only confirmed appointments are bookings. Note that TapLine's own 15-minute live demo booking is separate from client calendar integration, which requires individual setup and scoping.",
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
