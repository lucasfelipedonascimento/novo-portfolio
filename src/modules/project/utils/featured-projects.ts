export type FeaturedProject = {
  id: number;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  url?: string;
  status: "No ar" | "Em desenvolvimento";
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: 1,
    name: "Doulandia",
    tagline: "Plataforma que conecta doulas e gestantes",
    description:
      "Acompanha a jornada da gestação ao pós-parto: perfil profissional, rede social (publicações, instantes e lives), chat, agenda, contratos de serviço, registros de parto e assinatura paga em planos para doulas via Stripe. Dados de saúde, então privacidade e LGPD são requisito do produto.",
    stack: [
      "Next.js",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "React Native",
      "Three.js",
      "Stripe",
      "Fly.io",
    ],
    url: "https://app.doulandia.com.br",
    status: "No ar",
  },
  {
    id: 2,
    name: "AutomatizaAÍ RPA LAB",
    tagline: "Plataforma interativa para aprender RPA na prática",
    description:
      "Canvas visual para arrastar e conectar blocos, execução passo a passo com variáveis e logs, pontuação e histórico de progresso. Trilhas Iniciante, Intermediário e Avançado, com mais de 50 ações de automação (listas, planilhas, APIs, JSON e tratamento de erros) e painel administrativo completo.",
    stack: ["Next.js", "TypeScript", "Express", "Prisma", "PostgreSQL", "Tailwind"],
    url: "https://automatizaaitech.com.br",
    status: "Em desenvolvimento",
  },
  {
    id: 3,
    name: "Órbita",
    tagline: "Matemática gamificada para quem tem TDAH",
    description:
      "Plataforma de aprendizado de matemática do básico até os conceitos usados em IA, pensada para brasileiros com déficit de atenção, da infância à vida adulta, com gamificação e foco em perder o medo da matemática.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    status: "Em desenvolvimento",
  },
];
