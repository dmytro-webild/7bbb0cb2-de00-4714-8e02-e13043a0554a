"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Phone, PhoneCall, ExternalLink } from "lucide-react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import Media from "@/components/kit/Media";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarLoginTabProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  primaryButton?: Button;
  secondaryButton?: Button;
  menuText?: string;
  closeText?: string;
};

const DEFAULT_NAV: NavItem[] = [
  { name: "Review Cards", href: "/#nfc-cards" },
  { name: "AI Receptionist", href: "/#ai-receptionist" },
  { name: "How It Works", href: "/#process" },
  { name: "Pricing", href: "/#pricing" },
  { name: "Industries", href: "/#industries" },
  { name: "Other Services", href: "/#other-services" },
];

export default function NavbarLoginTab({
  brand = "TapLine",
  logoSrc,
  navItems = DEFAULT_NAV,
  primaryButton = { text: "Request a Demo", href: "#contact" },
  secondaryButton = { text: "Customer Dashboard", href: "https://tapline-pro.vercel.app" },
  menuText = "Open menu",
  closeText = "Close menu",
}: NavbarLoginTabProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <>
      <header
        data-section="navbar"
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? "border-b border-foreground/10 bg-background/85 backdrop-blur-md shadow-xs"
            : "border-b border-transparent bg-background/70 backdrop-blur-xs"
        }`}
      >
        {/* Top Phone Bar (tablet & desktop) */}
        <div className="hidden md:block h-8 border-b border-foreground/10 bg-foreground/[0.025]">
          <div className="mx-auto flex h-full w-[var(--container)] items-center justify-end gap-4 text-[12px]">
            <a
              href="tel:+16692794672"
              className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline transition-colors whitespace-nowrap"
            >
              <Phone className="w-3 h-3 shrink-0" />
              <span>Call AI demo: (669) 279-4672</span>
            </a>
            <span aria-hidden="true" className="h-3 w-px bg-foreground/15" />
            <a
              href="tel:+14155301293"
              className="inline-flex items-center gap-1.5 font-medium text-foreground/85 hover:text-foreground hover:underline transition-colors whitespace-nowrap"
            >
              <PhoneCall className="w-3 h-3 text-accent shrink-0" />
              <span>Talk to a real person: (415) 530-1293</span>
            </a>
          </div>
        </div>

        <div className="mx-auto flex h-16 w-[var(--container)] items-center justify-between gap-2 sm:gap-4">
          
          {/* Brand Logo */}
          <a href="#" className="flex min-w-0 shrink-0 items-center gap-2">
            {logoSrc ? (
              <Media src={logoSrc} alt={brand} className="h-7 w-auto object-contain" />
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground font-mono text-[11px] font-bold">
                  AI
                </div>
                <span className="text-[15px] sm:text-[length:var(--text-body-lg)] font-medium tracking-tight text-foreground">
                  {brand}
                </span>
              </div>
            )}
          </a>

          {/* Nav Items */}
          {navItems.length > 0 && (
            <nav className="hidden items-center gap-3 min-[1200px]:flex">
              {navItems.map((item) => {
                const isReviewCards = item.href.endsWith("#nfc-cards");
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={
                      isReviewCards
                        ? "inline-flex items-center px-2.5 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent text-[13px] font-semibold hover:bg-accent/20 transition-colors whitespace-nowrap"
                        : "text-[13px] font-medium text-foreground/80 hover:text-foreground transition-colors whitespace-nowrap"
                    }
                  >
                    {item.name}
                  </a>
                );
              })}
            </nav>
          )}

          {/* Right Buttons */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Always-visible Review Cards shortcut on phones & tablets */}
            <a
              href="/#nfc-cards"
              className="min-[1200px]:hidden inline-flex items-center h-8 sm:h-9 px-2.5 sm:px-3 rounded-full bg-accent/10 border border-accent/25 text-accent text-[12px] sm:text-[13px] font-semibold hover:bg-accent/20 transition-colors whitespace-nowrap shrink-0"
            >
              Review Cards
            </a>

            {secondaryButton && (
              <a
                href={secondaryButton.href}
                target={secondaryButton.href.startsWith("http") ? "_blank" : undefined}
                rel={secondaryButton.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="btn-secondary hidden h-9 px-3 rounded-[var(--radius-button)] text-[13px] min-[1200px]:inline-flex"
              >
                <span>{secondaryButton.text}</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground ml-0.5" />
              </a>
            )}

            {primaryButton && (
              <a
                href={primaryButton.href}
                className="btn-primary hidden sm:inline-flex h-9 px-3.5 rounded-[var(--radius-button)] text-[13px]"
              >
                {primaryButton.text}
              </a>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen(!open)}
              className="btn-secondary relative flex size-9 sm:size-10 items-center justify-center rounded-[var(--radius-button)] min-[1200px]:hidden cursor-pointer shrink-0"
            >
              <div aria-hidden="true" className={`absolute h-0.5 w-4 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <div aria-hidden="true" className={`absolute h-0.5 w-4 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 min-[1200px]:hidden backdrop-blur-xs"
            />
            <motion.div
              key="panel"
              ref={panelRef}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-4 top-18 md:top-[6.5rem] z-50 min-[1200px]:hidden"
            >
              <div className="kit-card p-5 flex flex-col gap-2 shadow-2xl">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    onClick={() => setOpen(false)}
                    className="flex h-11 items-center justify-between border-b border-foreground/10 text-[length:var(--text-body)] font-medium text-foreground hover:text-accent transition-colors"
                  >
                    <span>{item.name}</span>
                    {item.href.startsWith("http") && <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />}
                  </a>
                ))}

                <div className="mt-3 flex flex-col gap-2 pt-2">
                  <a
                    href="tel:+16692794672"
                    onClick={() => setOpen(false)}
                    className="w-full py-2.5 px-4 rounded-[var(--radius-button)] bg-accent/10 border border-accent/20 text-accent font-medium text-[length:var(--text-small)] flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call AI demo: (669) 279-4672</span>
                  </a>

                  <a
                    href="tel:+14155301293"
                    onClick={() => setOpen(false)}
                    className="w-full py-2.5 px-4 rounded-[var(--radius-button)] bg-foreground/5 border border-foreground/15 text-foreground font-medium text-[length:var(--text-small)] flex items-center justify-center gap-2 hover:bg-foreground/10 transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-accent" />
                    <span>Talk to a real person: (415) 530-1293</span>
                  </a>

                  {primaryButton && (
                    <a
                      href={primaryButton.href}
                      onClick={() => setOpen(false)}
                      className="btn-primary w-full h-11 rounded-[var(--radius-button)] text-[length:var(--text-small)]"
                    >
                      {primaryButton.text}
                    </a>
                  )}

                  {secondaryButton && (
                    <a
                      href={secondaryButton.href}
                      target={secondaryButton.href.startsWith("http") ? "_blank" : undefined}
                      rel={secondaryButton.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      onClick={() => setOpen(false)}
                      className="btn-secondary w-full h-11 rounded-[var(--radius-button)] text-[length:var(--text-small)]"
                    >
                      <span>{secondaryButton.text}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-muted-foreground ml-1" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
