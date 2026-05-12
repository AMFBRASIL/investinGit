import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { projects, formatCurrency } from "@/data/projects";
import heroAdvisor from "@/assets/hero-advisor.jpg";
import { 
  ArrowRight, 
  Shield, 
  BarChart3, 
  Users,
  ChevronRight,
  TrendingUp,
  Clock,
  Building2,
  CheckCircle,
  Play
} from "lucide-react";

export default function Index() {
  const featuredProjects = projects.filter(p => p.status === "captação").slice(0, 3);
  
  // Calculate global KPIs
  const totalInvested = projects.reduce((acc, p) => acc + p.raisedValue, 0);
  const activeProjects = projects.filter(p => p.status !== "concluído").length;
  const avgReturn = Math.round(projects.reduce((acc, p) => acc + p.estimatedReturn, 0) / projects.length);
  const avgPayback = Math.round(projects.reduce((acc, p) => acc + p.paybackMonths, 0) / projects.length);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section - XPI Style */}
      <section className="relative pt-20 lg:pt-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch min-h-[calc(100vh-6rem)]">
            
            {/* Left Content */}
            <div className="flex flex-col justify-center py-16 lg:py-24 lg:pr-16">
              <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-[1.1] tracking-tight">
                Invista em <span className="text-secondary">tecnologia</span> com quem entende do assunto
              </h1>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
                A plataforma que conecta investidores qualificados às melhores startups de tecnologia do Brasil. 
                Transparência, segurança e retornos acima do mercado.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/login">
                  <Button variant="gold" size="lg" className="gap-2 w-full sm:w-auto px-8">
                    Abrir minha conta
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/marketplace">
                  <Button variant="outline" size="lg" className="gap-2 w-full sm:w-auto px-8">
                    <Play className="w-4 h-4" />
                    Ver oportunidades
                  </Button>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-secondary" />
                  <span>CVM Regulamentado</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-secondary" />
                  <span>+2.400 investidores</span>
                </div>
              </div>
            </div>

            {/* Right - Image with Floating Stats */}
            <div className="relative flex items-end lg:items-center">
              {/* Main Image Container */}
              <div className="relative w-full">
                <img 
                  src={heroAdvisor} 
                  alt="Assessora de investimentos"
                  className="w-full h-auto lg:h-[600px] object-cover object-top rounded-t-3xl lg:rounded-3xl"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent lg:bg-gradient-to-r lg:from-background lg:via-transparent lg:to-transparent rounded-t-3xl lg:rounded-3xl" />

                {/* Floating Stats Card - Top */}
                <div className="absolute top-8 right-8 bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-5 shadow-xl hidden lg:block">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">ROI médio anual</p>
                      <p className="text-2xl font-bold text-foreground">37%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-success text-sm">
                    <CheckCircle className="w-4 h-4" />
                    <span>Acima da média de mercado</span>
                  </div>
                </div>

                {/* Floating Stats Card - Bottom */}
                <div className="absolute bottom-8 left-8 bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-5 shadow-xl hidden lg:block">
                  <p className="text-xs text-muted-foreground mb-1">Capital sob gestão</p>
                  <p className="text-3xl font-bold text-foreground">R$ 25M+</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    <span className="text-xs text-muted-foreground">{activeProjects} projetos ativos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPIs Section - XPI Style */}
      <section className="py-16 lg:py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <div className="text-center lg:text-left">
              <p className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                {formatCurrency(totalInvested).replace('R$', 'R$ ')}
              </p>
              <p className="text-sm text-muted-foreground">Capital total investido</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                {activeProjects}
              </p>
              <p className="text-sm text-muted-foreground">Projetos ativos</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="text-3xl lg:text-4xl font-bold text-secondary mb-2">
                {avgReturn}%
              </p>
              <p className="text-sm text-muted-foreground">Retorno médio anual</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                {avgPayback} meses
              </p>
              <p className="text-sm text-muted-foreground">Payback médio</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects - Clean Style */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6">
            <div>
              <h2 className="font-sans text-3xl lg:text-4xl font-bold text-foreground mb-3">
                Oportunidades em destaque
              </h2>
              <p className="text-muted-foreground max-w-xl">
                Projetos selecionados com captação aberta e alto potencial de retorno
              </p>
            </div>
            <Link to="/marketplace">
              <Button variant="outline" className="gap-2 group">
                Ver todos os projetos
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - XPI Style */}
      <section className="py-20 lg:py-28 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-sans text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Por que investir com a Investin?
            </h2>
            <p className="text-muted-foreground text-lg">
              Uma plataforma construída para investidores que buscam resultados
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5">
                <BarChart3 className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">Transparência</h3>
              <p className="text-sm text-muted-foreground">
                Acesso completo a métricas, projeções e documentação de cada projeto
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5">
                <Shield className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">Segurança</h3>
              <p className="text-sm text-muted-foreground">
                Contratos formalizados e compliance regulatório CVM
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5">
                <TrendingUp className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">Rentabilidade</h3>
              <p className="text-sm text-muted-foreground">
                Média de 37% a.a. de retorno, acima dos investimentos tradicionais
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5">
                <Building2 className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">Curadoria</h3>
              <p className="text-sm text-muted-foreground">
                Apenas 3% das startups passam pelo nosso processo de due diligence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works - Simple Steps */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-sans text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Comece a investir em 3 passos
            </h2>
            <p className="text-muted-foreground text-lg">
              Processo simples e 100% digital
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="relative">
              <div className="text-6xl font-bold text-secondary/20 mb-4">01</div>
              <h3 className="font-semibold text-xl text-foreground mb-2">Crie sua conta</h3>
              <p className="text-muted-foreground">
                Cadastro gratuito em menos de 2 minutos. Sem burocracia.
              </p>
            </div>
            
            <div className="relative">
              <div className="text-6xl font-bold text-secondary/20 mb-4">02</div>
              <h3 className="font-semibold text-xl text-foreground mb-2">Escolha projetos</h3>
              <p className="text-muted-foreground">
                Explore oportunidades e analise métricas detalhadas de cada projeto.
              </p>
            </div>
            
            <div className="relative">
              <div className="text-6xl font-bold text-secondary/20 mb-4">03</div>
              <h3 className="font-semibold text-xl text-foreground mb-2">Invista e acompanhe</h3>
              <p className="text-muted-foreground">
                Faça seu aporte e monitore seus rendimentos em tempo real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - XPI Style */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-sans text-3xl lg:text-4xl font-bold text-secondary-foreground mb-6">
              Pronto para começar a investir?
            </h2>
            <p className="text-secondary-foreground/80 text-lg mb-10">
              Abra sua conta gratuitamente e tenha acesso às melhores oportunidades de investimento em tecnologia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login">
                <Button size="lg" className="bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90 gap-2 px-8 w-full sm:w-auto">
                  Abrir conta grátis
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/simulator">
                <Button variant="outline" size="lg" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground/10 px-8 w-full sm:w-auto">
                  Simular investimento
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
