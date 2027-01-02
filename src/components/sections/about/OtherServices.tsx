import { useState } from "react";
import { useLenis } from "lenis/react";
import { Nfc, Layers, Globe, Check, ExternalLink, Lock } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import {
  CUSTOM_WEBSITES_HASH,
  scrollToCustomWebsites,
} from "@/utils/customWebsitesNav";

type ServiceOffer = {
  id: string;
  title: string;
  price: string;
  period: string;
  badge: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
  stripeUrl?: string;
  isExternal?: boolean;
  icon: typeof Nfc;
};

const OFFERS: ServiceOffer[] = [
  {
    id: "nfc-cards",
    title: "Google Review Cards",
    price: "$20",
    period: "each (1–5)",
    badge: "Hardware & Tap Cards",
    description: "Customers tap or scan to open your Google review page. Custom logo included. No subscription. First 5 at $20 each, next 5 at $15 each, then $10 each. US standard shipping $3.99 (1–4) or free (5+).",
    features: [
      "Custom printed business card with logo",
      "Instant tap-to-review NFC chip & QR fallback",
      "Volume pricing: $20 (1–5) · $15 (6–10) · $10 (11+)",
      "US standard shipping $3.99 (1–4) · Free for 5+",
      "No recurring monthly subscription fees",
    ],
    ctaText: "Select quantity & buy",
    ctaHref: "#nfc-cards",
    isExternal: false,
    icon: Nfc,
  },
  {
    id: "pro-dashboard",
    title: "TapLine Pro Dashboard",
    price: "$9.99",
    period: "/month",
    badge: "Link & Hardware Analytics",
    description: "Dynamic NFC destination routing, multi-card management, and live tap analytics for local business owners.",
    features: [
      "Editable NFC target URLs & review links",
      "Multi-location card management",
      "Real-time tap analytics & link visit tracking",
      "Testing phase pilot access",
    ],
    ctaText: "Open Client Dashboard",
    ctaHref: "https://tapline-pro.vercel.app",
    isExternal: true,
    icon: Layers,
  },
  {
    id: "website-design",
    title: "Website Hosting & Management",
    price: "$29.99",
    period: "/month",
    badge: "Founding Website Offer",
    description: "Mobile-first website build for local service businesses with custom domain setup and Google Maps profile integration. First 3 builds free; then $29.99/mo, cancel anytime.",
    features: [
      "First 3 builds free; then $29.99/mo, cancel anytime",
      "Add a Google Review Card from $20 one-time ($20 + $29.99/mo bundle)",
      "Mobile-optimized responsive design",
      "High-speed hosting & custom domain included",
      "Google Business & Maps integration",
    ],
    ctaText: "Request Website Setup",
    ctaHref: "#contact",
    stripeUrl: "https://buy.stripe.com/8x27sL0ZZ0H0aODate3oA04",
    icon: Globe,
  },
];

type OtherServicesProps = {
  className?: string;
};

export default function OtherServices({ className = "" }: OtherServicesProps) {
  const [webAgreed, setWebAgreed] = useState(false);
  const lenis = useLenis();

  const handleCustomWebsitesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (window.location.hash !== CUSTOM_WEBSITES_HASH) {
      window.history.pushState(null, "", CUSTOM_WEBSITES_HASH);
    }
    scrollToCustomWebsites(lenis, { smooth: true });
  };

  return (
    <section
      id="other-services"
      aria-label="Secondary Offers & Local Services"
      className={`relative z-10 py-[var(--section-space)] ${className}`}
    >
      <div id="offers" aria-hidden="true" className="sr-only" />
      <div id="about" aria-hidden="true" className="sr-only" />

      <div className="mx-auto w-[var(--container)]">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 mb-3">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
              ADDITIONAL SERVICES & HARDWARE
            </p>
          </div>
          <TwoToneSweepTitle
            title="Google NFC Cards & Website Services"
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium mb-4"
          />
          <p className="max-w-[36rem] text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
            In addition to our AI receptionist pilot, TapLine supports local merchants nationwide with physical counter review cards, link management, and custom website hosting.
          </p>
        </div>

        {/* Offers Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {OFFERS.map((offer, idx) => {
            const Icon = offer.icon;
            return (
              <AppearOnScroll
                key={offer.id}
                variant="fade"
                delay={idx * 0.08}
                className={offer.id === "website-design" ? "h-full relative z-20" : "h-full"}
              >
                <div className="kit-card flex h-full flex-col justify-between p-6 lg:p-8 group hover:border-foreground/20 transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-muted-foreground bg-foreground/5 px-2.5 py-1 rounded-md border border-foreground/10">
                        {offer.badge}
                      </span>
                    </div>

                    <h3 className="text-[length:var(--text-h3)] font-medium text-foreground mb-2">
                      {offer.title}
                    </h3>

                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-[length:var(--text-h2)] font-medium text-foreground">
                        {offer.price}
                      </span>
                      <span className="text-[length:var(--text-small)] font-mono text-muted-foreground">
                        {offer.period}
                      </span>
                    </div>

                    <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-6">
                      {offer.description}
                    </p>

                    <ul className="flex flex-col gap-2.5 pt-4 border-t border-foreground/10 mb-6">
                      {offer.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-[length:var(--text-small)] text-muted-foreground">
                          <Check className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={1.5} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <a
                      href={offer.ctaHref}
                      target={offer.isExternal ? "_blank" : undefined}
                      rel={offer.isExternal ? "noopener noreferrer" : undefined}
                      className={`${
                        offer.id === "nfc-cards" ? "btn-primary" : "btn-secondary"
                      } h-11 w-full rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium inline-flex items-center justify-center gap-1.5`}
                    >
                      <span>{offer.ctaText}</span>
                      {offer.isExternal && <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />}
                    </a>

                    {offer.id === "nfc-cards" && (
                      <div className="mt-3 text-center">
                        <a
                          href="mailto:support@tapline.services?subject=Bulk%20Google%20Review%20Cards%20Order%20(12%2B)"
                          className="text-[12px] text-muted-foreground hover:text-foreground underline transition-colors"
                        >
                          12+ cards? Email support@tapline.services
                        </a>
                      </div>
                    )}

                    {offer.id === "website-design" && offer.stripeUrl && (
                      <div className="mt-4 pt-3 border-t border-foreground/10 space-y-2">
                        <label className="flex items-start gap-2 text-[11px] text-muted-foreground cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={webAgreed}
                            onChange={(e) => setWebAgreed(e.target.checked)}
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-border text-accent accent-accent cursor-pointer"
                          />
                          <span>I have agreed to my website project scope, setup timeline and terms with TapLine</span>
                        </label>
                        <a
                          href={webAgreed ? offer.stripeUrl : "#other-services"}
                          target={webAgreed ? "_blank" : undefined}
                          rel={webAgreed ? "noopener noreferrer" : undefined}
                          onClick={(e) => {
                            if (!webAgreed) {
                              e.preventDefault();
                            }
                          }}
                          className={`h-9 w-full rounded-[var(--radius-button)] text-[12px] font-medium inline-flex items-center justify-center gap-1.5 transition-all border ${
                            webAgreed
                              ? "bg-accent/10 border-accent/30 text-accent hover:bg-accent/20 shadow-xs"
                              : "bg-muted/30 border-border/40 text-muted-foreground/60 cursor-pointer opacity-80"
                          }`}
                        >
                          <Lock className="w-3.5 h-3.5" />
                          <span>Subscribe ($29.99/mo)</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                        </a>
                        <div className="pt-1 text-center relative z-30">
                          <a
                            href="#custom-websites"
                            onClick={handleCustomWebsitesClick}
                            className="relative z-30 inline-block pointer-events-auto cursor-pointer text-[12px] font-medium text-accent hover:text-foreground underline transition-colors"
                          >
                            Need ordering and booking? See the $999 custom website package
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </AppearOnScroll>
            );
          })}
        </div>

      </div>
    </section>
  );
}
