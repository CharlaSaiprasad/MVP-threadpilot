import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

const tiers = [
  {
    name: "Co-Pilot",
    price: "$0",
    cadence: "forever",
    desc: "For trying ThreadPilot on your busiest threads.",
    features: ["20 thread briefs / mo", "Action Mapper", "1 reply tone", "Email support"],
    cta: "Start free",
    variant: "outlineBrand" as const,
  },
  {
    name: "Pilot",
    price: "$18",
    cadence: "/ month",
    desc: "For professionals who live in their inbox.",
    features: [
      "Unlimited thread briefs",
      "All Flight Path templates",
      "3 custom reply tones",
      "Velocity Dashboard",
      "Gmail + Outlook sidebars",
    ],
    cta: "Start 14-day trial",
    variant: "brand" as const,
    popular: true,
  },
  {
    name: "Squadron",
    price: "$42",
    cadence: "/ seat / mo",
    desc: "For teams that ship faster together.",
    features: [
      "Everything in Pilot",
      "Shared action lists",
      "Team templates library",
      "Admin & SSO",
      "Priority support",
    ],
    cta: "Contact sales",
    variant: "outlineBrand" as const,
  },
];

export const PricingSection = () => (
  <section id="pricing" className="border-t border-border bg-card/30 py-24 md:py-32">
    <div className="container">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-4 inline-block rounded-full border border-border bg-background px-3 py-1 text-xs font-mono uppercase tracking-wider text-brand">
          Pricing
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
          Simple pricing. Serious time back.
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Pilots report saving 6.4 hours a week. Pricing reflects 1% of that.
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`relative flex flex-col rounded-2xl border p-8 transition-smooth ${
              t.popular
                ? "border-brand bg-card shadow-glow md:-translate-y-2"
                : "border-border bg-card hover:shadow-card"
            }`}
          >
            {t.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand px-3 py-1 text-xs font-bold text-brand-foreground">
                Most popular
              </div>
            )}
            <h3 className="text-lg font-semibold">{t.name}</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-bold tracking-tight">{t.price}</span>
              <span className="text-sm text-muted-foreground">{t.cadence}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>

            <ul className="mt-6 flex-1 space-y-3">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <Button asChild variant={t.variant} size="lg" className="mt-8 w-full">
              <Link to="/signup">{t.cta}</Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  </section>
);
