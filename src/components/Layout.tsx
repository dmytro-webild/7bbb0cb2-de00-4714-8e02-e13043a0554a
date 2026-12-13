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
              name: "AI Receptionist",
              href: "#ai-receptionist"
            },
            {
              name: "How It Works",
              href: "#process"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Industries",
              href: "#industries"
            },
            {
              name: "Other Services",
              href: "#other-services"
            },
            {
              name: "Customer Dashboard",
              href: "https://tapline-pro.vercel.app"
            },
            {
              name: "Request a Demo",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Request a Demo",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Customer Dashboard",
            href: "https://tapline-pro.vercel.app"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="tapline.services"
          description="Tapline helps local service businesses nationwide across the United States answer customer inquiries, capture leads, and request appointments with AI receptionist solutions."
          subscribe={{
            placeholder: "support@tapline.services",
            button: "Request a Demo"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "AI Receptionist",
                  href: "#ai-receptionist"
                },
                {
                  text: "How It Works",
                  href: "#process"
                },
                {
                  text: "Pricing",
                  href: "#pricing"
                },
                {
                  text: "Industries",
                  href: "#industries"
                },
                {
                  text: "Other Services",
                  href: "#other-services"
                },
                {
                  text: "Customer Dashboard",
                  href: "https://tapline-pro.vercel.app"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Proposed Plans",
              links: [
                {
                  text: "Starter Plan ($199/mo)",
                  href: "#pricing"
                },
                {
                  text: "Growth Plan ($349/mo)",
                  href: "#pricing"
                },
                {
                  text: "Pro Plan ($499/mo)",
                  href: "#pricing"
                },
                {
                  text: "Request a Demo",
                  href: "#contact"
                },
                {
                  text: "Pilot Disclosure",
                  href: "#ai-receptionist"
                }
              ]
            },
            {
              title: "Secondary Offers",
              links: [
                {
                  text: "Google NFC Card ($19.99)",
                  href: "#other-services"
                },
                {
                  text: "Tapline Pro ($9.99/mo)",
                  href: "https://tapline-pro.vercel.app"
                },
                {
                  text: "Website Hosting ($29.99/mo)",
                  href: "#other-services"
                },
                {
                  text: "Talk to a real person",
                  href: "tel:+14155301293"
                }
              ]
            },
            {
              title: "Legal & Support",
              links: [
                {
                  text: "Privacy inquiries",
                  href: "mailto:support@tapline.services"
                },
                {
                  text: "Service terms inquiries",
                  href: "mailto:support@tapline.services"
                },
                {
                  text: "support@tapline.services",
                  href: "mailto:support@tapline.services"
                },
                {
                  text: "(415) 530-1293",
                  href: "tel:+14155301293"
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
