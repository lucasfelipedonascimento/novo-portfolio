import Link from "next/link";
import { certifications } from "./utils/certifications";

const education = [
  {
    id: 1,
    title: "Bacharelado em Ciência da Computação",
    place: "Centro Universitário de João Pessoa (UNIPÊ)",
    status: "Concluído em 2024",
  },
  {
    id: 2,
    title: "MBA em BI e Big Data",
    place: "Centro Universitário de João Pessoa (UNIPÊ)",
    status: "Em andamento",
  },
];

export function Certification({ id }: { id: string }) {
  return (
    <div id={id} className="flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          formação
        </span>
        <h2 className="text-2xl font-semibold text-foreground">
          Trajetória acadêmica
        </h2>

        <ul className="flex flex-col gap-3">
          {education.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border border-white/10 bg-ink-800/60 p-4"
            >
              <p className="text-foreground font-medium text-sm">
                {item.title}
              </p>
              <p className="text-foreground/60 text-xs mt-1">{item.place}</p>
              <span className="font-mono text-[11px] text-accent/80 mt-2 inline-block">
                {item.status}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-6">
        <h3 className="font-mono text-sm text-foreground/50">
          cursos e certificações
        </h3>

        <ul className="flex flex-col border-l border-white/10 pl-5">
          {certifications.map((certification) => {
            return (
              <li key={certification.id} className="relative pb-6 last:pb-0">
                <span className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-accent/60" />

                <Link
                  href={certification.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-accent hover:underline text-base font-medium"
                >
                  {certification.title}
                </Link>
                <p className="text-foreground/60 text-sm mt-1 max-w-[600px]">
                  {certification.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
