const steps = [
  {
    n: "01",
    title: "Open any thread",
    desc: "ThreadPilot detects your active conversation and quietly snaps the sidebar into place.",
  },
  {
    n: "02",
    title: "Read the Flight Brief",
    desc: "Three bullets. The Ask. The deadline. The owner. Everything else is noise.",
  },
  {
    n: "03",
    title: "Pick a Flight Path",
    desc: "Confirm, Request Info, or Decline—drafted in your tone, ready to send in one click.",
  },
];

export const HowItWorksSection = () => (
  <section id="how" className="py-24 md:py-32">
    <div className="container">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-4 inline-block rounded-full border border-border bg-card px-3 py-1 text-xs font-mono uppercase tracking-wider text-brand">
          Pre-flight checklist
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
          From open to sent in under 60 seconds.
        </h2>
      </div>

      <div className="relative mt-16 grid gap-8 md:grid-cols-3">
        <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent md:block" />
        {steps.map((s) => (
          <div key={s.n} className="relative rounded-2xl border border-border bg-card p-8 shadow-card">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-background font-mono text-sm font-bold text-brand ring-1 ring-brand/40 ring-offset-4 ring-offset-card">
              {s.n}
            </div>
            <h3 className="mb-2 text-xl font-semibold">{s.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
