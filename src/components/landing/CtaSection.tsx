import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

export const CtaSection = () => (
  <section className="py-24 md:py-32">
    <div className="container">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-dark p-10 text-center shadow-elegant md:p-20">
        <div className="absolute inset-0 -z-0 bg-gradient-hero opacity-60" />
        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance text-warm md:text-5xl" style={{ color: "hsl(var(--warm-white))" }}>
            Your inbox is the cockpit. Take the controls.
          </h2>
          <p className="mt-4 text-lg" style={{ color: "hsl(var(--warm-white) / 0.75)" }}>
            Join 2,400+ pilots who turned thread fatigue into a 6-hour weekly dividend.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="brand" size="xl">
              <Link to="/signup">
                Start free <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="ghost" className="text-warm hover:bg-white/10" style={{ color: "hsl(var(--warm-white))" }}>
              <Link to="/login">I already have an account</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);
