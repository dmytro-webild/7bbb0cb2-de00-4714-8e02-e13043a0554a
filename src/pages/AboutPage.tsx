import { useEffect } from "react";
import { Phone, PhoneCall, Mail, ArrowLeft, Sliders, MessageSquareText, MapPin, AlertCircle, CheckCircle2 } from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import StrandField from "@/components/kit/StrandField";

export default function AboutPage() {
  useEffect(() => {
    // Page metadata setup for /about
    document.title = "About TapLine | AI Receptionists for Small Businesses";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Learn how TapLine provides 24/7 AI receptionists for small businesses across the United States to answer routine questions, collect caller callback details, and keep staff focused on work."
    );

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", "https://www.tapline.services/about");

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute("content", "https://www.tapline.services/about");

    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute("content", "About TapLine | AI Receptionists for Small Businesses");

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement("meta");
      ogDesc.setAttribute("property", "og:description");
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute(
      "content",
      "Learn how TapLine provides 24/7 AI receptionists for small businesses across the United States to answer routine questions, collect caller callback details, and keep staff focused on work."
    );

    // Inject AboutPage JSON-LD referencing Organization
    const scriptId = "json-ld-about-page";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }

    const schemaData = {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": "https://www.tapline.services/about/#webpage",
      "url": "https://www.tapline.services/about",
      "name": "About TapLine | AI Receptionists for Small Businesses",
      "description":
        "Learn how TapLine provides 24/7 AI receptionists for small businesses across the United States to answer routine questions, collect caller callback details, and keep staff focused on work.",
      "isPartOf": {
        "@type": "WebSite",
        "name": "TapLine",
        "url": "https://www.tapline.services/"
      },
      "about": {
        "@id": "https://www.tapline.services/#organization"
      },
      "mainEntity": {
        "@id": "https://www.tapline.services/#organization"
      }
    };

    script.textContent = JSON.stringify(schemaData, null, 2);

    window.scrollTo(0, 0);

    return () => {
      // Revert title when unmounting if needed
      document.title = "TapLine | AI Receptionist for Small Businesses";
      if (script && script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="relative isolate bg-background text-foreground min-h-screen overflow-x-clip pt-24 pb-[var(--section-space)]">
      <StrandField />

      <div className="mx-auto w-[var(--container)] px-4 sm:px-6">
        
        {/* Navigation & Back to Home */}
        <AppearOnScroll variant="fade" delay={0}>
          <div className="mb-6">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-accent hover:underline transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </a>
          </div>
        </AppearOnScroll>

        {/* Hero Section */}
        <section aria-labelledby="about-heading" className="mb-12">
          <AppearOnScroll variant="fade" delay={0.05}>
            <div className="kit-chip inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] uppercase">
                ABOUT TAPLINE • US NATIONWIDE
              </span>
            </div>

            <h1
              id="about-heading"
              className="text-[length:var(--text-display)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] text-foreground mb-6"
            >
              About TapLine
            </h1>

            <p className="text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground max-w-3xl mb-8">
              TapLine helps small businesses across the United States answer calls while their teams are working. Our AI receptionist answers routine questions and collects caller details with permission so staff can follow up.
            </p>
          </AppearOnScroll>

          {/* Quick Contact & Direct Phone Card */}
          <AppearOnScroll variant="fade" delay={0.1}>
            <div className="kit-card p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block">
                    Live Call Demo Line
                  </span>
                  <a
                    href="tel:+16692794672"
                    className="text-[length:var(--text-body)] font-medium text-foreground hover:text-accent transition-colors"
                  >
                    Call AI demo: (669) 279-4672
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block">
                    Direct Phone Line
                  </span>
                  <a
                    href="tel:+14155301293"
                    className="text-[length:var(--text-body)] font-medium text-foreground hover:text-accent transition-colors"
                  >
                    Talk to a real person: (415) 530-1293
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block">
                    Support Email
                  </span>
                  <a
                    href="mailto:support@tapline.services"
                    className="text-[length:var(--text-body)] font-medium text-foreground hover:text-accent transition-colors"
                  >
                    support@tapline.services
                  </a>
                </div>
              </div>

            </div>
          </AppearOnScroll>
        </section>

        {/* Section 1: What your team controls */}
        <section aria-labelledby="controls-heading" className="mb-16">
          <AppearOnScroll variant="fade" delay={0.15}>
            <div className="flex items-center gap-2 mb-3">
              <Sliders className="w-5 h-5 text-accent shrink-0" />
              <h2
                id="controls-heading"
                className="text-[length:var(--text-h2)] font-medium text-foreground tracking-tight"
              >
                What your team controls
              </h2>
            </div>

            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed max-w-3xl mb-8">
              During setup, you decide when calls should forward, which business facts to share, and what information your team needs for a callback.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="kit-card p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[length:var(--text-label)] font-mono text-accent uppercase mb-2 block">
                    01 • FORWARDING RULES
                  </span>
                  <h3 className="text-[length:var(--text-h3)] font-medium text-foreground mb-3">
                    When Calls Forward
                  </h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                    Set call forwarding triggers based on your schedule—whether operating 24/7, enabling after-hours forwarding, or routing overflow calls when line is busy.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-foreground/10 text-[11px] text-muted-foreground">
                  Works with major US carriers (AT&T, Verizon, T-Mobile).
                </div>
              </div>

              <div className="kit-card p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[length:var(--text-label)] font-mono text-accent uppercase mb-2 block">
                    02 • KNOWLEDGE BASE
                  </span>
                  <h3 className="text-[length:var(--text-h3)] font-medium text-foreground mb-3">
                    Business Facts to Share
                  </h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                    Provide exact answers for operating hours, service coverage areas, address directions, and general pricing guidance so callers get accurate information.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-foreground/10 text-[11px] text-muted-foreground">
                  Updated anytime via support intake configuration.
                </div>
              </div>

              <div className="kit-card p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[length:var(--text-label)] font-mono text-accent uppercase mb-2 block">
                    03 • INTAKE REQUIREMENTS
                  </span>
                  <h3 className="text-[length:var(--text-h3)] font-medium text-foreground mb-3">
                    Callback Details Needed
                  </h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                    Specify exact questions to ask callers (e.g. equipment type, issue description, preferred time windows) so staff get actionable records.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-foreground/10 text-[11px] text-muted-foreground">
                  Collected with explicit caller consent.
                </div>
              </div>

            </div>
          </AppearOnScroll>
        </section>

        {/* Section 2: What a callback looks like */}
        <section aria-labelledby="callback-heading" className="mb-16">
          <AppearOnScroll variant="fade" delay={0.2}>
            <div className="flex items-center gap-2 mb-3">
              <MessageSquareText className="w-5 h-5 text-accent shrink-0" />
              <h2
                id="callback-heading"
                className="text-[length:var(--text-h2)] font-medium text-foreground tracking-tight"
              >
                What a callback looks like
              </h2>
            </div>

            <div className="mb-6 flex items-center gap-2">
              <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-[11px] font-mono font-medium px-2.5 py-1 rounded-md uppercase tracking-wider">
                ILLUSTRATIVE EXAMPLE
              </span>
              <span className="text-[length:var(--text-small)] text-muted-foreground">
                Example of caller intake summary delivered to business staff
              </span>
            </div>

            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed max-w-3xl mb-8">
              A caller in Campbell needs help with a refrigerator that stopped cooling. They’re available after 3 PM. With permission, the receptionist takes their name and callback number. The technician can then check availability. A callback request is not a confirmed booking.
            </p>

            {/* Illustrative Callback Card */}
            <div className="kit-card p-6 sm:p-8 max-w-3xl border-l-4 border-l-accent">
              <div className="flex items-center justify-between pb-4 border-b border-foreground/10 mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-xs font-mono font-medium uppercase text-foreground">
                    SAMPLE CALLBACK INTAKE RECORD
                  </span>
                </div>
                <span className="text-[11px] font-mono text-muted-foreground bg-foreground/5 px-2 py-0.5 rounded">
                  Status: Pending Staff Review
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-[length:var(--text-small)]">
                <div>
                  <span className="text-[11px] font-mono text-muted-foreground uppercase block mb-1">
                    Caller Location
                  </span>
                  <span className="font-medium text-foreground">Campbell, CA</span>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-muted-foreground uppercase block mb-1">
                    Service Needed
                  </span>
                  <span className="font-medium text-foreground">Refrigerator stopped cooling</span>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-muted-foreground uppercase block mb-1">
                    Caller Availability
                  </span>
                  <span className="font-medium text-foreground">Available after 3 PM</span>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-muted-foreground uppercase block mb-1">
                    Consented Contact Info
                  </span>
                  <span className="font-medium text-foreground">Name & Callback Number Recorded</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-foreground/5 border border-foreground/10 flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Important Note:</strong> A callback request is not a confirmed booking. The technician can check schedule availability before returning the call to confirm an appointment slot.
                </span>
              </div>
            </div>
          </AppearOnScroll>
        </section>

        {/* Section 3: Where we work */}
        <section aria-labelledby="coverage-heading" className="mb-16">
          <AppearOnScroll variant="fade" delay={0.25}>
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-5 h-5 text-accent shrink-0" />
              <h2
                id="coverage-heading"
                className="text-[length:var(--text-h2)] font-medium text-foreground tracking-tight"
              >
                Where we work
              </h2>
            </div>

            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed max-w-3xl mb-8">
              AI receptionist services are available nationwide in the US. We also build websites and visit businesses across the San Francisco Bay Area for NFC review cards.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="kit-card p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-medium text-foreground">
                    Nationwide US Coverage
                  </h3>
                </div>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed mb-4">
                  Our 24/7 AI receptionist phone answering solution operates across all 50 US states. Any US business with standard carrier call forwarding can activate TapLine.
                </p>
                <div className="flex flex-wrap gap-2 text-[11px] font-mono text-muted-foreground">
                  <span className="bg-foreground/5 px-2.5 py-1 rounded border border-foreground/10">All 50 US States</span>
                  <span className="bg-foreground/5 px-2.5 py-1 rounded border border-foreground/10">24/7 Call Handling</span>
                  <span className="bg-foreground/5 px-2.5 py-1 rounded border border-foreground/10">US Phone Lines</span>
                </div>
              </div>

              <div className="kit-card p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-medium text-foreground">
                    San Francisco Bay Area & Additional Services
                  </h3>
                </div>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed mb-4">
                  In addition to AI receptionist services, we build custom business websites and physically visit local merchants across the San Francisco Bay Area (not only South Bay cities like Campbell, San Jose, Santa Clara, Sunnyvale, Cupertino, Saratoga, and Los Gatos) for Google NFC review card setups.
                </p>
                <div className="flex flex-wrap gap-2 text-[11px] font-mono text-muted-foreground">
                  <span className="bg-foreground/5 px-2.5 py-1 rounded border border-foreground/10">Bay Area In-Person Visits</span>
                  <span className="bg-foreground/5 px-2.5 py-1 rounded border border-foreground/10">Google NFC Review Cards</span>
                  <span className="bg-foreground/5 px-2.5 py-1 rounded border border-foreground/10">Custom Business Websites</span>
                </div>
              </div>

            </div>
          </AppearOnScroll>
        </section>

        {/* Footer CTA Box */}
        <section aria-label="Contact & Call to Action">
          <AppearOnScroll variant="fade" delay={0.3}>
            <div className="kit-card p-8 bg-foreground text-background flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-[length:var(--text-h3)] font-medium text-background mb-2">
                  Ready to test TapLine for your business?
                </h3>
                <p className="text-[length:var(--text-small)] text-background/80 max-w-xl">
                  Call our live automated demo line anytime or speak with our team directly.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
                <a
                  href="tel:+16692794672"
                  className="btn-primary h-11 px-5 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium inline-flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call AI Demo: (669) 279-4672</span>
                </a>

                <a
                  href="tel:+14155301293"
                  className="btn-secondary h-11 px-5 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-background/10 text-background hover:bg-background/20 border-background/20"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Human Line: (415) 530-1293</span>
                </a>
              </div>
            </div>
          </AppearOnScroll>
        </section>

      </div>
    </div>
  );
}
