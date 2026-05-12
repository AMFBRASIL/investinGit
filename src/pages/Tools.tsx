import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency } from "@/data/projects";
import { Calculator, TrendingUp, Clock, BarChart3 } from "lucide-react";

export default function Tools() {
  // ROI Calculator
  const [roiInvestment, setRoiInvestment] = useState(100000);
  const [roiReturn, setRoiReturn] = useState(135000);
  const roi = ((roiReturn - roiInvestment) / roiInvestment) * 100;

  // Payback Calculator
  const [paybackInvestment, setPaybackInvestment] = useState(100000);
  const [paybackMonthlyReturn, setPaybackMonthlyReturn] = useState(8000);
  const paybackMonths = Math.ceil(paybackInvestment / paybackMonthlyReturn);

  // Cash Flow Projection
  const [cfInitial, setCfInitial] = useState(100000);
  const [cfMonthlyRate, setCfMonthlyRate] = useState(2.5);
  const [cfMonths, setCfMonths] = useState(24);
  
  const cashFlowData = Array.from({ length: cfMonths }, (_, i) => ({
    month: i + 1,
    accumulated: cfInitial * Math.pow(1 + cfMonthlyRate / 100, i + 1),
    monthlyGain: cfInitial * Math.pow(1 + cfMonthlyRate / 100, i + 1) - cfInitial * Math.pow(1 + cfMonthlyRate / 100, i),
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 lg:pt-32 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="max-w-3xl mb-12">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Ferramentas <span className="text-gradient-gold">Financeiras</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Calculadoras profissionais para análise de investimentos.
            </p>
          </div>

          <Tabs defaultValue="roi" className="space-y-8">
            <TabsList className="bg-card border border-border p-1 h-auto flex-wrap">
              <TabsTrigger value="roi" className="gap-2 data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground">
                <TrendingUp className="w-4 h-4" />
                Calculadora ROI
              </TabsTrigger>
              <TabsTrigger value="payback" className="gap-2 data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground">
                <Clock className="w-4 h-4" />
                Calculadora Payback
              </TabsTrigger>
              <TabsTrigger value="cashflow" className="gap-2 data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground">
                <BarChart3 className="w-4 h-4" />
                Projeção Fluxo de Caixa
              </TabsTrigger>
            </TabsList>

            {/* ROI Calculator */}
            <TabsContent value="roi">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="card-premium rounded-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-lg bg-secondary/10">
                      <TrendingUp className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-foreground">Calculadora de ROI</h2>
                      <p className="text-sm text-muted-foreground">Retorno sobre Investimento</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">
                        Valor Investido
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R$</span>
                        <Input
                          type="number"
                          value={roiInvestment}
                          onChange={(e) => setRoiInvestment(Number(e.target.value))}
                          className="pl-12 h-12"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">
                        Valor do Retorno
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R$</span>
                        <Input
                          type="number"
                          value={roiReturn}
                          onChange={(e) => setRoiReturn(Number(e.target.value))}
                          className="pl-12 h-12"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-premium rounded-xl p-8 flex flex-col items-center justify-center text-center">
                  <p className="text-muted-foreground mb-2">Seu ROI é</p>
                  <p className={`stat-value text-6xl lg:text-7xl mb-4 ${roi >= 0 ? 'text-success' : 'text-destructive'}`}>
                    {roi.toFixed(2)}%
                  </p>
                  <p className="text-muted-foreground">
                    Ganho líquido: <span className={`font-semibold ${roi >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {formatCurrency(roiReturn - roiInvestment)}
                    </span>
                  </p>
                </div>
              </div>
            </TabsContent>

            {/* Payback Calculator */}
            <TabsContent value="payback">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="card-premium rounded-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-lg bg-secondary/10">
                      <Clock className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-foreground">Calculadora de Payback</h2>
                      <p className="text-sm text-muted-foreground">Tempo de retorno do investimento</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">
                        Investimento Inicial
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R$</span>
                        <Input
                          type="number"
                          value={paybackInvestment}
                          onChange={(e) => setPaybackInvestment(Number(e.target.value))}
                          className="pl-12 h-12"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">
                        Retorno Mensal
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R$</span>
                        <Input
                          type="number"
                          value={paybackMonthlyReturn}
                          onChange={(e) => setPaybackMonthlyReturn(Number(e.target.value))}
                          className="pl-12 h-12"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-premium rounded-xl p-8 flex flex-col items-center justify-center text-center">
                  <p className="text-muted-foreground mb-2">Payback em</p>
                  <p className="stat-value text-6xl lg:text-7xl text-foreground mb-2">
                    {paybackMonths}
                  </p>
                  <p className="text-2xl text-muted-foreground mb-4">meses</p>
                  <p className="text-muted-foreground">
                    Aproximadamente <span className="font-semibold text-secondary">
                      {(paybackMonths / 12).toFixed(1)} anos
                    </span>
                  </p>
                </div>
              </div>
            </TabsContent>

            {/* Cash Flow Projection */}
            <TabsContent value="cashflow">
              <div className="space-y-8">
                <div className="card-premium rounded-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-lg bg-secondary/10">
                      <BarChart3 className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-foreground">Projeção de Fluxo de Caixa</h2>
                      <p className="text-sm text-muted-foreground">Visualize a evolução do seu investimento</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">
                        Investimento Inicial
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R$</span>
                        <Input
                          type="number"
                          value={cfInitial}
                          onChange={(e) => setCfInitial(Number(e.target.value))}
                          className="pl-12 h-12"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">
                        Taxa Mensal (%)
                      </label>
                      <Input
                        type="number"
                        step="0.1"
                        value={cfMonthlyRate}
                        onChange={(e) => setCfMonthlyRate(Number(e.target.value))}
                        className="h-12"
                      />
                    </div>

                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">
                        Período (meses)
                      </label>
                      <Input
                        type="number"
                        value={cfMonths}
                        onChange={(e) => setCfMonths(Math.min(60, Math.max(1, Number(e.target.value))))}
                        className="h-12"
                      />
                    </div>
                  </div>
                </div>

                {/* Results Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="card-premium rounded-xl p-6 text-center">
                    <p className="text-sm text-muted-foreground mb-2">Investimento</p>
                    <p className="stat-value text-2xl text-foreground">{formatCurrency(cfInitial)}</p>
                  </div>
                  <div className="card-premium rounded-xl p-6 text-center">
                    <p className="text-sm text-muted-foreground mb-2">Valor Final</p>
                    <p className="stat-value text-2xl text-success">
                      {formatCurrency(cashFlowData[cashFlowData.length - 1]?.accumulated || 0)}
                    </p>
                  </div>
                  <div className="card-premium rounded-xl p-6 text-center">
                    <p className="text-sm text-muted-foreground mb-2">Ganho Total</p>
                    <p className="stat-value text-2xl text-foreground">
                      {formatCurrency((cashFlowData[cashFlowData.length - 1]?.accumulated || 0) - cfInitial)}
                    </p>
                  </div>
                  <div className="card-premium rounded-xl p-6 text-center">
                    <p className="text-sm text-muted-foreground mb-2">Rentabilidade</p>
                    <p className="stat-value text-2xl text-secondary">
                      {(((cashFlowData[cashFlowData.length - 1]?.accumulated || 0) - cfInitial) / cfInitial * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>

                {/* Cash Flow Table */}
                <div className="card-premium rounded-xl p-6 overflow-x-auto">
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
                    Fluxo Mensal
                  </h3>
                  <table className="w-full min-w-[500px]">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Mês</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Ganho Mensal</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Saldo Acumulado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cashFlowData.slice(0, 12).map((row) => (
                        <tr key={row.month} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                          <td className="py-3 px-4 text-foreground">{row.month}</td>
                          <td className="py-3 px-4 text-right text-success">{formatCurrency(row.monthlyGain)}</td>
                          <td className="py-3 px-4 text-right font-semibold text-foreground">{formatCurrency(row.accumulated)}</td>
                        </tr>
                      ))}
                      {cfMonths > 12 && (
                        <tr className="border-b border-border/50">
                          <td className="py-3 px-4 text-muted-foreground text-center" colSpan={3}>
                            ... +{cfMonths - 12} meses
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
