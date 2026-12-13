import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import Footer3Column from "@/components/sections/footer/Footer3Column";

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
        <Footer3Column brand="tapline.services" copyright="© 2026 tapline.services. All rights reserved." />
      </footer>
    </div>
  );
}
