import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Clock, Layers, ListChecks, Settings, Mail, ArrowUpRight, Users } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { FlightBriefSidebar } from "@/components/FlightBriefSidebar";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

type Signup = {
  id: string;
  name: string;
  email: string;
  created_at: string;
};

const tones = ["Professional", "Casual", "Direct"] as const;
type Tone = typeof tones[number];

const recentThreads = [
  { subject: "Re: Q3 launch sync", from: "maya@acme.co", time: "2m ago", saved: "14m" },
  { subject: "Renewal countersign — DPA", from: "legal@acme.co", time: "1h ago", saved: "22m" },
  { subject: "Roadmap alignment", from: "ceo@startup.io", time: "Yesterday", saved: "9m" },
  { subject: "Vendor onboarding next steps", from: "ops@partner.co", time: "2d ago", saved: "31m" },
];

const masterActions = [
  { label: "Send countersigned DPA to procurement", thread: "Renewal countersign", due: "Thu" },
  { label: "Forward SOC 2 Type II report to Maya", thread: "Q3 launch sync", due: "Tue" },
  { label: "Draft 1-pager for board on roadmap", thread: "Roadmap alignment", due: "Mon" },
  { label: "Reply with revised pricing tier", thread: "Vendor onboarding", due: "Fri" },
];

const Stat = ({ icon: Icon, label, value, sub }: any) => (
  <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
    <div className="flex items-center justify-between">
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <Icon className="h-4 w-4 text-brand" />
    </div>
    <div className="mt-3 text-3xl font-bold tracking-tight">{value}</div>
    <div className="mt-1 text-xs text-muted-foreground">{sub}</div>
  </div>
);

const Dashboard = () => {
  const [tone, setTone] = useState<Tone>("Professional");
  const [signups, setSignups] = useState<Signup[]>([]);
  const [loadingSignups, setLoadingSignups] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from("signups")
        .select("id, name, email, created_at")
        .order("created_at", { ascending: false });
      if (!error && data) setSignups(data as Signup[]);
      setLoadingSignups(false);
    };
    load();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/"><Logo /></Link>
            <span className="hidden text-xs font-mono uppercase tracking-wider text-muted-foreground md:inline">
              Command Center
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/admin">
              <Button variant="ghost" size="sm">
                <Users className="h-4 w-4" /> Admin
              </Button>
            </Link>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" /> Settings
            </Button>
            <div className="h-8 w-8 rounded-full bg-gradient-brand text-center font-bold leading-8 text-brand-foreground">
              A
            </div>
          </div>
        </div>
      </header>

      <main className="container py-8">
        {/* Greeting */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Good morning, Amelia.</h1>
          <p className="mt-1 text-muted-foreground">Here's your inbox velocity for the week.</p>
        </div>

        {/* Velocity stats */}
        <section className="mb-10 grid gap-4 md:grid-cols-4">
          <Stat icon={Clock} label="Time saved" value="6h 42m" sub="↑ 18% vs last week" />
          <Stat icon={Layers} label="Threads piloted" value="84" sub="↑ 12 this week" />
          <Stat icon={ListChecks} label="Actions completed" value="127" sub="of 142 mapped" />
          <Stat icon={Mail} label="Avg. reply time" value="3m 12s" sub="↓ from 9m 04s" />
        </section>

        <div className="grid gap-8 lg:grid-cols-[1fr,400px]">
          <div className="space-y-8">
            {/* Tone of voice */}
            <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Tone of voice</h2>
                  <p className="text-sm text-muted-foreground">
                    Default tone applied to Flight Path drafts.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {tones.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={cn(
                      "rounded-xl border px-4 py-3 text-sm font-medium transition-smooth",
                      tone === t
                        ? "border-brand bg-brand/10 text-foreground shadow-card"
                        : "border-border bg-background text-muted-foreground hover:border-brand/40 hover:text-foreground"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </section>

            {/* Recent threads */}
            <section className="rounded-2xl border border-border bg-card shadow-card">
              <div className="flex items-center justify-between border-b border-border p-6">
                <div>
                  <h2 className="text-lg font-semibold">Recent threads</h2>
                  <p className="text-sm text-muted-foreground">Briefs you've reviewed in the last 48 hours.</p>
                </div>
                <Button variant="ghost" size="sm">View all <ArrowUpRight className="h-3.5 w-3.5" /></Button>
              </div>
              <ul className="divide-y divide-border">
                {recentThreads.map((t) => (
                  <li key={t.subject} className="flex items-center justify-between p-4 transition-smooth hover:bg-muted/40">
                    <div>
                      <div className="font-medium">{t.subject}</div>
                      <div className="text-xs text-muted-foreground">{t.from} · {t.time}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-sm font-bold text-brand">+{t.saved}</div>
                      <div className="text-xs text-muted-foreground">saved</div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Master action list */}
            <section className="rounded-2xl border border-border bg-card shadow-card">
              <div className="flex items-center justify-between border-b border-border p-6">
                <div>
                  <h2 className="text-lg font-semibold">Master Action List</h2>
                  <p className="text-sm text-muted-foreground">Every commitment, mapped from every thread.</p>
                </div>
                <Button variant="brand" size="sm">Add action</Button>
              </div>
              <ul className="divide-y divide-border">
                {masterActions.map((a) => (
                  <li key={a.label} className="flex items-center gap-3 p-4">
                    <input type="checkbox" className="h-4 w-4 accent-brand" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">{a.label}</div>
                      <div className="text-xs text-muted-foreground">From: {a.thread}</div>
                    </div>
                    <span className="rounded-full bg-muted px-2 py-1 text-xs font-mono">{a.due}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Live Flight Brief preview */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="mb-3 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-brand" />
              Live preview · active thread
            </div>
            <FlightBriefSidebar />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
