import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  footerText: ReactNode;
  children: ReactNode;
}

export const AuthLayout = ({ title, subtitle, footerText, children }: AuthLayoutProps) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />
      <div className="container flex min-h-screen flex-col items-center justify-center py-10">
        <Link to="/" className="mb-8" aria-label="Back to home">
          <Logo />
        </Link>

        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-elegant">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          {children}
        </div>

        <p className="mt-6 text-sm text-muted-foreground">{footerText}</p>
      </div>
    </div>
  );
};
