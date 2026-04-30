import logoSrc from "@/assets/threadpilot-logo.jpg";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export const Logo = ({ className }: LogoProps) => {
  return (
    <div
      className={cn("flex items-center justify-center bg-white overflow-hidden", className)}
      style={{
        height: "50px !important" as any,
        width: "50px",
        aspectRatio: "1 / 1",
        borderRadius: "50%",
        flexShrink: 0,
      }}
    >
      <img
        src={logoSrc}
        alt="ThreadPilot"
        style={{
          height: "50px",
          width: "50px",
          objectFit: "contain",
          display: "block",
        }}
      />
    </div>
  );
};
