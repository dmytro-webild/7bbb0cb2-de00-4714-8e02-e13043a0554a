import { useEffect } from "react";
import StrandField from "@/components/kit/StrandField";
import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import GoogleNfcReviewCards from "@/components/sections/features/GoogleNfcReviewCards";
import CustomWebsites from "@/components/sections/features/CustomWebsites";
import ProcessFluidSteps from "@/components/sections/features/ProcessFluidSteps";
import AiReceptionistPilot from "@/components/sections/features/AiReceptionistPilot";
import IntegrationsTileGrid from "@/components/sections/features/IntegrationsTileGrid";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import OtherServices from "@/components/sections/about/OtherServices";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";
import { updateRouteMetadata, HOME_ROUTE_META } from "@/utils/meta";

export default function HomePage() {
  useEffect(() => {
    updateRouteMetadata(HOME_ROUTE_META);
  }, []);

  return (
    <div className="relative isolate bg-background text-foreground min-h-screen overflow-x-clip">
      <StrandField />

      {/* Featured Google Review Cards Section */}
      <div
        data-webild-section="GoogleNfcReviewCards"
        data-webild-section-id="GoogleNfcReviewCards-1"
        data-section="nfc-cards"
      >
        <GoogleNfcReviewCards />
      </div>

      {/* Hero Section */}
      <div
        id="hero"
        data-webild-section="HeroFluidDashboard"
        data-webild-section-id="HeroFluidDashboard-1"
        data-section="hero"
      >
        <HeroFluidDashboard
          tag="LIVE DEMO AVAILABLE • PROPOSED PILOT CAPABILITIES"
          title="Your next customer is calling. Make sure someone answers."
          description="TapLine provides 24/7 AI receptionists for US small businesses. Our AI receptionist answers inbound calls, handles routine FAQs, and captures consented caller details for team follow-up. Live 15-minute demo scheduling is available; custom client calendar integration requires individual scoping."
          primaryButton={{
            text: "Call the live demo",
            href: "tel:+16692794672",
          }}
          secondaryButton={{
            text: "See plans",
            href: "#pricing",
          }}
        />
      </div>

      {/* Custom Websites Section */}
      <div
        data-webild-section="CustomWebsites"
        data-webild-section-id="CustomWebsites-1"
        data-section="custom-websites"
      >
        <CustomWebsites />
      </div>

      {/* How It Works / Onboarding Process Section */}
      <div
        id="process"
        data-webild-section="ProcessFluidSteps"
        data-webild-section-id="ProcessFluidSteps-1"
        data-section="process"
      >
        <ProcessFluidSteps />
      </div>

      {/* AI Receptionist Capabilities / Pilot Section */}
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

      {/* Target Industries Section */}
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

      {/* Pricing Tiers Section */}
      <div
        id="pricing"
        data-webild-section="PricingFluidPlans"
        data-webild-section-id="PricingFluidPlans-1"
        data-section="pricing"
      >
        <PricingFluidPlans />
      </div>

      {/* Secondary NFC & Website Services Section */}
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

      {/* FAQ Section */}
      <div
        id="faq"
        data-webild-section="FaqStickyAccordion"
        data-webild-section-id="FaqStickyAccordion-1"
        data-section="faq"
      >
        <FaqStickyAccordion />
      </div>

      {/* Contact & Demo Request Form Section */}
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
