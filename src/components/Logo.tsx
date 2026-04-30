import logoSrc from "@/assets/threadpilot-logo.jpg";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** kept for API compatibility — uploaded logo already includes wordmark */
  showWordmark?: boolean;
}

export const Logo = ({ className }: LogoProps) => {
  return (
    <div className={cn("flex items-center", className)}>
      <img
        src={logoSrc}
        alt="ThreadPilot"
        width={192}
        height={48}
        className="h-12 w-auto max-w-[200px] object-contain object-left"
      />
    </div>
  );
};
