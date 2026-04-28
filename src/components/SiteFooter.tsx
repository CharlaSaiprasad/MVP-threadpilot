import { Link } from "react-router-dom";
import { Logo } from "./Logo";

export const SiteFooter = () => {
  const cols = [
    { title: "Product", links: [["Features", "/#features"], ["Pricing", "/#pricing"], ["Dashboard", "/dashboard"]] },
    { title: "Company", links: [["About", "/#"], ["Careers", "/#"], ["Contact", "/#"]] },
    { title: "Legal", links: [["Privacy", "/#"], ["Terms", "/#"], ["Security", "/#"]] },
  ];
  return (
    <footer className="border-t border-border bg-card">
      <div className="container grid gap-10 py-14 md:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">
            Pilot your inbox at the speed of thought. Turn chaos into clarity.
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <h3 className="mb-3 text-sm font-semibold text-foreground">{col.title}</h3>
            <ul className="space-y-2">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-sm text-muted-foreground transition-smooth hover:text-brand">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} ThreadPilot. All rights reserved.</span>
          <span className="font-mono">v1.0 · cleared for takeoff</span>
        </div>
      </div>
    </footer>
  );
};
