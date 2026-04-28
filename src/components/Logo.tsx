import { Plane } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export const Logo = ({ className, showWordmark = true }: LogoProps) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand shadow-glow">
        <Plane className="h-4 w-4 -rotate-45 text-brand-foreground" strokeWidth={2.5} />
      </div>
      {showWordmark && (
        <span className="text-lg font-bold tracking-tight text-foreground">
          Thread<span className="text-brand">Pilot</span>
        </span>
      )}
    </div>
  );
};
