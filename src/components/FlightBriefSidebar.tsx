import { useState } from "react";
import { CheckSquare, Square, Sparkles, Send, Info, X, Plane, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FlightBriefSidebarProps {
  className?: string;
}

const briefBullets = [
  "Acme renewed for 18 months at $84k ARR; legal redlines accepted with carve-out on data residency.",
  "Kickoff blocked until DPA countersigned; Maya owns chase by Thu 5pm.",
  "Procurement asks for SOC 2 Type II by Q3; CS to coordinate with security.",
];

const initialActions = [
  { id: 1, label: "Send countersigned DPA to procurement", owner: "You", due: "Thu" },
  { id: 2, label: "Forward SOC 2 Type II report to Maya", owner: "You", due: "Tue" },
  { id: 3, label: "Confirm kickoff date once DPA lands", owner: "Maya", due: "Fri" },
];

const tones = ["Confirm", "Request Info", "Decline"] as const;

export const FlightBriefSidebar = ({ className }: FlightBriefSidebarProps) => {
  const [actions, setActions] = useState(initialActions);
  const [activeTone, setActiveTone] = useState<typeof tones[number]>("Confirm");

  const toggle = (id: number) =>
    setActions((a) => a.map((x) => (x.id === id ? { ...x, done: !(x as any).done } : x)));

  return (
    <aside
      className={cn(
        "flex h-full w-full max-w-sm flex-col rounded-2xl border border-border bg-card shadow-snap",
        className
      )}
      aria-label="Flight Brief"
    >
      {/* Header */}
      <div className="flex items-center justify-between rounded-t-2xl bg-gradient-brand px-4 py-3">
        <div className="flex items-center gap-2 text-brand-foreground">
          <Plane className="h-4 w-4 -rotate-45" strokeWidth={2.5} />
          <span className="text-sm font-bold tracking-tight">Flight Brief</span>
        </div>
        <button className="text-brand-foreground/70 hover:text-brand-foreground" aria-label="Close">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {/* Thread meta */}
        <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-mono">Acme · 47 messages · 12 days</span>
          <span className="rounded-full bg-brand/10 px-2 py-0.5 font-mono text-brand">live</span>
        </div>

        {/* Recursive summary */}
        <section className="mb-5">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Sparkles className="h-3 w-3 text-brand" /> 3-bullet brief
          </div>
          <ul className="space-y-2">
            {briefBullets.map((b, i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Action mapper */}
        <section className="mb-5">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Action map
            </div>
            <span className="text-xs text-muted-foreground">{actions.length} items</span>
          </div>
          <ul className="space-y-1.5">
            {actions.map((a) => {
              const done = (a as any).done;
              return (
                <li key={a.id}>
                  <button
                    onClick={() => toggle(a.id)}
                    className="flex w-full items-start gap-2 rounded-md p-2 text-left text-sm transition-smooth hover:bg-muted"
                  >
                    {done ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    )}
                    <span className="flex-1">
                      <span className={cn(done && "text-muted-foreground line-through")}>{a.label}</span>
                      <span className="mt-0.5 flex gap-2 text-xs text-muted-foreground">
                        <span>{a.owner}</span>·<span>{a.due}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Flight path templates */}
        <section>
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Flight path
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {tones.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTone(t)}
                className={cn(
                  "rounded-lg border px-2 py-2 text-xs font-medium transition-smooth",
                  activeTone === t
                    ? "border-brand bg-brand/10 text-foreground"
                    : "border-border text-muted-foreground hover:border-brand/50 hover:text-foreground"
                )}
              >
                {t === "Confirm" && <CheckSquare className="mx-auto mb-1 h-3.5 w-3.5" />}
                {t === "Request Info" && <Info className="mx-auto mb-1 h-3.5 w-3.5" />}
                {t === "Decline" && <X className="mx-auto mb-1 h-3.5 w-3.5" />}
                {t}
              </button>
            ))}
          </div>

          <div className="mt-3 rounded-lg border border-border bg-muted/40 p-3 text-sm leading-relaxed">
            {activeTone === "Confirm" &&
              "Hi Maya — confirmed. Countersigned DPA attached; we'll lock the kickoff for Friday and loop security on the SOC 2 Type II package this week."}
            {activeTone === "Request Info" &&
              "Hi Maya — before we countersign, can you confirm the data residency carve-out wording matches Section 4.2? Once aligned I'll send the executed DPA same-day."}
            {activeTone === "Decline" &&
              "Hi Maya — appreciate the redlines. We can't accept the indemnity cap as drafted. Proposing a counter under separate cover; happy to jump on a 15-min call."}
          </div>

          <Button variant="brand" className="mt-3 w-full">
            <Send className="h-4 w-4" /> Insert draft into reply
          </Button>
        </section>
      </div>

      <div className="flex items-center justify-between border-t border-border px-4 py-2 text-xs text-muted-foreground">
        <span className="font-mono">v1.0 · piloted by you</span>
        <button className="flex items-center gap-1 hover:text-brand">
          Settings <ChevronRight className="h-3 w-3" />
        </button>
      </div>
    </aside>
  );
};
