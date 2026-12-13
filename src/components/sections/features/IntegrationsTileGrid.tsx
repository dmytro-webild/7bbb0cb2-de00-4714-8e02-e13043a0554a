import { Home, Wrench, Building, Car, Scissors, Zap, Leaf, Shield } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

type Industry = {
  name: string;
  description: string;
  icon: typeof Home;
  tag: string;
};

const INDUSTRIES: Industry[] = [
  {
    name: "Property Management",
    description: "Leasing, Maintenance, Tenant inquiries",
    icon: Building,
    tag: "Real Estate & Leasing",
  },
  {
    name: "HVAC & Plumbing",
    description: "Emergency leaks, heating/AC repair, service inquiry calls",
    icon: Wrench,
    tag: "Trade Services",
  },
  {
    name: "Auto Repair & Towing",
    description: "Mechanic quotes, oil changes, vehicle drop-offs",
    icon: Car,
    tag: "Automotive",
  },
  {
    name: "Electricians & Lighting",
    description: "Electrical outages, panel upgrades, quote requests",
    icon: Zap,
    tag: "Trade Services",
  },
  {
    name: "Home Cleaning & Repair",
    description: "Handyman bookings, maid service estimates, scheduling",
    icon: Home,
    tag: "Residential",
  },
  {
    name: "Salons, Spas & Barbers",
    description: "Appointment inquiries, pricing, operating hours",
    icon: Scissors,
    tag: "Personal Care",
  },
  {
    name: "Landscaping & Tree Care",
    description: "Lawn maintenance, tree trimming, seasonal quotes",
    icon: Leaf,
    tag: "Outdoor Services",
  },
  {
    name: "Professional Contracting",
    description: "Roofing, remodeling, painting project inquiries",
    icon: Shield,
    tag: "Construction",
  },
];

type IntegrationsTileGridProps = {
  label?: string;
  title?: string;
  description?: string;
  className?: string;
};

export default function IntegrationsTileGrid({
  label = "INDUSTRIES SERVED",
  title = "AI Call Workflows Built for Your Industry",
  description = "Tailored call flows, inquiry routing, and FAQ handling pre-configured for local service providers.",
  className = "",
}: IntegrationsTileGridProps) {
  return (
    <section
      id="industries"
      aria-label="Target Industries"
      className={`py-[var(--section-space)] ${className}`}
    >
      <div id="integrations" aria-hidden="true" className="sr-only" />

      <div className="mx-auto w-[var(--container)]">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-12">
          {label && (
            <div className="flex items-center gap-2 mb-3">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
                {label}
              </p>
            </div>
          )}
          <TwoToneSweepTitle
            title={title}
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium mb-4"
          />
          {description && (
            <p className="max-w-[36rem] text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Industry Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <AppearOnScroll key={item.name} variant="fade" delay={idx * 0.05} className="h-full">
                <div className="kit-card flex h-full flex-col justify-between p-6 group hover:border-foreground/20 transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[length:var(--text-small)] font-mono text-muted-foreground font-medium">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-[length:var(--text-h3)] font-medium text-foreground mb-1.5">
                      {item.name}
                    </h3>

                    <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-foreground/10 flex items-center justify-between text-[length:var(--text-small)] font-normal text-muted-foreground">
                    <span>{item.tag}</span>
                    <span className="text-accent font-medium group-hover:underline">
                      View workflow &rarr;
                    </span>
                  </div>
                </div>
              </AppearOnScroll>
            );
          })}
        </div>

      </div>
    </section>
  );
}
