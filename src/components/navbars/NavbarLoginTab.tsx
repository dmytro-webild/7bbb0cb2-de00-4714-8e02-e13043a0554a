"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
  { name: "Process", href: "#process" },
  { name: "Pilot", href: "#pilot" },
  { name: "Industries", href: "#industries" },
  { name: "Plans", href: "#pricing" },
  { name: "Secondary Offers", href: "#offers" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export default function NavbarLoginTab({
  brand = "Tapline",
  logoSrc,
  navItems = DEFAULT_NAV,
  primaryButton = { text: "Request demo", href: "#contact" },
  secondaryButton = { text: "Pro Dashboard", href: "https://tapline-pro.vercel.app" },
  menuText = "Menu",
  closeText = "Close",
}: NavbarLoginTabProps) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useMenuDialog(open, panelRef, () => setOpen(false));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 p-[var(--gutter)]">
        <div className="mx-auto flex h-[3.25rem] w-[var(--container)] items-center justify-between rounded-[var(--radius-button)] border border-border bg-background/80 px-4 backdrop-blur-md">
          <a href="#" className="flex items-center gap-3">
            {logoSrc ? (
              <Media src={logoSrc} alt={brand} className="h-6 w-auto object-contain" />
            ) : (
              <span className="font-sans text-[length:var(--text-body-lg)] font-bold tracking-[-0.03em] text-foreground">
                {brand}
              </span>
            )}
          </a>

          {navItems.length > 0 && (
            <nav className="hidden items-center gap-3.5 min-[1500px]:flex">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="font-mono text-[12px] min-[1500px]:text-[13px] font-semibold uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-3">
            {secondaryButton && (
              <a
                href={secondaryButton.href}
                target={secondaryButton.href.startsWith("http") ? "_blank" : undefined}
                rel={secondaryButton.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="btn-secondary hidden min-[1500px]:inline-flex whitespace-nowrap"
              >
                <span className="btn-label">{secondaryButton.text}</span>
              </a>
            )}
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary hidden sm:inline-flex whitespace-nowrap">
                <span className="btn-label">{primaryButton.text}</span>
              </a>
            )}

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(!open)}
              className="btn-secondary min-[1500px]:hidden flex items-center"
              aria-expanded={open}
              aria-label="Toggle menu"
            >
              <span className="btn-label">{open ? closeText : menuText}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-[var(--gutter)] top-[calc(3.25rem+2*var(--gutter))] z-40 flex flex-col gap-3.5 rounded-[var(--radius-card)] border border-border bg-background/95 p-6 backdrop-blur-xl min-[1500px]:hidden max-h-[calc(100vh-5rem)] overflow-y-auto shadow-2xl"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                onClick={() => setOpen(false)}
                className="font-mono text-[length:var(--text-body)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground hover:text-primary transition-colors py-1"
              >
                {item.name}
              </a>
            ))}

            <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
              {primaryButton && (
                <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary w-full text-center justify-center">
                  <span className="btn-label">{primaryButton.text}</span>
                </a>
              )}
              {secondaryButton && (
                <a
                  href={secondaryButton.href}
                  target={secondaryButton.href.startsWith("http") ? "_blank" : undefined}
                  rel={secondaryButton.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="btn-secondary w-full text-center justify-center"
                >
                  <span className="btn-label">{secondaryButton.text}</span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
