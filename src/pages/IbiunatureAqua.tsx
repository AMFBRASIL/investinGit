import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/data/projects";
import heroImage from "@/assets/hero-ibiunature.jpg";
import {
  Shield,
  TrendingUp,
  Home,
  Users,
  Calendar,
  MapPin,
  CheckCircle,
  ArrowRight,
  DollarSign,
  BarChart3,
  Leaf,
  Waves,
  Clock,
  Target,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const cdiComparisonData = [
  { name: "Ano 1", CDI: 50000, Ibiunature: 120000 },
  { name: "Ano 2", CDI: 105000, Ibiunature: 264000 },
  { name: "Ano 3", CDI: 165500, Ibiunature: 432000 },
];

const revenueProjection = [
  { name: "Ano 1", conservador: 120000, moderado: 144000 },
  { name: "Ano 2", conservador: 240000, moderado: 288000 },
  { name: "Ano 3", conservador: 360000, moderado: 432000 },
];

const exitData = [
  { name: "Investimento", valor: 500000 },
  { name: "Receita 3 anos", valor: 360000 },
  { name: "Venda (+30%)", valor: 650000 },
  { name: "Total Retorno", valor: 1010000 },
];

export default function IbiunatureAqua() {
  const [investmentLevel, setInvestmentLevel] = useState<1 | 2>(1);

  const baseInvestment = 500000;
  const investment = baseInvestment * investmentLevel;
  const annualRevConservador = 120000 * investmentLevel;
  const annualRevModerado = 144000 * investmentLevel;
  const revenue3yConservador = annualRevConservador * 3;
  const revenue3yModerado = annualRevModerado * 3;
  const saleMin = investment * 1.3;
  const saleMax = investment * 1.5;
  const totalReturnMin = revenue3yConservador + saleMin;
  const totalReturnMax = revenue3yModerado + saleMax;
  const roiMin = ((totalReturnMin - investment) / investment) * 100;
  const roiMax = ((totalReturnMax - investment) / investment) * 100;
  const paybackMonths = Math.round(investment / (annualRevConservador / 12));
  const tirEstimada = investmentLevel === 1 ? "28%" : "28%";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Ibiunature Aqua Clube - Vista aérea do empreendimento" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
        </div>

        <div className="container mx-auto px-4 relative z-10 pt-24 lg:pt-32">
          <div className="max-w-2xl">
            <Badge className="mb-6 bg-secondary/20 text-secondary border-secondary/30 text-sm px-4 py-1.5">
              <MapPin className="w-3.5 h-3.5 mr-1.5" /> Ibiúna – SP · Captação Aberta
            </Badge>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Ibiunature <span className="text-gradient-gold">Aqua Clube</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-4 leading-relaxed">
              Invista em um ativo real que combina <strong className="text-foreground">natureza, lazer e alta rentabilidade</strong>. Retorno superior ao CDI com lastro imobiliário.
            </p>

            <p className="text-muted-foreground mb-8">
              Unidades de 160m² · Até 10 hóspedes · Gestão profissional via Airbnb & Booking
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#simulador">
                <Button variant="gold" size="lg" className="gap-2 text-base">
                  Quero Receber o Estudo Financeiro
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <a href="#oportunidade">
                <Button variant="outline" size="lg" className="gap-2 text-base border-secondary/30 text-secondary hover:bg-secondary/10">
                  Conhecer a Oportunidade
                </Button>
              </a>
            </div>

            {/* Floating Stats */}
            <div className="flex flex-wrap gap-4">
              {[
                { label: "Receita Anual", value: "R$ 120k+", icon: DollarSign },
                { label: "Vs CDI", value: "2,4x mais", icon: TrendingUp },
                { label: "Valorização", value: "30-50%", icon: BarChart3 },
              ].map((stat) => (
                <div key={stat.label} className="glass-gold rounded-xl px-5 py-3 flex items-center gap-3">
                  <stat.icon className="w-5 h-5 text-secondary" />
                  <div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="text-sm font-bold text-foreground">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KPI BAR */}
      <section className="border-y border-border bg-card/50 py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: "Investimento Mínimo", value: "R$ 500.000" },
              { label: "Receita Anual (conserv.)", value: "R$ 120.000" },
              { label: "ROI Acumulado 3 Anos", value: `${roiMin.toFixed(0)}%+` },
              { label: "Payback Estimado", value: `${paybackMonths} meses` },
            ].map((kpi) => (
              <div key={kpi.label}>
                <p className="text-2xl md:text-3xl font-bold text-gradient-gold stat-value">{kpi.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{kpi.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPORTUNIDADE */}
      <section id="oportunidade" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Oportunidade de <span className="text-gradient-gold">Investimento</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Adquira 1 ou 2 unidades de 160m² por R$ 500.000 cada. Durante 3 anos, o imóvel será operado via locação por temporada até a regularização final da documentação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Home, title: "160m² por Unidade", desc: "Apartamentos amplos e sofisticados com infraestrutura completa de lazer." },
              { icon: Users, title: "Até 10 Hóspedes", desc: "Capacidade ideal para famílias e grupos, maximizando a taxa de ocupação." },
              { icon: Calendar, title: "3 Anos de Operação", desc: "Locação gerida profissionalmente via Airbnb, Booking e channels managers." },
              { icon: TrendingUp, title: "Lucro na Venda", desc: "Após 3 anos de receita, venda com valorização estimada de 30% a 50%." },
            ].map((item) => (
              <div key={item.title} className="card-premium rounded-xl p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODELO DE RECEITA */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Modelo de <span className="text-gradient-gold">Receita</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Projeção baseada em valores reais praticados no mercado de locação por temporada na região de Ibiúna.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Tabela de cenários */}
            <div className="space-y-6">
              <div className="card-premium rounded-xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-secondary" />
                  Cenário Conservador
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Valor por final de semana</span>
                    <span className="font-semibold text-foreground">R$ 2.500</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Receita mensal (4 FDS)</span>
                    <span className="font-semibold text-foreground">R$ 10.000</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Receita bruta anual</span>
                    <span className="font-semibold text-secondary">R$ 120.000</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Receita em 3 anos</span>
                    <span className="font-bold text-secondary text-lg">R$ 360.000</span>
                  </div>
                </div>
              </div>

              <div className="card-premium rounded-xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                  Cenário Moderado
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Valor por final de semana</span>
                    <span className="font-semibold text-foreground">R$ 3.000</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Receita mensal (4 FDS)</span>
                    <span className="font-semibold text-foreground">R$ 12.000</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Receita bruta anual</span>
                    <span className="font-semibold text-secondary">R$ 144.000</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Receita em 3 anos</span>
                    <span className="font-bold text-secondary text-lg">R$ 432.000</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                * Datas especiais (Páscoa, Carnaval, Natal, Réveillon) podem elevar valores entre R$ 3.000 e R$ 4.000 por final de semana.
              </p>
            </div>

            {/* Gráfico de projeção */}
            <div className="card-premium rounded-xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Projeção de Receita Acumulada</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueProjection}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [formatCurrency(value), ""]}
                    />
                    <Line type="monotone" dataKey="conservador" stroke="hsl(var(--secondary))" strokeWidth={3} name="Conservador" dot={{ fill: "hsl(var(--secondary))", r: 5 }} />
                    <Line type="monotone" dataKey="moderado" stroke="hsl(var(--success))" strokeWidth={3} name="Moderado" dot={{ fill: "hsl(var(--success))", r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-8 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-secondary" />
                  <span className="text-sm text-muted-foreground">Conservador</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-success" />
                  <span className="text-sm text-muted-foreground">Moderado</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARATIVO CDI */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ibiunature vs <span className="text-gradient-gold">CDI Bancário</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Compare o retorno do seu investimento de R$ 500.000 entre deixar no banco rendendo CDI ou investir no Ibiunature Aqua.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="card-premium rounded-xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Retorno Acumulado (R$ 500.000)</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cdiComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [formatCurrency(value), ""]}
                    />
                    <Bar dataKey="CDI" fill="hsl(var(--muted-foreground))" radius={[4, 4, 0, 0]} name="CDI 10% a.a." />
                    <Bar dataKey="Ibiunature" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} name="Ibiunature" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-8 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-muted-foreground" />
                  <span className="text-sm text-muted-foreground">CDI 10% a.a.</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-secondary" />
                  <span className="text-sm text-muted-foreground">Ibiunature</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card-premium rounded-xl p-6 border-l-4 border-l-muted-foreground">
                <p className="text-sm text-muted-foreground mb-1">CDI Bancário (10% a.a.)</p>
                <p className="text-3xl font-bold text-foreground">R$ 50.000<span className="text-lg font-normal text-muted-foreground">/ano</span></p>
                <p className="text-sm text-muted-foreground mt-2">R$ 165.500 acumulados em 3 anos</p>
              </div>

              <div className="card-premium rounded-xl p-6 border-l-4 border-l-secondary glow-gold">
                <p className="text-sm text-muted-foreground mb-1">Ibiunature (cenário conservador)</p>
                <p className="text-3xl font-bold text-secondary">R$ 120.000<span className="text-lg font-normal text-muted-foreground">/ano</span></p>
                <p className="text-sm text-muted-foreground mt-2">R$ 360.000 acumulados em 3 anos</p>
              </div>

              <div className="card-premium rounded-xl p-8 text-center">
                <p className="text-xl md:text-2xl font-bold text-foreground leading-relaxed">
                  "Enquanto o banco remunera seu capital,
                  <br />
                  <span className="text-gradient-gold">o Ibiunature multiplica seu potencial.</span>"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ESTRATÉGIA DE SAÍDA - VENDA APÓS 3 ANOS */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Estratégia de <span className="text-gradient-gold">Saída</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Após 3 anos lucrando com aluguéis, você pode vender o imóvel com valorização estimada de 30% a 50%, potencializando ainda mais o retorno total.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="card-premium rounded-xl p-8">
              <h3 className="text-lg font-semibold text-foreground mb-6 text-center">Projeção de Retorno Total (1 unidade)</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-6 rounded-xl bg-muted/30">
                  <DollarSign className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                  <p className="text-xs text-muted-foreground mb-1">Investimento Inicial</p>
                  <p className="text-2xl font-bold text-foreground">R$ 500.000</p>
                </div>
                <div className="text-center p-6 rounded-xl bg-secondary/10">
                  <Calendar className="w-8 h-8 text-secondary mx-auto mb-3" />
                  <p className="text-xs text-muted-foreground mb-1">Receita em 3 Anos (conserv.)</p>
                  <p className="text-2xl font-bold text-secondary">R$ 360.000</p>
                </div>
                <div className="text-center p-6 rounded-xl bg-success/10">
                  <TrendingUp className="w-8 h-8 text-success mx-auto mb-3" />
                  <p className="text-xs text-muted-foreground mb-1">Venda (+30% a 50%)</p>
                  <p className="text-2xl font-bold text-success">R$ 650k–750k</p>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Retorno Total</p>
                    <p className="text-xl font-bold text-gradient-gold">R$ 1,01M–1,18M</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">ROI Acumulado</p>
                    <p className="text-xl font-bold text-gradient-gold">102%–136%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">TIR Estimada</p>
                    <p className="text-xl font-bold text-gradient-gold">~28% a.a.</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Payback</p>
                    <p className="text-xl font-bold text-gradient-gold">~36 meses</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEGURANÇA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Segurança do <span className="text-gradient-gold">Investimento</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Shield, title: "Ativo Real e Físico", desc: "Seu investimento é lastreado em um imóvel concreto, não em promessas ou papéis." },
              { icon: Home, title: "Lastro Imobiliário", desc: "Patrimônio tangível com escritura, matrícula e toda documentação regularizada." },
              { icon: MapPin, title: "Localização Estratégica", desc: "Ibiúna–SP, a 80km de São Paulo, polo crescente de turismo de experiência." },
              { icon: CheckCircle, title: "Receita Validada", desc: "Modelo de locação por temporada já comprovado com histórico real de faturamento." },
              { icon: Users, title: "Alta Demanda", desc: "Turismo de experiência em crescimento constante, especialmente pós-pandemia." },
              { icon: Target, title: "Gestão Profissional", desc: "Operação por channel managers experientes em plataformas como Airbnb e Booking." },
            ].map((item) => (
              <div key={item.title} className="card-premium rounded-xl p-6 flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALORIZAÇÃO */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Potencial de <span className="text-gradient-gold">Valorização</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: Leaf,
                title: "Turismo Rural em Alta",
                desc: "O turismo ecológico e rural cresce 15% ao ano no Brasil, com Ibiúna na vanguarda dessa tendência.",
              },
              {
                icon: Waves,
                title: "Demanda Pós-Pandemia",
                desc: "A busca por imóveis de lazer próximos a grandes centros aumentou 40% desde 2020, sem sinais de desaceleração.",
              },
              {
                icon: BarChart3,
                title: "Escassez Organizada",
                desc: "Poucos empreendimentos na região oferecem a estrutura e gestão profissional do Ibiunature, gerando valorização natural.",
              },
            ].map((item) => (
              <div key={item.title} className="card-premium rounded-xl p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5">
                  <item.icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIMULADOR INTERATIVO */}
      <section id="simulador" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Simulador <span className="text-gradient-gold">Interativo</span>
            </h2>
            <p className="text-muted-foreground">Quanto você quer investir?</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="card-premium rounded-xl p-8">
              {/* Toggle */}
              <div className="flex justify-center gap-4 mb-10">
                <button
                  onClick={() => setInvestmentLevel(1)}
                  className={`px-8 py-4 rounded-xl text-lg font-semibold transition-all ${
                    investmentLevel === 1
                      ? "btn-gold shadow-lg"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  R$ 500.000
                  <span className="block text-xs font-normal mt-1 opacity-80">1 unidade</span>
                </button>
                <button
                  onClick={() => setInvestmentLevel(2)}
                  className={`px-8 py-4 rounded-xl text-lg font-semibold transition-all ${
                    investmentLevel === 2
                      ? "btn-gold shadow-lg"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  R$ 1.000.000
                  <span className="block text-xs font-normal mt-1 opacity-80">2 unidades</span>
                </button>
              </div>

              {/* Results */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-5 rounded-xl bg-muted/30">
                  <p className="text-xs text-muted-foreground mb-2">Investimento</p>
                  <p className="text-xl font-bold text-foreground">{formatCurrency(investment)}</p>
                </div>
                <div className="text-center p-5 rounded-xl bg-muted/30">
                  <p className="text-xs text-muted-foreground mb-2">Receita Anual (conserv.)</p>
                  <p className="text-xl font-bold text-secondary">{formatCurrency(annualRevConservador)}</p>
                </div>
                <div className="text-center p-5 rounded-xl bg-muted/30">
                  <p className="text-xs text-muted-foreground mb-2">Receita Anual (moderado)</p>
                  <p className="text-xl font-bold text-success">{formatCurrency(annualRevModerado)}</p>
                </div>
                <div className="text-center p-5 rounded-xl bg-muted/30">
                  <p className="text-xs text-muted-foreground mb-2">Receita em 3 Anos (conserv.)</p>
                  <p className="text-xl font-bold text-foreground">{formatCurrency(revenue3yConservador)}</p>
                </div>
                <div className="text-center p-5 rounded-xl bg-muted/30">
                  <p className="text-xs text-muted-foreground mb-2">Venda após 3 anos (+30-50%)</p>
                  <p className="text-xl font-bold text-foreground">{formatCurrency(saleMin)}–{formatCurrency(saleMax)}</p>
                </div>
                <div className="text-center p-5 rounded-xl bg-secondary/10 border border-secondary/20">
                  <p className="text-xs text-muted-foreground mb-2">Retorno Total Estimado</p>
                  <p className="text-xl font-bold text-gradient-gold">{formatCurrency(totalReturnMin)}–{formatCurrency(totalReturnMax)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 pt-6 border-t border-border">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">ROI Acumulado</p>
                  <p className="text-lg font-bold text-gradient-gold">{roiMin.toFixed(0)}%–{roiMax.toFixed(0)}%</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">TIR Estimada</p>
                  <p className="text-lg font-bold text-gradient-gold">{tirEstimada}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Payback</p>
                  <p className="text-lg font-bold text-gradient-gold">~{paybackMonths} meses</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Vs Tesouro Selic</p>
                  <p className="text-lg font-bold text-gradient-gold">2,4x superior</p>
                </div>
              </div>

              <a href="#contato" className="block">
                <Button variant="gold" size="lg" className="w-full gap-2 text-base py-6">
                  Quero Receber o Estudo Financeiro
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="contato" className="py-20 bg-card/30">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
            Não é apenas um apartamento.
            <br />
            <span className="text-gradient-gold">É um ativo que respira natureza e gera caixa.</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Receba o estudo financeiro completo com TIR, ROI, payback e projeção detalhada de 3 anos com cenários de saída.
          </p>
          <Button variant="gold" size="lg" className="gap-2 text-lg px-10 py-6 animate-glow">
            Quero Receber o Estudo Financeiro
            <ArrowRight className="w-5 h-5" />
          </Button>
          <p className="text-xs text-muted-foreground mt-6">
            Investimentos estão sujeitos a riscos. Rentabilidade passada não é garantia de rentabilidade futura.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
