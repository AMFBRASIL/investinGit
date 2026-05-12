import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { projects, formatCurrency, formatPercent } from "@/data/projects";
import { 
  Wallet, 
  TrendingUp, 
  PiggyBank, 
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Bell
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Link } from "react-router-dom";

// Mock investor data
const investorData = {
  totalInvested: 250000,
  totalProjectedReturn: 342500,
  realizedReturn: 45000,
  investments: [
    { projectId: "1", projectName: "NeoBank AI", invested: 100000, participation: 2, status: "ativo" },
    { projectId: "3", projectName: "MedSync Pro", invested: 75000, participation: 2.5, status: "ativo" },
    { projectId: "5", projectName: "AgriSense IoT", invested: 75000, participation: 1.25, status: "concluído" },
  ],
};

// Patrimony evolution data
const patrimonyData = [
  { month: "Jan", valor: 250000 },
  { month: "Fev", valor: 258000 },
  { month: "Mar", valor: 262000 },
  { month: "Abr", valor: 275000 },
  { month: "Mai", valor: 285000 },
  { month: "Jun", valor: 295000 },
];

// Receivables timeline
const receivables = [
  { month: "Jul 2024", amount: 8500, project: "NeoBank AI" },
  { month: "Ago 2024", amount: 8500, project: "NeoBank AI" },
  { month: "Set 2024", amount: 12000, project: "MedSync Pro" },
  { month: "Out 2024", amount: 8500, project: "NeoBank AI" },
  { month: "Nov 2024", amount: 12000, project: "MedSync Pro" },
  { month: "Dez 2024", amount: 20500, project: "Ambos" },
];

const COLORS = ['hsl(var(--secondary))', 'hsl(var(--success))', 'hsl(var(--chart-blue))'];

export default function Dashboard() {
  const portfolioDistribution = investorData.investments.map(inv => ({
    name: inv.projectName,
    value: inv.invested,
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 lg:pt-32 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
            <div>
              <h1 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-2">
                Dashboard do Investidor
              </h1>
              <p className="text-muted-foreground">
                Bem-vindo de volta! Aqui está o resumo dos seus investimentos.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm" className="gap-2">
                <Bell className="w-4 h-4" />
                Notificações
              </Button>
              <Link to="/marketplace">
                <Button variant="gold" size="sm" className="gap-2">
                  Novo Investimento
                </Button>
              </Link>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card-premium rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-secondary/10">
                  <Wallet className="w-5 h-5 text-secondary" />
                </div>
                <span className="flex items-center gap-1 text-success text-sm">
                  <ArrowUpRight className="w-4 h-4" />
                  +18%
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Total Investido</p>
              <p className="stat-value text-2xl text-foreground">{formatCurrency(investorData.totalInvested)}</p>
            </div>

            <div className="card-premium rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-success/10">
                  <TrendingUp className="w-5 h-5 text-success" />
                </div>
                <span className="flex items-center gap-1 text-success text-sm">
                  <ArrowUpRight className="w-4 h-4" />
                  +37%
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Retorno Projetado</p>
              <p className="stat-value text-2xl text-success">{formatCurrency(investorData.totalProjectedReturn)}</p>
            </div>

            <div className="card-premium rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-secondary/10">
                  <PiggyBank className="w-5 h-5 text-secondary" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Retorno Realizado</p>
              <p className="stat-value text-2xl text-foreground">{formatCurrency(investorData.realizedReturn)}</p>
            </div>

            <div className="card-premium rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-secondary/10">
                  <Calendar className="w-5 h-5 text-secondary" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Projetos Ativos</p>
              <p className="stat-value text-2xl text-foreground">{investorData.investments.filter(i => i.status === 'ativo').length}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Charts */}
            <div className="lg:col-span-2 space-y-8">
              {/* Patrimony Evolution */}
              <div className="card-premium rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Evolução Patrimonial
                </h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={patrimonyData}>
                      <defs>
                        <linearGradient id="colorPatrimony" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                      <YAxis 
                        stroke="hsl(var(--muted-foreground))"
                        tickFormatter={(v) => `R$${(v/1000)}k`}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                        formatter={(value: number) => [formatCurrency(value), 'Patrimônio']}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="valor" 
                        stroke="hsl(var(--secondary))" 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorPatrimony)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Investments Table */}
              <div className="card-premium rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Meus Investimentos
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Projeto</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Investido</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Participação</th>
                        <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {investorData.investments.map((investment) => (
                        <tr key={investment.projectId} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                          <td className="py-4 px-4 font-medium text-foreground">{investment.projectName}</td>
                          <td className="py-4 px-4 text-right text-foreground">{formatCurrency(investment.invested)}</td>
                          <td className="py-4 px-4 text-right text-secondary">{investment.participation}%</td>
                          <td className="py-4 px-4 text-center">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              investment.status === 'ativo' 
                                ? 'bg-success/20 text-success' 
                                : 'bg-muted text-muted-foreground'
                            }`}>
                              {investment.status === 'ativo' ? 'Ativo' : 'Concluído'}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-right">
                            <Link to={`/project/${projects.find(p => p.id === investment.projectId)?.slug}`}>
                              <Button variant="ghost" size="sm" className="gap-1">
                                <Eye className="w-4 h-4" />
                                Ver
                              </Button>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Portfolio Distribution */}
              <div className="card-premium rounded-xl p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-6">
                  Distribuição do Portfólio
                </h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={portfolioDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {portfolioDistribution.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                        formatter={(value: number) => [formatCurrency(value), '']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3 mt-4">
                  {portfolioDistribution.map((item, index) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                        <span className="text-sm text-muted-foreground">{item.name}</span>
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {((item.value / investorData.totalInvested) * 100).toFixed(0)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Receivables Timeline */}
              <div className="card-premium rounded-xl p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-6">
                  Previsão de Recebíveis
                </h3>
                <div className="space-y-4">
                  {receivables.slice(0, 5).map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.month}</p>
                        <p className="text-xs text-muted-foreground">{item.project}</p>
                      </div>
                      <span className="text-success font-semibold">{formatCurrency(item.amount)}</span>
                    </div>
                  ))}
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
