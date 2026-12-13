import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Globe, Layers, Nfc } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type OtherServicesProps = {
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

export default function OtherServices({ className }: OtherServicesProps) {
  const reduce = useReducedMotion();

  const offers = [
    {
      icon: Nfc,
      title: "Google NFC Review Cards",
      badge: "Counter Hardware",
      price: "$15",
      period: "one-time",
      description: "Custom printed tap cards for your checkout register. Customers tap their phone to instantly open your Google review link.",
      features: [
        "Custom printed logo card",
        "Instant tap-to-review NFC chip",
        "Printed QR code fallback",
        "No monthly recurring fees"
      ],
      ctaText: "Order NFC Card",
      ctaHref: "#contact"
    },
    {
      icon: Layers,
      title: "Tapline Pro Dashboard",
      badge: "Link Analytics",
      price: "$9.99",
      period: "/month",
      description: "Dynamic NFC destinations, multiple cards and location management with link-visit analytics.",
      features: [
        "Editable NFC target links",
        "Multiple cards & locations",
        "Link-visit analytics tracking",
        "Testing phase pilot access"
      ],
      ctaText: "Open Dashboard",
      ctaHref: "https://tapline-pro.vercel.app",
      isExternal: true
    },
    {
      icon: Globe,
      title: "Website Hosting & Design",
      badge: "Digital Presence",
      price: "$20",
      period: "/month",
      description: "Mobile-first website build for local service businesses with custom domain setup and Google Maps profile integration. First 3 builds free; then $20/mo, cancel anytime. Add an NFC card for $15 one-time.",
      features: [
        "First 3 builds free; then $20/mo, cancel anytime",
        "Add an NFC card for $15 one-time",
        "Mobile-optimized web design",
        "Hosting & custom domain included"
      ],
      ctaText: "Get Website Offer",
      ctaHref: "#contact"
    }
  ];

  return (
    <section id="offers" aria-label="Secondary Offers" className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center">
          <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">Secondary Offers · Tapline Services</p>
          <TerminalTitleSweep
            text="Google NFC cards & website hosting."
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[18em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-muted-foreground">
            In addition to our AI receptionist pilot, Tapline continues to support local merchants with counter NFC review cards, link analytics, and website hosting.
          </p>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-1 gap-[var(--gap)] md:grid-cols-3">
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <motion.div
                key={offer.title}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: index * 0.08 }}
                className="kit-card flex flex-col justify-between p-[clamp(1.5rem,2.6vw,2.25rem)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {pad(index + 1)}
                    </p>
                    <div className="grid size-9 place-items-center rounded-lg border border-border bg-secondary text-foreground">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-6 text-[length:var(--text-body-lg)] font-medium leading-[1.25] text-foreground">
                    {offer.title}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-[length:var(--text-h2)] font-bold text-foreground">{offer.price}</span>
                    <span className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">{offer.period}</span>
                  </div>

                  <p className="mt-3 text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                    {offer.description}
                  </p>

                  <ul className="mt-6 flex flex-col gap-2.5 border-t border-border/60 pt-4">
                    {offer.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-[length:var(--text-small)] text-foreground/80">
                        <span className="size-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-border/40">
                  <a
                    href={offer.ctaHref}
                    target={offer.isExternal ? "_blank" : undefined}
                    rel={offer.isExternal ? "noopener noreferrer" : undefined}
                    className="btn-secondary w-full justify-between"
                  >
                    <span className="btn-label">{offer.ctaText}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
