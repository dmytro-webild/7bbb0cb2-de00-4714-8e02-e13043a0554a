import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="tapline.services"
          navItems={[
            {
              name: "NFC Cards",
              href: "#hero"
            },
            {
              name: "How it works",
              href: "#process"
            },
            {
              name: "Card styles",
              href: "#integrations"
            },
            {
              name: "AI Pilot",
              href: "#ai-receptionist"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Customer Dashboard",
              href: "https://tapline-pro.vercel.app"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Order NFC Card",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Call (415) 530-1293",
            href: "tel:4155301293"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="tapline.services"
          description="Custom Google NFC review cards for local shops in Saratoga, Los Gatos, and Campbell. Make it easier for customers to leave honest Google reviews with instant tap cards, plus custom local web design."
          subscribe={{
            placeholder: "hello@tapline.services",
            button: "Order NFC Card"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Google NFC Cards",
                  href: "#hero"
                },
                {
                  text: "How it works",
                  href: "#process"
                },
                {
                  text: "Card styles",
                  href: "#integrations"
                },
                {
                  text: "AI Receptionist Pilot",
                  href: "#ai-receptionist"
                },
                {
                  text: "About",
                  href: "#about"
                },
                {
                  text: "Pricing",
                  href: "#pricing"
                },
                {
                  text: "Customer Dashboard",
                  href: "https://tapline-pro.vercel.app"
                }
              ]
            },
            {
              title: "Products & Services",
              links: [
                {
                  text: "Google NFC Review Cards",
                  href: "#pricing"
                },
                {
                  text: "Tapline Pro Dashboard",
                  href: "https://tapline-pro.vercel.app"
                },
                {
                  text: "AI Receptionist Pilot",
                  href: "#ai-receptionist"
                },
                {
                  text: "NFC + Website Bundle",
                  href: "#pricing"
                },
                {
                  text: "Custom Local Web Design",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Service Areas",
              links: [
                {
                  text: "Saratoga, CA",
                  href: "#contact"
                },
                {
                  text: "Los Gatos, CA",
                  href: "#contact"
                },
                {
                  text: "Campbell, CA",
                  href: "#contact"
                },
                {
                  text: "Get in touch",
                  href: "mailto:hello@tapline.services"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy inquiries",
                  href: "mailto:hello@tapline.services"
                },
                {
                  text: "Service terms inquiries",
                  href: "mailto:hello@tapline.services"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                }
              ]
            }
          ]}
          socials={[]}
          copyright="© 2026 tapline.services. All rights reserved."
        />
      </footer>
    </div>
  );
}
