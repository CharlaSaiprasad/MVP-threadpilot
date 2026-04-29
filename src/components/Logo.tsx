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
        width={140}
        height={36}
        className="h-10 w-auto max-w-[160px] object-contain object-left mix-blend-multiply dark:mix-blend-screen dark:invert"
      />
    </div>
  );
};
