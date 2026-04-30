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
        height={60}
        className="object-contain object-left block"
        style={{ height: "60px", width: "auto", maxWidth: "none" }}
      />
    </div>
  );
};
