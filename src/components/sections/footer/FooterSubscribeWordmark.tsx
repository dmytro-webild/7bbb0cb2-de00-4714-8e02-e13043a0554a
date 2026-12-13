import { Phone, PhoneCall, ArrowUpRight } from "lucide-react";

type LinkItem = { text: string; href: string; isExternal?: boolean };

type Column = { title: string; links: LinkItem[] };

const DEFAULT_COLUMNS: Column[] = [
  {
    title: "Navigation",
    links: [
      { text: "AI Receptionist", href: "#ai-receptionist" },
      { text: "How It Works", href: "#process" },
      { text: "Pricing", href: "#pricing" },
      { text: "Industries", href: "#industries" },
      { text: "Other Services", href: "#other-services" },
      { text: "Customer Dashboard", href: "https://tapline-pro.vercel.app", isExternal: true },
      { text: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Proposed Plans",
    links: [
      { text: "Starter Plan ($199/mo)", href: "#pricing" },
      { text: "Growth Plan ($349/mo)", href: "#pricing" },
      { text: "Pro Plan ($499/mo)", href: "#pricing" },
      { text: "Request a Demo", href: "#contact" },
      { text: "Pilot Disclosure", href: "#ai-receptionist" },
    ],
  },
  {
    title: "Secondary Offers",
    links: [
      { text: "Google NFC Card ($19.99)", href: "#other-services" },
      { text: "Tapline Pro ($9.99/mo)", href: "https://tapline-pro.vercel.app", isExternal: true },
      { text: "Website Hosting ($29.99/mo)", href: "#other-services" },
      { text: "Talk to a real person", href: "tel:+14155301293" },
    ],
  },
  {
    title: "Legal & Support",
    links: [
      { text: "Privacy inquiries", href: "mailto:support@tapline.services" },
      { text: "Service terms inquiries", href: "mailto:support@tapline.services" },
      { text: "support@tapline.services", href: "mailto:support@tapline.services" },
      { text: "(415) 530-1293", href: "tel:+14155301293" },
    ],
  },
];

type FooterSubscribeWordmarkProps = {
  brand?: string;
  description?: string;
  subscribe?: { placeholder?: string; button?: string };
  columns?: Column[];
  socials?: LinkItem[];
  copyright?: string;
  className?: string;
};

export default function FooterSubscribeWordmark({
  brand = "tapline.services",
  description = "Tapline helps local service businesses nationwide across the United States answer customer inquiries, handle common FAQs, and capture consented lead details with automated AI receptionist solutions.",
  columns = DEFAULT_COLUMNS,
  copyright = "© 2026 tapline.services. All rights reserved.",
  className = "",
}: FooterSubscribeWordmarkProps) {
  return (
    <footer
      aria-label="Site Footer"
      className={`relative pt-[var(--section-space)] pb-[var(--gutter)] text-foreground ${className}`}
    >
      <div className="kit-card mx-auto w-[var(--container)] px-6 pt-10 pb-6 lg:px-10 lg:pt-14 lg:pb-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-foreground/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <p className="text-[length:var(--text-h2)] leading-[1.2] font-medium tracking-tight text-foreground">
                  {brand}
                </p>
                <span className="text-[10px] font-mono font-medium uppercase bg-accent/10 text-accent px-2 py-0.5 rounded border border-accent/20">
                  PILOT
                </span>
              </div>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed max-w-sm mb-6">
                {description}
              </p>
            </div>

            <div className="p-4 rounded-[var(--radius-button)] bg-foreground/5 border border-foreground/10 text-[length:var(--text-small)] space-y-3">
              <div>
                <div className="flex items-center gap-2 font-medium text-foreground mb-0.5">
                  <Phone className="w-3.5 h-3.5 text-accent" />
                  <span>Call AI Demo</span>
                </div>
                <a href="tel:+16692794672" className="text-accent font-mono font-medium hover:underline">
                  (669) 279-4672
                </a>
              </div>

              <div className="pt-2 border-t border-foreground/10">
                <div className="flex items-center gap-2 font-medium text-foreground mb-0.5">
                  <PhoneCall className="w-3.5 h-3.5 text-accent" />
                  <span>Talk to a real person</span>
                </div>
                <a href="tel:+14155301293" className="text-accent font-mono font-medium hover:underline">
                  (415) 530-1293
                </a>
              </div>
            </div>
          </div>

          {/* Nav Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {columns.map((col, idx) => (
              <div key={idx} className="flex flex-col gap-3">
                <h4 className="text-[length:var(--text-body-lg)] font-normal text-foreground">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <a
                        href={link.href}
                        target={link.isExternal ? "_blank" : undefined}
                        rel={link.isExternal ? "noopener noreferrer" : undefined}
                        className="text-[length:var(--text-small)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground inline-flex items-center gap-1"
                      >
                        <span>{link.text}</span>
                        {link.isExternal && <ArrowUpRight className="w-3 h-3 text-muted-foreground" />}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
