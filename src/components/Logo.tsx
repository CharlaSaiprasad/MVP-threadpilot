import logoSrc from "@/assets/threadpilot-logo.jpg";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export const Logo = ({ className }: LogoProps) => {
  return (
    <div className={cn("flex items-center", className)}>
      <img
        src={logoSrc}
        alt="ThreadPilot"
        decoding="async"
        style={{
          height: "72px",
          width: "auto",
          maxWidth: "none",
          objectFit: "contain",
          display: "block",
          background: "transparent",
          imageRendering: "auto",
        }}
      />
    </div>
  );
};
