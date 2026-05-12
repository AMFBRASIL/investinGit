export type RiskLevel = "baixo" | "médio" | "alto";
export type ProjectStatus = "captação" | "andamento" | "concluído";
export type ProjectCategory = "Tecnologia" | "IA" | "SaaS" | "Fintech" | "Real Estate Tech" | "CleanTech";

export interface Project {
  id: string;
  name: string;
  slug: string;
  category: ProjectCategory;
  description: string;
  executiveSummary: string;
  problem: string;
  businessModel: string;
  totalValue: number;
  raisedValue: number;
  percentRaised: number;
  availableValue: number;
  estimatedReturn: number; // ROI %
  paybackMonths: number;
  riskLevel: RiskLevel;
  status: ProjectStatus;
  minInvestment: number;
  investors: number;
  createdAt: string;
  expectedCompletion: string;
  highlights: string[];
  financialProjections: {
    year: number;
    revenue: number;
    profit: number;
  }[];
}

export const projects: Project[] = [
  {
    id: "1",
    name: "NeoBank AI",
    slug: "neobank-ai",
    category: "Fintech",
    description: "Banco digital com inteligência artificial para gestão financeira pessoal automatizada.",
    executiveSummary: "NeoBank AI é uma fintech revolucionária que utiliza machine learning para oferecer recomendações financeiras personalizadas, automatização de investimentos e análise preditiva de gastos para milhões de brasileiros.",
    problem: "87% dos brasileiros não conseguem gerenciar suas finanças adequadamente, resultando em endividamento e falta de planejamento para o futuro.",
    businessModel: "Modelo freemium com assinatura premium (R$29,90/mês) e receita de interchange em cartões. Parcerias B2B com empresas para gestão de benefícios.",
    totalValue: 5000000,
    raisedValue: 3750000,
    percentRaised: 75,
    availableValue: 1250000,
    estimatedReturn: 32,
    paybackMonths: 18,
    riskLevel: "médio",
    status: "captação",
    minInvestment: 10000,
    investors: 47,
    createdAt: "2024-01-15",
    expectedCompletion: "2026-06-01",
    highlights: [
      "Time com ex-executivos do Nubank e Itaú",
      "Tecnologia proprietária de ML",
      "100k usuários em beta teste",
      "Parceria estratégica com Visa"
    ],
    financialProjections: [
      { year: 2024, revenue: 2500000, profit: -500000 },
      { year: 2025, revenue: 12000000, profit: 2400000 },
      { year: 2026, revenue: 35000000, profit: 10500000 },
      { year: 2027, revenue: 80000000, profit: 28000000 }
    ]
  },
  {
    id: "2",
    name: "GreenLogix",
    slug: "greenlogix",
    category: "CleanTech",
    description: "Plataforma de logística sustentável com otimização de rotas por IA e frota elétrica.",
    executiveSummary: "GreenLogix combina inteligência artificial com sustentabilidade para revolucionar a logística urbana, reduzindo custos em 40% e emissões de carbono em 85%.",
    problem: "O setor de logística é responsável por 25% das emissões de CO2 urbanas, com rotas ineficientes e veículos poluentes.",
    businessModel: "SaaS B2B com cobrança por entrega processada. Marketplace de frota elétrica compartilhada entre operadores.",
    totalValue: 8000000,
    raisedValue: 5600000,
    percentRaised: 70,
    availableValue: 2400000,
    estimatedReturn: 28,
    paybackMonths: 24,
    riskLevel: "médio",
    status: "captação",
    minInvestment: 25000,
    investors: 32,
    createdAt: "2024-02-01",
    expectedCompletion: "2027-01-01",
    highlights: [
      "Contratos com Magazine Luiza e Mercado Livre",
      "Frota de 500 veículos elétricos",
      "Redução comprovada de 40% em custos",
      "Certificação B Corp em processo"
    ],
    financialProjections: [
      { year: 2024, revenue: 4000000, profit: -200000 },
      { year: 2025, revenue: 18000000, profit: 3600000 },
      { year: 2026, revenue: 45000000, profit: 13500000 },
      { year: 2027, revenue: 90000000, profit: 31500000 }
    ]
  },
  {
    id: "3",
    name: "MedSync Pro",
    slug: "medsync-pro",
    category: "SaaS",
    description: "Sistema integrado de gestão hospitalar com prontuário eletrônico e telemedicina.",
    executiveSummary: "MedSync Pro é a solução completa para digitalização de hospitais e clínicas, integrando prontuários, agendamento, telemedicina e faturamento em uma única plataforma.",
    problem: "60% dos hospitais brasileiros ainda utilizam sistemas legados ou papel, causando ineficiência, erros médicos e desperdício.",
    businessModel: "SaaS com licenciamento por número de leitos/consultórios. Receita adicional com módulos de telemedicina e integrações.",
    totalValue: 3000000,
    raisedValue: 3000000,
    percentRaised: 100,
    availableValue: 0,
    estimatedReturn: 45,
    paybackMonths: 14,
    riskLevel: "baixo",
    status: "andamento",
    minInvestment: 15000,
    investors: 28,
    createdAt: "2023-08-01",
    expectedCompletion: "2025-08-01",
    highlights: [
      "ISO 27001 certificado",
      "200 hospitais já utilizam",
      "Integração com ANS e SUS",
      "NPS de 78"
    ],
    financialProjections: [
      { year: 2024, revenue: 8000000, profit: 2400000 },
      { year: 2025, revenue: 20000000, profit: 8000000 },
      { year: 2026, revenue: 40000000, profit: 18000000 },
      { year: 2027, revenue: 70000000, profit: 35000000 }
    ]
  },
  {
    id: "4",
    name: "PropTech Hub",
    slug: "proptech-hub",
    category: "Real Estate Tech",
    description: "Marketplace imobiliário com tokenização de propriedades e investimento fracionado.",
    executiveSummary: "PropTech Hub democratiza o investimento imobiliário através da tokenização, permitindo que qualquer pessoa invista em imóveis premium a partir de R$100.",
    problem: "O mercado imobiliário brasileiro movimenta R$800bi/ano, mas é inacessível para 90% da população devido ao alto ticket mínimo.",
    businessModel: "Taxa de 2% sobre transações de tokens. Receita de gestão patrimonial de 0,5% a.a. sobre ativos sob custódia.",
    totalValue: 12000000,
    raisedValue: 4200000,
    percentRaised: 35,
    availableValue: 7800000,
    estimatedReturn: 38,
    paybackMonths: 20,
    riskLevel: "alto",
    status: "captação",
    minInvestment: 50000,
    investors: 18,
    createdAt: "2024-03-01",
    expectedCompletion: "2027-06-01",
    highlights: [
      "Regulamentação CVM aprovada",
      "R$50M em imóveis tokenizados",
      "Parceria com Loft e QuintoAndar",
      "Liquidez garantida via mercado secundário"
    ],
    financialProjections: [
      { year: 2024, revenue: 1500000, profit: -800000 },
      { year: 2025, revenue: 8000000, profit: 1600000 },
      { year: 2026, revenue: 25000000, profit: 7500000 },
      { year: 2027, revenue: 60000000, profit: 24000000 }
    ]
  },
  {
    id: "5",
    name: "AgriSense IoT",
    slug: "agrisense-iot",
    category: "Tecnologia",
    description: "Sensores IoT e análise preditiva para agricultura de precisão.",
    executiveSummary: "AgriSense combina IoT, drones e machine learning para otimizar a produção agrícola, aumentando produtividade em 35% e reduzindo uso de água e insumos em 50%.",
    problem: "O agronegócio brasileiro perde R$60bi/ano com ineficiência, pragas e desperdício de recursos hídricos.",
    businessModel: "Hardware as a Service com assinatura mensal. Análise de dados premium e consultoria agrônoma digital.",
    totalValue: 6000000,
    raisedValue: 6000000,
    percentRaised: 100,
    availableValue: 0,
    estimatedReturn: 52,
    paybackMonths: 12,
    riskLevel: "baixo",
    status: "concluído",
    minInvestment: 20000,
    investors: 41,
    createdAt: "2023-03-01",
    expectedCompletion: "2024-12-01",
    highlights: [
      "500.000 hectares monitorados",
      "Retorno médio de 52% para investidores",
      "Expansão para Argentina e Paraguai",
      "Prêmio AgTech Innovation 2024"
    ],
    financialProjections: [
      { year: 2023, revenue: 3000000, profit: 600000 },
      { year: 2024, revenue: 15000000, profit: 5250000 },
      { year: 2025, revenue: 35000000, profit: 14000000 },
      { year: 2026, revenue: 60000000, profit: 27000000 }
    ]
  },
  {
    id: "6",
    name: "EduFlow AI",
    slug: "eduflow-ai",
    category: "IA",
    description: "Plataforma de ensino adaptativo com IA que personaliza o aprendizado.",
    executiveSummary: "EduFlow utiliza IA generativa para criar jornadas de aprendizado únicas, aumentando retenção em 300% e reduzindo tempo de estudo em 40%.",
    problem: "O ensino tradicional tem taxa de conclusão de apenas 8% em cursos online, desperdiçando R$15bi/ano em treinamentos corporativos ineficazes.",
    businessModel: "B2B2C com licenciamento para universidades e empresas. Marketplace de cursos com revenue share de 30%.",
    totalValue: 4500000,
    raisedValue: 2700000,
    percentRaised: 60,
    availableValue: 1800000,
    estimatedReturn: 35,
    paybackMonths: 16,
    riskLevel: "médio",
    status: "captação",
    minInvestment: 15000,
    investors: 35,
    createdAt: "2024-01-20",
    expectedCompletion: "2026-03-01",
    highlights: [
      "Contrato com Ambev e Vale",
      "50.000 usuários ativos",
      "Integração com GPT-4 e Claude",
      "Metodologia validada por Harvard"
    ],
    financialProjections: [
      { year: 2024, revenue: 2000000, profit: -300000 },
      { year: 2025, revenue: 10000000, profit: 2500000 },
      { year: 2026, revenue: 28000000, profit: 9800000 },
      { year: 2027, revenue: 55000000, profit: 22000000 }
    ]
  },
  {
    id: "7",
    name: "Ibiunature Aqua Clube",
    slug: "ibiunature-aqua",
    category: "Real Estate Tech",
    description: "Empreendimento imobiliário de lazer em Ibiúna-SP com modelo de locação por temporada gerido por channel managers.",
    executiveSummary: "O Ibiunature Aqua Clube é um empreendimento imobiliário premium localizado em Ibiúna – SP, que combina natureza, lazer aquático e rentabilidade. Cada unidade de 160m² comporta até 10 hóspedes, operada via locação por temporada (Airbnb, Booking) com gestão profissional por channel managers.",
    problem: "Investidores conservadores a moderados buscam alternativas ao CDI bancário com lastro real e retorno superior, mas encontram poucas opções seguras no mercado imobiliário de lazer organizado.",
    businessModel: "Compra de unidades a R$ 500.000 cada. Operação via locação por temporada durante 3 anos com gestão profissional. Após regularização documental, possibilidade de venda com valorização de 30% a 50%.",
    totalValue: 10000000,
    raisedValue: 3500000,
    percentRaised: 35,
    availableValue: 6500000,
    estimatedReturn: 72,
    paybackMonths: 36,
    riskLevel: "baixo",
    status: "captação",
    minInvestment: 500000,
    investors: 7,
    createdAt: "2025-01-15",
    expectedCompletion: "2028-01-15",
    highlights: [
      "Locação por temporada com gestão profissional (Airbnb, Booking)",
      "Unidades de 160m² para até 10 hóspedes",
      "Localização estratégica em Ibiúna – SP",
      "Valorização estimada de 30% a 50% após 3 anos",
      "Receita conservadora de R$ 120.000/ano por unidade",
      "Retorno 2,4x superior ao CDI bancário"
    ],
    financialProjections: [
      { year: 2025, revenue: 120000, profit: 96000 },
      { year: 2026, revenue: 144000, profit: 115200 },
      { year: 2027, revenue: 168000, profit: 134400 },
    ]
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value}%`;
}
