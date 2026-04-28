import { CheckSquare, Sparkles, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-augmented-inbox.jpg";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pt-12 pb-24 md:pt-20 md:pb-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-gradient-hero" />

      <div className="container">
        {/* Eyebrow */}
        <div className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-brand/30 bg-card/80 px-4 py-1.5 text-xs font-medium text-foreground shadow-card backdrop-blur animate-fade-in">
          <Sparkles className="h-3.5 w-3.5 text-brand" />
          <span>Now in private beta · 2,400+ pilots cleared for takeoff</span>
        </div>

        {/* Headline */}
        <h1 className="mx-auto max-w-4xl text-center text-4xl font-bold leading-[1.05] tracking-tight text-balance text-foreground md:text-6xl lg:text-7xl animate-fade-in">
          Pilot your inbox at the
          <span className="relative mx-3 inline-block">
            <span className="relative z-10 bg-gradient-brand bg-clip-text text-transparent">
              speed of thought
            </span>
            <span className="absolute -inset-1 -z-0 rounded-lg bg-brand/10 blur-xl" />
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-muted-foreground text-balance md:text-xl animate-fade-in">
          ThreadPilot distills chaotic email chains into 3-bullet briefs, action
          checklists, and instant AI reply drafts. Reclaim hours from your inbox.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-in">
          <Button asChild variant="brand" size="xl">
            <Link to="/signup">
              Start free <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outlineBrand" size="xl">
            <a href="#how">See how it works</a>
          </Button>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          No credit card · Works with Gmail & Outlook · 14-day Pro trial
        </p>

        {/* Hero visual: Augmented Inbox */}
        <div className="relative mx-auto mt-16 max-w-6xl">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-elegant animate-snap-in">
            <img
              src={heroImage}
              alt="ThreadPilot Flight Brief sidebar snapping onto a Gmail inbox, showing summary bullets and action items"
              width={1600}
              height={1100}
              className="h-auto w-full"
            />
          </div>

          {/* Floating chips */}
          <div
            className="absolute -left-4 top-1/4 hidden rounded-xl border border-border bg-card px-4 py-3 shadow-card md:flex md:items-center md:gap-2 animate-float"
            style={{ animationDelay: "0.3s" }}
          >
            <CheckSquare className="h-4 w-4 text-brand" />
            <span className="text-sm font-medium">Action mapped</span>
          </div>
          <div
            className="absolute -right-4 bottom-1/4 hidden rounded-xl border border-border bg-card px-4 py-3 shadow-card md:flex md:items-center md:gap-2 animate-float"
            style={{ animationDelay: "0.9s" }}
          >
            <span className="text-xs font-mono text-muted-foreground">saved</span>
            <span className="text-sm font-bold text-brand">2h 14m</span>
          </div>
        </div>

        {/* Logos / chaos vs clarity */}
        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card/60 p-6">
            <div className="mb-3 text-xs font-mono uppercase tracking-wider text-destructive">Before · Chaos</div>
            <div className="space-y-1.5 font-mono text-xs text-muted-foreground">
              <div>{"> Re: Re: Re: Q3 launch sync (47 messages)"}</div>
              <div>{"> Fwd: looping in legal — pls confirm"}</div>
              <div>{"> Re: Re: scope creep? thoughts?"}</div>
              <div>{"> [URGENT] approval needed by EOD"}</div>
              <div className="text-destructive">{"⏱  43 min reading. 0 actions clear."}</div>
            </div>
          </div>
          <div className="rounded-xl border border-brand/40 bg-card p-6 shadow-card">
            <div className="mb-3 text-xs font-mono uppercase tracking-wider text-brand">After · Clarity</div>
            <div className="space-y-1.5 text-sm">
              <div>• Legal flagged 2 risks; needs your sign-off</div>
              <div>• Launch moved to Oct 14 (was Oct 7)</div>
              <div>• Sara owns final QA; you own go/no-go call</div>
              <div className="pt-2 font-mono text-xs text-brand">⏱  27 sec. 3 actions ready.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
