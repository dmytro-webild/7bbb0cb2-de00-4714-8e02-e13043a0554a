import { Phone, PhoneCall, Instagram, ArrowUpRight, Mail } from "lucide-react";

type Footer3ColumnProps = {
  brand?: string;
  copyright?: string;
  className?: string;
};

export default function Footer3Column({
  brand = "TapLine",
  copyright = "© 2026 TapLine. All rights reserved.",
  className = "",
}: Footer3ColumnProps) {
  return (
    <footer
      aria-label="Site Footer"
      className={`relative pt-[var(--section-space)] pb-[var(--gutter)] text-foreground ${className}`}
    >
      <div className="kit-card mx-auto w-[var(--container)] p-6 sm:p-8 lg:p-10">
        
        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pb-8 border-b border-foreground/10">
          
          {/* Column 1: Brand, Tagline & Direct Phone Lines */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground font-mono text-[11px] font-bold">
                  AI
                </div>
                <span className="text-[length:var(--text-h3)] font-semibold tracking-tight text-foreground">
                  {brand}
                </span>
                <span className="text-[10px] font-mono font-medium uppercase bg-accent/10 text-accent px-2 py-0.5 rounded border border-accent/20">
                  PILOT
                </span>
              </div>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                AI receptionists for businesses nationwide
              </p>
            </div>

            <div className="kit-card p-3.5 text-[length:var(--text-small)] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-medium text-foreground">
                  <Phone className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>Call AI demo</span>
                </div>
                <a
                  href="tel:+16692794672"
                  className="text-accent font-mono font-medium hover:underline shrink-0"
                >
                  (669) 279-4672
                </a>
              </div>

              <div className="pt-2 border-t border-foreground/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-medium text-foreground">
                  <PhoneCall className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>Talk to a real person</span>
                </div>
                <a
                  href="tel:+14155301293"
                  className="text-accent font-mono font-medium hover:underline shrink-0"
                >
                  (415) 530-1293
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-[length:var(--text-body-lg)] font-semibold text-foreground">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="/#nfc-cards"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5"
                >
                  Review Cards
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5 font-medium text-accent"
                >
                  About TapLine
                </a>
              </li>
              <li>
                <a
                  href="/#pricing"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="/#process"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5"
                >
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="/#other-services"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5"
                >
                  Other services
                </a>
              </li>
              <li>
                <a
                  href="https://tapline-pro.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5"
                >
                  <span>Customer dashboard</span>
                  <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5"
                >
                  Request a demo
                </a>
              </li>
              <li>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSc_i_DbYeMDAKHv9pdNezpmMxdVXFNK5jieXZ45knVMPgSIEA/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5"
                >
                  <span>Complete client setup intake</span>
                  <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Legal */}
          <div className="flex flex-col gap-3">
            <h3 className="text-[length:var(--text-body-lg)] font-semibold text-foreground">
              Support & Social
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="mailto:support@tapline.services"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>support@tapline.services</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@tapline.services"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5"
                >
                  Privacy inquiries
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@tapline.services"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5"
                >
                  Service terms inquiries
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/tapline.services/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1.5"
                >
                  <Instagram className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>@tapline.services</span>
                  <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[length:var(--text-small)] text-muted-foreground">
          <p>{copyright}</p>
          <p className="text-center sm:text-right">
            Serving businesses nationwide across the United States • Based in the Bay Area, California
          </p>
        </div>

      </div>
    </footer>
  );
}
