import { SiClaude, SiGooglegemini } from "react-icons/si";

const steps = [
  {
    index: "01",
    title: "Planejar",
    tool: "Claude Code",
    description:
      "Desenho a arquitetura, quebro a feature em etapas e alinho decisões de produto antes de escrever a primeira linha.",
  },
  {
    index: "02",
    title: "Construir",
    tool: "Claude Code + Gemini",
    description:
      "Implemento junto com agentes de IA no terminal, revisando cada diff — testes, migrações e integrações incluídos.",
  },
  {
    index: "03",
    title: "Revisar",
    tool: "Claude + segunda opinião",
    description:
      "Reviso segurança, performance e edge cases com um segundo modelo antes do deploy, sem abrir mão de entender o próprio código.",
  },
];

const tools = [
  { name: "Claude Code", icon: SiClaude },
  { name: "Claude (Sonnet/Opus)", icon: SiClaude },
  { name: "Gemini", icon: SiGooglegemini },
];

export function AiWorkflow({ id }: { id: string }) {
  return (
    <section id={id} className="max-w-7xl mx-auto px-6 xl:px-10 py-20">
      <div className="flex flex-col items-center xl:items-start gap-3 text-center xl:text-left mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          desenvolvimento com ia
        </span>
        <h2 className="text-2xl xl:text-3xl font-semibold">
          Programo ao lado de agentes de IA, todos os dias
        </h2>
        <p className="text-foreground/70 max-w-2xl">
          Doulandia, AutomatizaAÍ RPA LAB e Órbita foram construídos com
          Claude Code como parceiro de desenvolvimento, do planejamento à
          revisão de código — não só para gerar trechos soltos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {steps.map((step) => (
          <div
            key={step.index}
            className="rounded-2xl border border-white/10 bg-ink-800/60 p-6 flex flex-col gap-3"
          >
            <span className="font-mono text-sm text-accent">{step.index}</span>
            <h3 className="text-lg font-semibold">{step.title}</h3>
            <p className="text-sm text-foreground/70">{step.description}</p>
            <span className="font-mono text-xs text-foreground/40 mt-auto pt-2">
              {step.tool}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center xl:justify-start gap-3">
        {tools.map((tool) => (
          <span
            key={tool.name}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-foreground/80"
          >
            <tool.icon size={16} className="text-accent" />
            {tool.name}
          </span>
        ))}

        <span className="rounded-full border border-dashed border-white/15 px-4 py-2 text-sm text-foreground/50">
          + outros modelos de IA
        </span>
      </div>
    </section>
  );
}
