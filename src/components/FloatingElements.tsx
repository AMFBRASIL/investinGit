import { TrendingUp, Wallet, PieChart, BarChart3, DollarSign, Zap, Target, Gem } from "lucide-react";
import { cn } from "@/lib/utils";

interface FloatingIconProps {
  icon: React.ReactNode;
  className?: string;
  delay?: number;
  size?: "sm" | "md" | "lg";
}

export function FloatingIcon({ icon, className, delay = 0, size = "md" }: FloatingIconProps) {
  const sizes = {
    sm: "w-10 h-10",
    md: "w-14 h-14",
    lg: "w-20 h-20",
  };

  return (
    <div
      className={cn(
        "absolute rounded-2xl backdrop-blur-xl bg-gradient-to-br from-card/80 to-card/40 border border-border/50 flex items-center justify-center shadow-xl animate-float",
        sizes[size],
        className
      )}
      style={{ animationDelay: `${delay}s` }}
    >
      {icon}
    </div>
  );
}

interface FloatingStatProps {
  label: string;
  value: string;
  trend?: string;
  className?: string;
  delay?: number;
}

export function FloatingStat({ label, value, trend, className, delay = 0 }: FloatingStatProps) {
  return (
    <div
      className={cn(
        "absolute px-5 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-card/90 to-card/50 border border-border/50 shadow-2xl animate-float",
        className
      )}
      style={{ animationDelay: `${delay}s` }}
    >
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <div className="flex items-baseline gap-2">
        <span className="text-xl font-bold text-foreground">{value}</span>
        {trend && (
          <span className="text-xs text-success font-medium flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3" />
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}

export function HeroFloatingElements() {
  return (
    <>
      {/* Floating Stats Only - Professional Look */}
      <FloatingStat
        label="Retorno Médio"
        value="37%"
        trend="+12%"
        className="top-32 left-[5%] lg:left-[10%] hidden md:block"
        delay={0.2}
      />
      <FloatingStat
        label="Capital Investido"
        value="R$ 25M+"
        className="top-48 right-[5%] lg:right-[10%] hidden md:block"
        delay={0.5}
      />
      <FloatingStat
        label="Investidores Ativos"
        value="200+"
        className="bottom-32 left-[8%] lg:left-[15%] hidden lg:block"
        delay={0.8}
      />
      <FloatingStat
        label="Projetos Concluídos"
        value="12"
        trend="+3"
        className="bottom-40 right-[8%] lg:right-[15%] hidden lg:block"
        delay={1}
      />
    </>
  );
}

export function GridPattern() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-secondary/15 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-0 left-1/3 w-[600px] h-[400px] bg-primary/10 rounded-full blur-[150px] animate-pulse-slow" style={{ animationDelay: '4s' }} />
      
      {/* Grid Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Decorative Lines */}
      <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
      <div className="absolute top-2/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </div>
  );
}

export function AnimatedChart() {
  return (
    <div className="relative w-full h-48 mt-8">
      <svg viewBox="0 0 400 100" className="w-full h-full">
        <defs>
          <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,80 Q50,60 100,65 T200,45 T300,35 T400,20"
          fill="none"
          stroke="hsl(var(--secondary))"
          strokeWidth="3"
          className="animate-draw-line"
        />
        <path
          d="M0,80 Q50,60 100,65 T200,45 T300,35 T400,20 L400,100 L0,100 Z"
          fill="url(#chartGradient)"
          className="animate-fade-in"
        />
        {/* Data Points */}
        <circle cx="100" cy="65" r="5" fill="hsl(var(--secondary))" className="animate-scale-in" style={{ animationDelay: '0.5s' }} />
        <circle cx="200" cy="45" r="5" fill="hsl(var(--secondary))" className="animate-scale-in" style={{ animationDelay: '0.7s' }} />
        <circle cx="300" cy="35" r="5" fill="hsl(var(--secondary))" className="animate-scale-in" style={{ animationDelay: '0.9s' }} />
        <circle cx="400" cy="20" r="6" fill="hsl(var(--secondary))" className="animate-scale-in" style={{ animationDelay: '1.1s' }} />
      </svg>
    </div>
  );
}
