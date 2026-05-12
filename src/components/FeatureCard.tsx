import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
  variant?: "default" | "highlight";
}

export function FeatureCard({ icon: Icon, title, description, delay = 0, variant = "default" }: FeatureCardProps) {
  return (
    <div
      className={cn(
        "group relative p-8 rounded-3xl transition-all duration-500 opacity-0 animate-fade-in overflow-hidden",
        variant === "highlight" 
          ? "bg-gradient-to-br from-secondary/20 via-card to-card border border-secondary/30 hover:border-secondary/50" 
          : "bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 hover:border-secondary/30"
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Floating particles */}
      <div className="absolute top-4 right-4 w-20 h-20 bg-secondary/5 rounded-full blur-2xl group-hover:bg-secondary/10 transition-all duration-500" />
      
      <div className="relative z-10">
        <div className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3",
          variant === "highlight"
            ? "bg-gradient-to-br from-secondary to-secondary/80 shadow-lg shadow-secondary/25"
            : "bg-gradient-to-br from-muted to-muted/50"
        )}>
          <Icon className={cn(
            "w-8 h-8 transition-colors duration-300",
            variant === "highlight" ? "text-secondary-foreground" : "text-secondary"
          )} />
        </div>
        
        <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-secondary transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
