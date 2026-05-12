import { formatCurrency } from "@/data/projects";
import { TrendingUp, Users, Building2, Award } from "lucide-react";
import { AnimatedChart } from "./FloatingElements";

interface StatItemProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  suffix?: string;
  delay?: number;
}

function StatItem({ icon, value, label, suffix, delay = 0 }: StatItemProps) {
  return (
    <div 
      className="text-center opacity-0 animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-secondary/10 mb-4">
        {icon}
      </div>
      <div className="flex items-baseline justify-center gap-1 mb-2">
        <span className="stat-value text-4xl lg:text-5xl text-foreground">{value}</span>
        {suffix && <span className="text-xl text-muted-foreground">{suffix}</span>}
      </div>
      <p className="text-muted-foreground text-sm">{label}</p>
    </div>
  );
}

interface StatsSectionProps {
  totalInvested: number;
  activeProjects: number;
  avgReturn: number;
  investors: number;
}

export function StatsSection({ totalInvested, activeProjects, avgReturn, investors }: StatsSectionProps) {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/50 via-background to-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-6">
            Resultados Comprovados
          </span>
          <h2 className="font-serif text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Números que <span className="text-gradient-gold">impressionam</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Nossa plataforma já ajudou centenas de investidores a alcançar seus objetivos financeiros
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <StatItem
            icon={<TrendingUp className="w-6 h-6 text-secondary" />}
            value={formatCurrency(totalInvested).replace('R$', '').replace('.', '').slice(0, 2) + 'M+'}
            label="Capital Investido"
            delay={0}
          />
          <StatItem
            icon={<Building2 className="w-6 h-6 text-secondary" />}
            value={activeProjects.toString()}
            label="Projetos Ativos"
            delay={100}
          />
          <StatItem
            icon={<Award className="w-6 h-6 text-secondary" />}
            value={avgReturn.toString()}
            suffix="%"
            label="Retorno Médio"
            delay={200}
          />
          <StatItem
            icon={<Users className="w-6 h-6 text-secondary" />}
            value="2.4k"
            suffix="+"
            label="Investidores"
            delay={300}
          />
        </div>

        {/* Chart Preview */}
        <div className="max-w-3xl mx-auto card-premium rounded-3xl p-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-foreground">Performance da Plataforma</h3>
              <p className="text-sm text-muted-foreground">Últimos 12 meses</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 text-success text-sm font-medium">
              <TrendingUp className="w-4 h-4" />
              +127%
            </div>
          </div>
          <AnimatedChart />
        </div>
      </div>
    </section>
  );
}
