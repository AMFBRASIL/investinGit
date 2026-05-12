import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className, size = "md" }: LogoProps) {
  const sizes = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <div className={cn("flex items-center gap-1 font-sans font-bold tracking-tight", sizes[size], className)}>
      <span className="text-foreground">Invest</span>
      <span className="text-gradient-gold">|</span>
      <span className="text-gradient-gold">in</span>
    </div>
  );
}
