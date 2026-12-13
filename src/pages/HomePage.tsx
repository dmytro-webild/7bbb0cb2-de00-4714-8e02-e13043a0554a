import CssBackgroundDepth from "@/components/ui/CssBackgroundDepth";
import CssNfcCardVisual from "@/components/ui/CssNfcCardVisual";
import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import ProcessFluidSteps from "@/components/sections/features/ProcessFluidSteps";
import AiReceptionistPilot from "@/components/sections/features/AiReceptionistPilot";
import IntegrationsTileGrid from "@/components/sections/features/IntegrationsTileGrid";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import OtherServices from "@/components/sections/about/OtherServices";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <div className="relative isolate">
      <CssBackgroundDepth />

      {/* Ambient Decorative Visual Accent - strictly behind content (-z-10), non-interactive, hidden on tablet/mobile */}
      <div
        aria-hidden="true"
        className="absolute top-[12vh] right-[3vw] -z-10 hidden xl:block pointer-events-none select-none opacity-25 transition-opacity duration-500 max-w-[360px]"
      >
        <CssNfcCardVisual />
      </div>

      <div
        id="hero"
        data-webild-section="HeroFluidDashboard"
        data-webild-section-id="HeroFluidDashboard-1"
        data-section="hero"
      >
        <HeroFluidDashboard
          tag="AI Receptionist Pilot · tapline.services"
          title="Miss fewer calls. Win more customers."
          mutedTitle="Win more customers."
          description="Tapline helps local businesses capture inquiries with an AI receptionist tailored to their business."
          primaryButton={{
            text: "Request a free demo",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View call flow",
            href: "#process"
          }}
          variant="overview"
          dashboard={{
            appName: "Tapline AI Receptionist",
            menuLabel: "Navigation",
            navItems: [
              {
                label: "AI Call Flow",
                icon: "chat"
              },
              {
                label: "FAQ Responses",
                icon: "overview"
              },
              {
                label: "Missed Calls",
                icon: "bell"
              },
              {
                label: "Qualified Leads",
                icon: "users"
              },
              {
                label: "Human Review",
                icon: "mail"
              }
            ],
            activeIndex: 0,
            generalLabel: "System",
            generalItems: [
              {
                label: "Settings",
                icon: "settings"
              },
              {
                label: "Help & Pilot FAQ",
                icon: "help"
              }
            ],
            pageTitle: "Call Flow Overview",
            greeting: "Live AI Call Handling Demo",
            subline: "Sample metrics: missed calls saved, automated FAQ answers, and qualified callback requests. (Illustrative demo — sample numbers, not customer results)",
            stats: [
              {
                label: "Missed Calls Saved",
                value: "128",
                delta: "+34% saved",
                points: [12, 18, 24, 30, 42, 58, 84, 128]
              },
              {
                label: "Automated FAQ Responses",
                value: "412",
                delta: "Instant answers",
                points: [45, 80, 120, 180, 240, 310, 360, 412]
              },
              {
                label: "Qualified Inquiries",
                value: "86",
                delta: "Ready for staff",
                points: [8, 14, 22, 35, 48, 62, 74, 86]
              },
              {
                label: "Human Review Requests",
                value: "32",
                delta: "Pending callback",
                points: [2, 5, 9, 14, 18, 24, 28, 32]
              }
            ],
            chart: {
              title: "Weekly Handled Inquiries",
              legend: ["Handled Calls", "Target"],
              bars: [
                { label: "Mon", value: 45, target: 40 },
                { label: "Tue", value: 62, target: 50 },
                { label: "Wed", value: 78, target: 60 },
                { label: "Thu", value: 71, target: 60 },
                { label: "Fri", value: 95, target: 75 },
                { label: "Sat", value: 84, target: 70 }
              ]
            },
            table: {
              title: "Recent Handled Call Inquiries",
              columns: ["Customer Call / Service", "Flow & Status"],
              rows: [
                {
                  title: "HVAC Repair Inquiry",
                  meta: "Missed Call → FAQ Answered & Callback Captured",
                  value: "Qualified"
                },
                {
                  title: "Salon Booking Request",
                  meta: "After-Hours Call → Hours & Service Info Sent",
                  value: "Pending Review"
                },
                {
                  title: "Emergency Plumbing Call",
                  meta: "After-Hours Call → Emergency Details Collected",
                  value: "Human Review"
                },
                {
                  title: "Auto Repair Quote",
                  meta: "Inquiry → Service & Pricing FAQ Answered",
                  value: "Qualified"
                }
              ]
            },
            promo: {
              title: "AI Receptionist Pilot",
              text: "Testing customized AI phone receptionists for local shops in Saratoga, Los Gatos & Campbell.",
              progress: 0.85,
              button: {
                text: "Request a Demo",
                href: "#contact"
              }
            }
          }}
          introDelay={0.2}
        />
      </div>

      <div
        id="process"
        data-webild-section="ProcessFluidSteps"
        data-webild-section-id="ProcessFluidSteps-1"
        data-section="process"
      >
        <ProcessFluidSteps />
      </div>

      <div
        id="ai-receptionist"
        data-webild-section="AiReceptionistPilot"
        data-webild-section-id="AiReceptionistPilot-1"
        data-section="ai-receptionist"
        className="relative"
      >
        <span id="pilot" className="absolute -top-24" />
        <AiReceptionistPilot />
      </div>

      <div
        id="industries"
        data-webild-section="IntegrationsTileGrid"
        data-webild-section-id="IntegrationsTileGrid-1"
        data-section="industries"
        className="relative"
      >
        <span id="integrations" className="absolute -top-24" />
        <IntegrationsTileGrid />
      </div>

      <div
        id="pricing"
        data-webild-section="PricingFluidPlans"
        data-webild-section-id="PricingFluidPlans-1"
        data-section="pricing"
      >
        <PricingFluidPlans />
      </div>

      <div
        id="other-services"
        data-webild-section="OtherServices"
        data-webild-section-id="OtherServices-1"
        data-section="other-services"
        className="relative"
      >
        <span id="offers" className="absolute -top-24" />
        <span id="about" className="absolute -top-24" />
        <OtherServices />
      </div>

      <div
        id="faq"
        data-webild-section="FaqStickyAccordion"
        data-webild-section-id="FaqStickyAccordion-1"
        data-section="faq"
      >
        <FaqStickyAccordion />
      </div>

      <div
        id="contact"
        data-webild-section="ContactFluidForm"
        data-webild-section-id="ContactFluidForm-1"
        data-section="contact"
      >
        <ContactFluidForm />
      </div>
    </div>
  );
}
