import logoSrc from "@/assets/threadpilot-logo.jpg";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export const Logo = ({ className }: LogoProps) => {
  return (
    <div
      className={cn("flex items-center", className)}
      style={{
        borderRadius: "0",
        overflow: "visible",
        background: "transparent",
      }}
    >
      <img
        src={logoSrc}
        alt="ThreadPilot"
        decoding="async"
        style={{
          height: "70px",
          width: "auto",
          maxWidth: "none",
          objectFit: "contain",
          display: "block",
          background: "transparent",
          borderRadius: "0",
          imageRendering: "auto",
        }}
      />
    </div>
  );
};
