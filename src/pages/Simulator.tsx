import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { projects, formatCurrency, formatPercent } from "@/data/projects";
import { 
  TrendingUp, 
  Clock, 
  PiggyBank, 
  Calculator,
  ArrowRight,
  Sparkles
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Link } from "react-router-dom";

export default function Simulator() {
  const [selectedProject, setSelectedProject] = useState(projects[0]);
  const [investmentAmount, setInvestmentAmount] = useState(50000);
  const [investmentPeriod, setInvestmentPeriod] = useState(24);

  const activeProjects = projects.filter(p => p.status === "captação");

  // Calculations
  const monthlyRate = selectedProject.estimatedReturn / 100 / 12;
  const totalReturn = investmentAmount * Math.pow(1 + monthlyRate, investmentPeriod);
  const netGain = totalReturn - investmentAmount;
  const monthlyGain = netGain / investmentPeriod;
  const participation = (investmentAmount / selectedProject.totalValue) * 100;

  // Generate chart data
  const chartData = Array.from({ length: investmentPeriod + 1 }, (_, i) => ({
    month: i,
    Investimento: investmentAmount,
    Retorno: investmentAmount * Math.pow(1 + monthlyRate, i),
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 lg:pt-32 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30 mb-6">
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-sm text-secondary">Ferramenta interativa</span>
            </div>
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Simulador de <span className="text-gradient-gold">Investimentos</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Visualize o potencial de retorno do seu investimento em tempo real.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Controls */}
            <div className="lg:col-span-1 space-y-6">
              <div className="card-premium rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Configure sua Simulação
                </h3>

                {/* Project Selection */}
                <div className="mb-6">
                  <label className="text-sm text-muted-foreground mb-2 block">
                    Selecione o Projeto
                  </label>
                  <Select
                    value={selectedProject.id}
                    onValueChange={(id) => setSelectedProject(projects.find(p => p.id === id) || projects[0])}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {activeProjects.map((project) => (
                        <SelectItem key={project.id} value={project.id}>
                          <div className="flex items-center justify-between gap-4">
                            <span>{project.name}</span>
                            <span className="text-xs text-muted-foreground">ROI {project.estimatedReturn}%</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Investment Amount */}
                <div className="mb-6">
                  <label className="text-sm text-muted-foreground mb-2 block">
                    Valor do Investimento
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R$</span>
                    <Input
                      type="number"
                      value={investmentAmount}
                      onChange={(e) => setInvestmentAmount(Math.max(1000, Number(e.target.value)))}
                      className="pl-12 h-12 text-lg font-semibold"
                    />
                  </div>
                  <Slider
                    value={[investmentAmount]}
                    onValueChange={(v) => setInvestmentAmount(v[0])}
                    min={10000}
                    max={1000000}
                    step={5000}
                    className="mt-4"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>R$ 10.000</span>
                    <span>R$ 1.000.000</span>
                  </div>
                </div>

                {/* Investment Period */}
                <div className="mb-6">
                  <label className="text-sm text-muted-foreground mb-2 block">
                    Período (meses)
                  </label>
                  <div className="flex items-center gap-4">
                    <Input
                      type="number"
                      value={investmentPeriod}
                      onChange={(e) => setInvestmentPeriod(Math.max(6, Math.min(60, Number(e.target.value))))}
                      className="h-12 text-lg font-semibold w-24"
                    />
                    <Slider
                      value={[investmentPeriod]}
                      onValueChange={(v) => setInvestmentPeriod(v[0])}
                      min={6}
                      max={60}
                      step={1}
                      className="flex-1"
                    />
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">ROI Anual</span>
                    <span className="font-semibold text-secondary">{formatPercent(selectedProject.estimatedReturn)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Payback Estimado</span>
                    <span className="font-semibold text-foreground">{selectedProject.paybackMonths} meses</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Risco</span>
                    <span className={`font-semibold capitalize ${
                      selectedProject.riskLevel === 'baixo' ? 'text-success' :
                      selectedProject.riskLevel === 'médio' ? 'text-warning' : 'text-destructive'
                    }`}>
                      {selectedProject.riskLevel}
                    </span>
                  </div>
                </div>
              </div>

              <Link to={`/project/${selectedProject.slug}`}>
                <Button variant="gold" size="lg" className="w-full gap-2">
                  Ver Projeto Completo
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Results */}
            <div className="lg:col-span-2 space-y-6">
              {/* KPIs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="card-premium rounded-xl p-5 text-center">
                  <PiggyBank className="w-6 h-6 text-secondary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">Investimento</p>
                  <p className="text-xl font-bold text-foreground">{formatCurrency(investmentAmount)}</p>
                </div>
                <div className="card-premium rounded-xl p-5 text-center">
                  <TrendingUp className="w-6 h-6 text-success mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">Retorno Total</p>
                  <p className="text-xl font-bold text-success">{formatCurrency(totalReturn)}</p>
                </div>
                <div className="card-premium rounded-xl p-5 text-center">
                  <Calculator className="w-6 h-6 text-secondary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">Ganho Líquido</p>
                  <p className="text-xl font-bold text-foreground">{formatCurrency(netGain)}</p>
                </div>
                <div className="card-premium rounded-xl p-5 text-center">
                  <Clock className="w-6 h-6 text-secondary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">Ganho Mensal</p>
                  <p className="text-xl font-bold text-foreground">{formatCurrency(monthlyGain)}</p>
                </div>
              </div>

              {/* Chart */}
              <div className="card-premium rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Evolução do Investimento
                </h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorRetorno" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorInvestimento" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="month" 
                        stroke="hsl(var(--muted-foreground))"
                        tickFormatter={(v) => `${v}m`}
                      />
                      <YAxis 
                        stroke="hsl(var(--muted-foreground))"
                        tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                        formatter={(value: number, name: string) => [formatCurrency(value), name]}
                        labelFormatter={(label) => `Mês ${label}`}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="Investimento" 
                        stroke="hsl(var(--muted-foreground))" 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorInvestimento)" 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="Retorno" 
                        stroke="hsl(var(--secondary))" 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorRetorno)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-8 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Investimento Inicial</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-secondary" />
                    <span className="text-sm text-muted-foreground">Retorno Acumulado</span>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="card-premium rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Resumo da Simulação
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Projeto Selecionado</span>
                      <span className="font-semibold text-foreground">{selectedProject.name}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Valor Investido</span>
                      <span className="font-semibold text-foreground">{formatCurrency(investmentAmount)}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Período</span>
                      <span className="font-semibold text-foreground">{investmentPeriod} meses</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-muted-foreground">Participação</span>
                      <span className="font-semibold text-secondary">{participation.toFixed(2)}%</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Retorno Bruto</span>
                      <span className="font-semibold text-success">{formatCurrency(totalReturn)}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Ganho Líquido</span>
                      <span className="font-semibold text-success">{formatCurrency(netGain)}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Rentabilidade Total</span>
                      <span className="font-semibold text-foreground">{((netGain / investmentAmount) * 100).toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-muted-foreground">ROI Anualizado</span>
                      <span className="font-semibold text-secondary">{formatPercent(selectedProject.estimatedReturn)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
