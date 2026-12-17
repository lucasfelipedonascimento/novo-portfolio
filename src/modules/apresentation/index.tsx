import { Curriculum } from "./components/curriculum";
import { Experiences } from "./components/experiences";
import { Diploma } from "./components/diploma";
import { Photo } from "./components/photo";
import Link from "next/link";

const stats = [
  { value: "4+", label: "anos em tecnologia" },
  { value: "2", label: "produtos próprios no ar" },
  { value: "100%", label: "código com apoio de IA" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lucasfelipedonascimento" },
  { label: "GitHub", href: "https://github.com/lucasfelipedonascimento" },
  { label: "YouTube", href: "https://www.youtube.com/@automatizaaiii" },
];

export function Apresentation({ id }: { id: string }) {
  return (
    <div id={id} className="relative pt-28 xl:pt-44 pb-20 px-6 xl:px-10">
      <div className="pointer-events-none absolute inset-0 bg-glow" />

      <div className="relative max-w-7xl mx-auto flex flex-col xl:flex-row xl:items-center gap-12 xl:gap-16">
        <div className="flex flex-col gap-5 xl:w-3/5 items-center xl:items-start text-center xl:text-left">
          <span className="font-mono text-xs uppercase tracking-widest text-accent border border-accent/30 rounded-full px-3 py-1">
            disponível para novos projetos
          </span>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-semibold leading-[1.1] max-w-2xl">
            Lucas Felipe
            <br />
            <span className="text-foreground/50">dev RPA & full-stack</span>{" "}
            <span className="text-accent">potencializado por IA</span>
          </h1>

          <p className="text-foreground/70 max-w-xl text-base xl:text-lg">
            Bacharel em Ciência da Computação, hoje desenvolvo e mantenho
            automações em produção com Power Automate, Power Apps e
            integrações por API. Antes disso, atuei como dev full-stack
            (React, Next.js, Node.js). Com IA, construí produtos completos do
            zero: a plataforma{" "}
            <span className="text-foreground font-medium">Doulandia</span>,
            a{" "}
            <span className="text-foreground font-medium">
              AutomatizaAÍ RPA Lab
            </span>{" "}
            e o <span className="text-foreground font-medium">Órbita</span>.
            Uso Claude Code e Gemini como parte real do meu fluxo de
            trabalho, não como atalho.
          </p>

          <div className="flex flex-wrap justify-center xl:justify-start gap-3 mt-1">
            <Diploma />
            <Curriculum />

            <Link
              href="mailto:lucas.fel.dev@gmail.com"
              target="_blank"
              className="font-mono text-sm bg-accent text-ink-900 rounded-full px-4 py-2 font-medium hover:bg-accent-soft transition-colors"
            >
              falar comigo →
            </Link>
          </div>

          <div className="flex flex-wrap justify-center xl:justify-start gap-4 font-mono text-xs text-foreground/50">
            {socials.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                {social.label}
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 w-full max-w-md mt-6 pt-6 border-t border-white/10">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center xl:text-left">
                <p className="text-2xl font-semibold text-accent">
                  {stat.value}
                </p>
                <p className="text-xs text-foreground/50 mt-1 text-balance">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <Experiences />
        </div>

        <div className="xl:w-2/5 flex justify-center">
          <Photo />
        </div>
      </div>
    </div>
  );
}
