import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  label: string;
  value: string;
  suffix?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  delay?: number;
}

export function KPICard({ label, value, suffix, icon: Icon, trend, className, delay = 0 }: KPICardProps) {
  return (
    <div 
      className={cn(
        "card-premium rounded-xl p-6 opacity-0 animate-fade-in",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-lg bg-secondary/10">
          <Icon className="w-6 h-6 text-secondary" />
        </div>
        {trend && (
          <span className={cn(
            "text-sm font-medium px-2 py-1 rounded-full",
            trend.isPositive ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
          )}>
            {trend.isPositive ? "+" : "-"}{Math.abs(trend.value)}%
          </span>
        )}
      </div>
      <p className="text-muted-foreground text-sm mb-1">{label}</p>
      <div className="flex items-baseline gap-1">
        <span className="stat-value text-3xl lg:text-4xl text-foreground">{value}</span>
        {suffix && <span className="text-muted-foreground text-lg">{suffix}</span>}
      </div>
    </div>
  );
}
