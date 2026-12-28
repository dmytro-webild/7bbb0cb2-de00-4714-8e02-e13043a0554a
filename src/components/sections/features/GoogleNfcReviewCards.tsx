import { useState } from "react";
import {
  Nfc,
  QrCode,
  Check,
  ExternalLink,
  Smartphone,
  Stamp,
  Truck,
  Mail,
  ChevronDown,
  ArrowDown,
} from "lucide-react";

const STRIPE_CARD_LINKS: Record<number, string> = {
  1: "https://buy.stripe.com/aFa7sLcIH75o5ujate3oA06",
  2: "https://buy.stripe.com/00w5kD9wv89s4qfate3oA07",
  3: "https://buy.stripe.com/fZu9ATbED0H06ynfNy3oA09",
  4: "https://buy.stripe.com/cNiaEX3872P809Z7h23oA08",
  5: "https://buy.stripe.com/eVqfZh5gf89saODeJu3oA0b",
  6: "https://buy.stripe.com/8x2aEX243dtM7CreJu3oA0d",
  7: "https://buy.stripe.com/eVq14n38789scWLate3oA0c",
  8: "https://buy.stripe.com/eVq4gz4cb89s4qf6cY3oA0g",
  9: "https://buy.stripe.com/fZucN5fUT89s9KzcBm3oA0f",
  10: "https://buy.stripe.com/9B65kDaAz75o4qfgRC3oA0e",
  11: "https://buy.stripe.com/7sY28raAzcpI9KzeJu3oA0h",
};

const QUANTITIES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;

const BULK_MAILTO_HREF =
  "mailto:support@tapline.services?subject=Bulk%20Google%20Review%20Cards%20Order%20(12%2B)";

const POST_ORDER_MAILTO_HREF =
  "mailto:support@tapline.services?subject=Google%20Review%20Card%20Logo%20%26%20Link";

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
    detail: "Opens your Google review page with a tap",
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
  "Custom logo printed on every card",
  "Instant tap-to-review NFC chip & QR fallback",
  "First 5 cards $20 each · next 5 $15 each · then $10 each",
  "US standard shipping $3.99 (1–4 cards) · Free for 5+",
  "No subscription or recurring monthly fees",
  "Add to a website build from $20 one-time",
];

function calculateCardsSubtotalCents(qty: number): number {
  const tier1 = Math.min(qty, 5);
  const tier2 = Math.min(Math.max(qty - 5, 0), 5);
  const tier3 = Math.max(qty - 10, 0);
  return tier1 * 2000 + tier2 * 1500 + tier3 * 1000;
}

function calculateShippingCents(qty: number): number {
  return qty <= 4 ? 399 : 0;
}

function formatCents(cents: number): string {
  return cents % 100 === 0 ? `$${cents / 100}` : `$${(cents / 100).toFixed(2)}`;
}

function getTierBreakdown(qty: number): string {
  const parts: string[] = [];
  const tier1 = Math.min(qty, 5);
  const tier2 = Math.min(Math.max(qty - 5, 0), 5);
  const tier3 = Math.max(qty - 10, 0);
  if (tier1 > 0) parts.push(`${tier1} × $20`);
  if (tier2 > 0) parts.push(`${tier2} × $15`);
  if (tier3 > 0) parts.push(`${tier3} × $10`);
  return parts.join(" + ");
}

function getOptionLabel(qty: number): string {
  const subtotalCents = calculateCardsSubtotalCents(qty);
  const regularCents = qty * 2000;
  const savingsCents = regularCents - subtotalCents;
  if (qty <= 4) {
    return `${qty} ${qty === 1 ? "card" : "cards"} — ${formatCents(subtotalCents)}`;
  }
  if (savingsCents > 0) {
    return `${qty} cards — ${formatCents(subtotalCents)} (Save ${formatCents(savingsCents)} · Free shipping)`;
  }
  return `${qty} cards — ${formatCents(subtotalCents)} (Free shipping)`;
}

type GoogleNfcReviewCardsProps = {
  className?: string;
};

export default function GoogleNfcReviewCards({
  className = "",
}: GoogleNfcReviewCardsProps) {
  const [quantity, setQuantity] = useState<number>(1);

  const subtotalCents = calculateCardsSubtotalCents(quantity);
  const shippingCents = calculateShippingCents(quantity);
  const totalCents = subtotalCents + shippingCents;
  const isFreeShipping = shippingCents === 0;
  const stripeUrl = STRIPE_CARD_LINKS[quantity] ?? STRIPE_CARD_LINKS[1];
  const savingsCents = quantity * 2000 - subtotalCents;

  return (
    <section
      id="nfc-cards"
      aria-label="Google Review Cards"
      className={`scroll-mt-20 md:scroll-mt-28 pt-[4.5rem] pb-8 sm:pt-20 md:pt-28 sm:pb-12 ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="kit-card p-4 sm:p-7 lg:p-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-start">
            {/* Buying Controls — First on mobile viewport, no delay */}
            <div className="lg:col-span-7 flex flex-col items-start min-w-0">
              <div className="kit-chip inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:py-1 rounded-full mb-2.5 sm:mb-4">
                <Nfc className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[11px] sm:text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] uppercase">
                  One-time purchase · No subscription
                </span>
              </div>

              <h2 className="text-[clamp(1.75rem,6vw,2.75rem)] sm:text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium text-foreground mb-2 sm:mb-3">
                Google Review Cards
              </h2>

              <p className="text-[15px] sm:text-[length:var(--text-body-lg)] leading-snug sm:leading-relaxed text-muted-foreground max-w-2xl mb-3.5 sm:mb-5">
                Customers tap or scan to open your Google review page. Custom logo included. No subscription.
              </p>

              {/* Buying Box */}
              <div className="w-full rounded-xl border border-foreground/12 bg-background/85 p-3.5 sm:p-5 shadow-xs mb-3">
                {/* Price + Shipping Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-foreground/10">
                  <div className="flex items-baseline gap-2 min-w-0">
                    <span className="text-[clamp(1.65rem,5vw,2.15rem)] font-semibold leading-none tracking-tight text-foreground">
                      {formatCents(subtotalCents)}
                    </span>
                    <span className="text-[13px] font-mono text-muted-foreground">
                      {quantity === 1 ? "for 1 card" : `${quantity} cards`}
                    </span>
                    {savingsCents > 0 && (
                      <span className="text-[11px] font-mono font-medium text-emerald-700 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                        Save {formatCents(savingsCents)}
                      </span>
                    )}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1 rounded-md border whitespace-nowrap ${
                      isFreeShipping
                        ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/25"
                        : "bg-foreground/[0.04] text-foreground border-foreground/12"
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isFreeShipping ? "Free US shipping" : "$3.99 US shipping"}
                    </span>
                  </span>
                </div>

                {/* Quantity Selector */}
                <div className="mb-3">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="nfc-quantity-select"
                      className="text-[13px] sm:text-[length:var(--text-small)] font-medium text-foreground"
                    >
                      Quantity
                    </label>
                    <span className="text-[11px] sm:text-[12px] font-mono text-muted-foreground">
                      {getTierBreakdown(quantity)}
                    </span>
                  </div>
                  <div className="relative">
                    <select
                      id="nfc-quantity-select"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full h-11 appearance-none rounded-[var(--radius-button)] border border-foreground/20 bg-card pl-3.5 pr-10 text-[15px] font-medium text-foreground shadow-xs focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 cursor-pointer"
                    >
                      {QUANTITIES.map((qty) => (
                        <option key={qty} value={qty}>
                          {getOptionLabel(qty)}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                    />
                  </div>
                </div>

                {/* Summary Line */}
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[12px] sm:text-[13px] text-muted-foreground mb-3">
                  <span>
                    Cards {formatCents(subtotalCents)} + Shipping{" "}
                    {isFreeShipping ? "Free" : "$3.99"}
                  </span>
                  <span className="font-medium text-foreground">
                    Total before tax: {formatCents(totalCents)}
                  </span>
                </div>

                {/* Direct Live Stripe Checkout Button */}
                <a
                  href={stripeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-12 sm:h-[52px] w-full px-5 rounded-[var(--radius-button)] text-[16px] font-semibold inline-flex items-center justify-center gap-2 shadow-md shadow-primary/25"
                >
                  <span>Buy now · {formatCents(totalCents)}</span>
                  <ExternalLink className="w-4 h-4 shrink-0 opacity-90" />
                </a>

                <p className="mt-2 text-center text-[12px] text-muted-foreground">
                  <span className="font-medium text-foreground">Tax at checkout</span>
                  {" · "}Secure Stripe checkout ·{" "}
                  {isFreeShipping
                    ? "Free US shipping unlocked"
                    : "Free US shipping on 5+ cards"}
                </p>
              </div>

              {/* Bulk 12+ & Post-order Instructions */}
              <div className="w-full space-y-2 text-[12px] sm:text-[13px] text-muted-foreground">
                <div className="flex items-start gap-2 rounded-lg bg-foreground/[0.03] border border-foreground/10 px-3 py-2.5 leading-snug">
                  <Mail className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <p>
                    <span className="font-medium text-foreground">After ordering:</span>{" "}
                    email your logo and Google review link to{" "}
                    <a
                      href={POST_ORDER_MAILTO_HREF}
                      className="font-medium text-accent underline hover:text-foreground transition-colors break-all"
                    >
                      support@tapline.services
                    </a>{" "}
                    using your checkout email.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1">
                  <p>
                    Need <span className="font-medium text-foreground">12+ cards?</span>{" "}
                    <a
                      href={BULK_MAILTO_HREF}
                      className="font-medium text-accent underline hover:text-foreground transition-colors"
                    >
                      Email support@tapline.services
                    </a>
                  </p>
                  <a
                    href="#ai-receptionist"
                    className="inline-flex items-center gap-1 font-medium text-foreground/80 hover:text-accent transition-colors"
                  >
                    <span>24/7 AI Receptionist</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Artwork Diagram — Below buying controls on mobile, right column on desktop */}
            <div className="lg:col-span-5 min-w-0">
              <div className="kit-card p-4 sm:p-6">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-foreground/10 mb-4">
                  <span className="text-[11px] sm:text-[length:var(--text-label)] font-mono tracking-[var(--label-tracking)] uppercase text-muted-foreground">
                    Card Layout Diagram
                  </span>
                  <span className="text-[11px] font-mono text-foreground/80 bg-foreground/5 px-2.5 py-1 rounded-md border border-foreground/10 shrink-0">
                    From $20 · Volume discounts
                  </span>
                </div>

                {/* Schematic Tap Card Representation */}
                <div
                  role="img"
                  aria-label="Schematic diagram of a Google Review Card showing spaces for your custom logo, built-in NFC tap chip, and QR code fallback"
                  className="relative rounded-2xl border border-foreground/15 bg-background p-4 sm:p-5 shadow-sm mb-4"
                >
                  <div className="flex items-start justify-between gap-3 mb-6">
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

                  <div className="flex items-end justify-between gap-4 pt-3.5 border-t border-foreground/10">
                    <div className="min-w-0">
                      <p className="text-[length:var(--text-small)] font-medium text-foreground">
                        Google Review Card
                      </p>
                      <p className="text-[12px] text-muted-foreground mt-0.5">
                        Tap or scan to open review page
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
                <div className="space-y-2.5 mb-3">
                  <div className="flex items-start gap-2.5 text-[13px]">
                    <span className="text-[11px] font-mono font-medium text-accent bg-accent/10 px-1.5 py-0.5 rounded shrink-0 mt-0.5">
                      01
                    </span>
                    <p className="text-muted-foreground leading-snug">
                      <span className="font-medium text-foreground">Custom printed with your logo</span> — built for your counter or front desk.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5 text-[13px]">
                    <span className="text-[11px] font-mono font-medium text-accent bg-accent/10 px-1.5 py-0.5 rounded shrink-0 mt-0.5">
                      02
                    </span>
                    <p className="text-muted-foreground leading-snug">
                      <span className="font-medium text-foreground">Tap with a smartphone</span> — opens your Google review page directly via NFC.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5 text-[13px]">
                    <span className="text-[11px] font-mono font-medium text-accent bg-accent/10 px-1.5 py-0.5 rounded shrink-0 mt-0.5">
                      03
                    </span>
                    <p className="text-muted-foreground leading-snug">
                      <span className="font-medium text-foreground">QR fallback ready</span> — customers can also scan the printed QR code.
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-muted-foreground leading-relaxed text-center pt-3 border-t border-foreground/10">
                  Illustrative layout diagram — not a product photo. Final card is printed with your business logo and Google review link.
                </p>
              </div>
            </div>
          </div>

          {/* Longer Details Below Buying Controls & Artwork */}
          <div className="mt-6 pt-6 border-t border-foreground/10 space-y-5">
            {/* Volume Pricing Tiers Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
              <div className="rounded-xl bg-foreground/[0.03] border border-foreground/10 p-3">
                <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  Cards 1–5
                </p>
                <p className="text-[16px] font-semibold text-foreground mt-0.5">
                  $20 <span className="text-[12px] font-normal text-muted-foreground">each</span>
                </p>
              </div>
              <div className="rounded-xl bg-foreground/[0.03] border border-foreground/10 p-3">
                <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  Cards 6–10
                </p>
                <p className="text-[16px] font-semibold text-foreground mt-0.5">
                  $15 <span className="text-[12px] font-normal text-muted-foreground">each</span>
                </p>
              </div>
              <div className="rounded-xl bg-foreground/[0.03] border border-foreground/10 p-3">
                <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  11th+ card
                </p>
                <p className="text-[16px] font-semibold text-foreground mt-0.5">
                  $10 <span className="text-[12px] font-normal text-muted-foreground">each</span>
                </p>
              </div>
              <div className="rounded-xl bg-emerald-500/[0.06] border border-emerald-500/20 p-3">
                <p className="text-[11px] font-mono uppercase tracking-wider text-emerald-700">
                  US Shipping
                </p>
                <p className="text-[14px] sm:text-[15px] font-semibold text-foreground mt-0.5">
                  $3.99 (1–4) · Free (5+)
                </p>
              </div>
            </div>

            {/* 3 Core Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl bg-foreground/[0.03] border border-foreground/10 p-3.5 flex items-start gap-3 min-w-0"
                  >
                    <div className="p-1.5 rounded-lg bg-accent/10 text-accent shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col gap-0.5 min-w-0">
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
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
              {CARD_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-[13px] text-muted-foreground"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-accent"
                    strokeWidth={1.75}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
