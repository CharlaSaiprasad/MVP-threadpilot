import { FileText, ListChecks, Send, Gauge, Lock, Zap } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "The Flight Brief",
    desc: "A sidebar that distills any thread into a 3-bullet recursive summary—context, decisions, and what changed.",
    accent: true,
  },
  {
    icon: ListChecks,
    title: "Action Mapper",
    desc: "Auto-extracts The Ask, deadlines, and owners. Every thread becomes a clean checklist with one click.",
  },
  {
    icon: Send,
    title: "Flight Path Templates",
    desc: "Three context-aware reply drafts—Confirm, Request Info, or Decline—generated in your tone of voice.",
  },
  {
    icon: Gauge,
    title: "Velocity Dashboard",
    desc: "Track Time Saved and Threads Piloted. See your inbox velocity climb week over week.",
  },
  {
    icon: Lock,
    title: "Private by design",
    desc: "Your threads never train any model. End-to-end encrypted in transit and at rest. SOC 2 in flight.",
  },
  {
    icon: Zap,
    title: "Works where you work",
    desc: "Native sidebar for Gmail and Outlook. No new app to learn—ThreadPilot lives next to your inbox.",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="border-t border-border bg-card/30 py-24 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-block rounded-full border border-border bg-background px-3 py-1 text-xs font-mono uppercase tracking-wider text-brand">
            Flight systems
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Every tool you need to land a thread.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance">
            Built for professionals who measure their day in inbox-zero, not unread counts.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className={`group relative overflow-hidden rounded-2xl border p-6 transition-smooth hover:-translate-y-1 hover:shadow-card ${
                f.accent
                  ? "border-brand/40 bg-card shadow-card"
                  : "border-border bg-card"
              }`}
            >
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-lg transition-smooth ${
                  f.accent
                    ? "bg-gradient-brand text-brand-foreground shadow-glow"
                    : "bg-muted text-foreground group-hover:bg-brand/10 group-hover:text-brand"
                }`}
              >
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
