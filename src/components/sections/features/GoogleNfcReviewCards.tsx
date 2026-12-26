import {
  Nfc,
  QrCode,
  Check,
  ExternalLink,
  Smartphone,
  Stamp,
  Truck,
} from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

const NFC_STRIPE_URL = "https://buy.stripe.com/28EeVdgYX3Tcg8X44Q3oA03";

const HIGHLIGHTS = [
  {
    id: "logo",
    title: "Custom Logo",
    detail: "Custom printed business card with your logo",
    icon: Stamp,
  },
  {
    id: "tap",
    title: "Phone Tap",
    detail: "Opens your Google review profile with a tap",
    icon: Smartphone,
  },
  {
    id: "qr",
    title: "QR Fallback",
    detail: "Printed QR code backup for easy scanning",
    icon: QrCode,
  },
];

const CARD_FEATURES = [
  "Custom printed business card with logo",
  "Instant tap-to-review NFC chip & QR fallback",
  "Standard U.S. shipping $3.99 (3–6 business days)",
  "No recurring monthly subscription fees",
  "Add NFC card to website build for $19.99",
];

type GoogleNfcReviewCardsProps = {
  className?: string;
};

export default function GoogleNfcReviewCards({
  className = "",
}: GoogleNfcReviewCardsProps) {
  return (
    <section
      id="nfc-cards"
      aria-label="Google NFC Review Cards"
      className={`py-[var(--section-space)] ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <AppearOnScroll variant="fade" delay={0}>
          <div className="kit-card p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy & Purchase Details */}
              <div className="lg:col-span-7 flex flex-col items-start min-w-0">
                <div className="kit-chip inline-flex items-center gap-2 px-3 py-1 rounded-full mb-5">
                  <Nfc className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] uppercase">
                    Hardware & Tap Cards
                  </span>
                </div>

                <TwoToneSweepTitle
                  title="Google NFC Review Cards"
                  className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium mb-4"
                />

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 mb-4">
                  <span className="text-[length:var(--text-h2)] font-medium leading-none text-foreground">
                    $19.99
                  </span>
                  <span className="text-[length:var(--text-small)] font-mono text-muted-foreground">
                    one-time
                  </span>
                  <span className="text-[11px] font-mono text-muted-foreground bg-foreground/5 px-2.5 py-1 rounded-md border border-foreground/10">
                    No monthly fees
                  </span>
                </div>

                <p className="text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground max-w-2xl mb-6">
                  Custom printed tap cards for your checkout counter. Customers
                  tap their smartphone to instantly open your Google review
                  profile. Ships anywhere in the U.S. ($3.99 standard U.S.
                  shipping, 3–6 business days, tax calculated at checkout).
                </p>

                {/* 3 Core Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mb-6">
                  {HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl bg-foreground/[0.03] border border-foreground/10 p-3.5 flex flex-col items-start gap-2.5 min-w-0"
                      >
                        <div className="p-1.5 rounded-lg bg-accent/10 text-accent shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col gap-1 min-w-0">
                          <h3 className="text-[length:var(--text-small)] font-medium text-foreground leading-tight">
                            {item.title}
                          </h3>
                          <p className="text-[12px] text-muted-foreground leading-snug">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Full Card Details Checklist */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 w-full pt-5 border-t border-foreground/10 mb-7">
                  {CARD_FEATURES.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[length:var(--text-small)] text-muted-foreground"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        strokeWidth={1.5}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Primary Purchase Action & Secondary Contact Link */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 w-full mb-3">
                  <a
                    href={NFC_STRIPE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary h-12 px-6 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium inline-flex items-center justify-center gap-2 w-full sm:w-auto"
                  >
                    <span>Buy NFC Card — $19.99</span>
                    <ExternalLink className="w-4 h-4 shrink-0 opacity-80" />
                  </a>

                  <a
                    href="#contact"
                    className="text-[length:var(--text-small)] font-medium text-foreground hover:text-accent underline transition-colors text-center sm:text-left"
                  >
                    Request custom design or bulk quote
                  </a>
                </div>

                <div className="flex items-start gap-2 text-[12px] text-muted-foreground leading-relaxed">
                  <Truck className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent" />
                  <span>
                    Standard U.S. shipping $3.99 (3–6 business days). Tax
                    calculated at Stripe checkout.
                  </span>
                </div>
              </div>

              {/* Right Illustrative Card Layout Diagram (No Product Photo / No Fake Reviews) */}
              <div className="lg:col-span-5 min-w-0">
                <div className="kit-card p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-foreground/10 mb-5">
                    <span className="text-[length:var(--text-label)] font-mono tracking-[var(--label-tracking)] uppercase text-muted-foreground">
                      Card Layout Diagram
                    </span>
                    <span className="text-[11px] font-mono text-foreground/80 bg-foreground/5 px-2.5 py-1 rounded-md border border-foreground/10 shrink-0">
                      $19.99 one-time
                    </span>
                  </div>

                  {/* Schematic Tap Card Representation */}
                  <div
                    role="img"
                    aria-label="Schematic diagram of a Google NFC Review Card showing spaces for your custom logo, built-in NFC tap chip, and QR code fallback"
                    className="relative rounded-2xl border border-foreground/15 bg-background p-5 shadow-sm mb-5"
                  >
                    <div className="flex items-start justify-between gap-3 mb-7">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-dashed border-foreground/25 bg-foreground/[0.03] px-3 py-2">
                        <Stamp className="w-4 h-4 text-muted-foreground shrink-0" />
                        <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                          Your Logo
                        </span>
                      </div>

                      <div className="p-2 rounded-lg bg-accent/10 text-accent shrink-0">
                        <Nfc className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="flex items-end justify-between gap-4 pt-4 border-t border-foreground/10">
                      <div className="min-w-0">
                        <p className="text-[length:var(--text-small)] font-medium text-foreground">
                          Google Review Card
                        </p>
                        <p className="text-[12px] text-muted-foreground mt-0.5">
                          Tap phone to open review profile
                        </p>
                      </div>

                      <div className="flex flex-col items-center gap-1 rounded-lg border border-foreground/15 bg-foreground/[0.03] p-2 shrink-0">
                        <QrCode className="w-7 h-7 text-foreground" strokeWidth={1.5} />
                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                          QR
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 3-Step Counter Interaction Flow */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-3 text-[length:var(--text-small)]">
                      <span className="text-[11px] font-mono font-medium text-accent bg-accent/10 px-2 py-0.5 rounded shrink-0 mt-0.5">
                        01
                      </span>
                      <div>
                        <p className="font-medium text-foreground leading-snug">
                          Custom printed with your logo
                        </p>
                        <p className="text-[12px] text-muted-foreground leading-relaxed">
                          Built for your checkout counter or front desk.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-[length:var(--text-small)]">
                      <span className="text-[11px] font-mono font-medium text-accent bg-accent/10 px-2 py-0.5 rounded shrink-0 mt-0.5">
                        02
                      </span>
                      <div>
                        <p className="font-medium text-foreground leading-snug">
                          Tap with a smartphone
                        </p>
                        <p className="text-[12px] text-muted-foreground leading-relaxed">
                          Opens your Google review profile directly via NFC.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-[length:var(--text-small)]">
                      <span className="text-[11px] font-mono font-medium text-accent bg-accent/10 px-2 py-0.5 rounded shrink-0 mt-0.5">
                        03
                      </span>
                      <div>
                        <p className="font-medium text-foreground leading-snug">
                          QR fallback ready
                        </p>
                        <p className="text-[12px] text-muted-foreground leading-relaxed">
                          Customers can also scan the printed QR code.
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-muted-foreground leading-relaxed text-center pt-3 border-t border-foreground/10">
                    Illustrative layout diagram — not a product photo. Final
                    card is printed with your business logo and Google review
                    link.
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
