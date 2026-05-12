import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { getProjectBySlug, formatCurrency, formatPercent } from "@/data/projects";
import { 
  ArrowLeft, 
  TrendingUp, 
  Clock, 
  Users, 
  Shield, 
  AlertTriangle, 
  Zap,
  CheckCircle,
  FileText,
  Calendar,
  Target,
  DollarSign,
  PieChart
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const riskIcons = {
  baixo: Shield,
  médio: AlertTriangle,
  alto: Zap,
};

const statusLabels = {
  captação: "Captação Aberta",
  andamento: "Em Andamento",
  concluído: "Concluído",
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug || "");
  const [investmentAmount, setInvestmentAmount] = useState(project?.minInvestment || 10000);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Projeto não encontrado</h1>
          <Link to="/marketplace">
            <Button variant="outline">Voltar ao Marketplace</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const RiskIcon = riskIcons[project.riskLevel];
  
  // Calculate simulation
  const participation = (investmentAmount / project.totalValue) * 100;
  const estimatedReturn = investmentAmount * (1 + project.estimatedReturn / 100);
  const netGain = estimatedReturn - investmentAmount;
  const monthlyReturn = netGain / project.paybackMonths;

  // Chart data
  const projectionData = project.financialProjections.map(fp => ({
    year: fp.year.toString(),
    Receita: fp.revenue / 1000000,
    Lucro: fp.profit / 1000000,
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 lg:pt-32 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <Link to="/marketplace" className="inline-flex items-center gap-2 text-muted-foreground hover:text-secondary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Marketplace
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header */}
              <div className="card-premium rounded-xl p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="outline" className="text-xs">
                        {project.category}
                      </Badge>
                      <Badge className={cn(
                        "text-xs",
                        project.status === "captação" && "bg-secondary/20 text-secondary border-secondary/30",
                        project.status === "andamento" && "bg-chart-blue/20 text-chart-blue border-chart-blue/30",
                        project.status === "concluído" && "bg-success/20 text-success border-success/30"
                      )}>
                        {statusLabels[project.status]}
                      </Badge>
                    </div>
                    <h1 className="font-serif text-3xl lg:text-4xl font-bold text-foreground">
                      {project.name}
                    </h1>
                  </div>
                  <div className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium",
                    project.riskLevel === "baixo" && "bg-success/20 text-success",
                    project.riskLevel === "médio" && "bg-warning/20 text-warning",
                    project.riskLevel === "alto" && "bg-destructive/20 text-destructive"
                  )}>
                    <RiskIcon className="w-4 h-4" />
                    Risco {project.riskLevel}
                  </div>
                </div>

                <p className="text-lg text-muted-foreground mb-8">
                  {project.executiveSummary}
                </p>

                {/* Progress */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Captado: {formatCurrency(project.raisedValue)}</span>
                    <span className="font-semibold text-secondary">{formatPercent(project.percentRaised)}</span>
                  </div>
                  <Progress value={project.percentRaised} className="h-3" />
                  <div className="flex justify-between text-sm mt-2">
                    <span className="text-muted-foreground">Disponível: {formatCurrency(project.availableValue)}</span>
                    <span className="text-muted-foreground">Meta: {formatCurrency(project.totalValue)}</span>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 rounded-lg bg-muted/50">
                    <TrendingUp className="w-5 h-5 text-secondary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">ROI Estimado</p>
                    <p className="text-xl font-bold text-foreground">{formatPercent(project.estimatedReturn)}</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-muted/50">
                    <Clock className="w-5 h-5 text-secondary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Payback</p>
                    <p className="text-xl font-bold text-foreground">{project.paybackMonths} meses</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-muted/50">
                    <Users className="w-5 h-5 text-secondary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Investidores</p>
                    <p className="text-xl font-bold text-foreground">{project.investors}</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-muted/50">
                    <DollarSign className="w-5 h-5 text-secondary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Investimento Mín.</p>
                    <p className="text-xl font-bold text-foreground">{formatCurrency(project.minInvestment)}</p>
                  </div>
                </div>
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card-premium rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-destructive/20">
                      <Target className="w-5 h-5 text-destructive" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground">Problema</h3>
                  </div>
                  <p className="text-muted-foreground">{project.problem}</p>
                </div>

                <div className="card-premium rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-success/20">
                      <CheckCircle className="w-5 h-5 text-success" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground">Modelo de Negócio</h3>
                  </div>
                  <p className="text-muted-foreground">{project.businessModel}</p>
                </div>
              </div>

              {/* Financial Projections */}
              <div className="card-premium rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Projeção Financeira
                </h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={projectionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `R$${v}M`} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                        formatter={(value: number) => [`R$ ${value.toFixed(1)}M`, '']}
                      />
                      <Bar dataKey="Receita" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Lucro" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-8 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-secondary" />
                    <span className="text-sm text-muted-foreground">Receita</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-success" />
                    <span className="text-sm text-muted-foreground">Lucro</span>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="card-premium rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Destaques do Projeto
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Documents */}
              <div className="card-premium rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Documentação
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {["Pitch Deck", "Projeções Financeiras", "Contrato de Investimento", "Due Diligence"].map((doc) => (
                    <Button key={doc} variant="outline" className="justify-start gap-3 h-auto py-4">
                      <FileText className="w-5 h-5 text-secondary" />
                      <span>{doc}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar - Simulator */}
            <div className="space-y-6">
              <div className="card-premium rounded-xl p-6 sticky top-28">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Simule seu Investimento
                </h3>

                {/* Investment Input */}
                <div className="mb-6">
                  <label className="text-sm text-muted-foreground mb-2 block">
                    Valor do Investimento
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R$</span>
                    <Input
                      type="number"
                      value={investmentAmount}
                      onChange={(e) => setInvestmentAmount(Math.max(project.minInvestment, Number(e.target.value)))}
                      className="pl-12 h-12 text-lg font-semibold"
                      min={project.minInvestment}
                      max={project.availableValue}
                    />
                  </div>
                  <Slider
                    value={[investmentAmount]}
                    onValueChange={(v) => setInvestmentAmount(v[0])}
                    min={project.minInvestment}
                    max={Math.min(project.availableValue, project.minInvestment * 50)}
                    step={1000}
                    className="mt-4"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>Mín: {formatCurrency(project.minInvestment)}</span>
                    <span>Máx: {formatCurrency(project.availableValue)}</span>
                  </div>
                </div>

                {/* Simulation Results */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Participação Societária</span>
                    <span className="font-semibold text-foreground">{participation.toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Retorno Estimado</span>
                    <span className="font-semibold text-success">{formatCurrency(estimatedReturn)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Ganho Líquido</span>
                    <span className="font-semibold text-success">{formatCurrency(netGain)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Retorno Mensal Médio</span>
                    <span className="font-semibold text-foreground">{formatCurrency(monthlyReturn)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-muted-foreground">Payback</span>
                    <span className="font-semibold text-foreground">{project.paybackMonths} meses</span>
                  </div>
                </div>

                {project.status === "captação" ? (
                  <Button variant="gold" size="lg" className="w-full gap-2">
                    Investir {formatCurrency(investmentAmount)}
                  </Button>
                ) : (
                  <Button variant="outline" size="lg" className="w-full" disabled>
                    {project.status === "concluído" ? "Captação Encerrada" : "Em Andamento"}
                  </Button>
                )}

                <p className="text-xs text-muted-foreground text-center mt-4">
                  Investimentos estão sujeitos a riscos. Leia o disclaimer completo.
                </p>
              </div>

              {/* Timeline */}
              <div className="card-premium rounded-xl p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
                  Linha do Tempo
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-success" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Início da Captação</p>
                      <p className="text-xs text-muted-foreground">{new Date(project.createdAt).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-secondary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Previsão de Conclusão</p>
                      <p className="text-xs text-muted-foreground">{new Date(project.expectedCompletion).toLocaleDateString('pt-BR')}</p>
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
