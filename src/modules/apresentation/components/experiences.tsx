import Link from "next/link";

type ExperienceItem = {
  period: string;
  role: string;
  place?: { label: string; href?: string };
  current?: boolean;
};

const experiences: ExperienceItem[] = [
  {
    period: "ago. 2026 — presente",
    role: "Desenvolvedor RPA Júnior",
    place: { label: "Smarthis AI" },
    current: true,
  },
  {
    period: "ago. 2025 — jul. 2026",
    role: "Desenvolvedor RPA Júnior",
    place: { label: "Leilões PB", href: "https://www.leiloespb.com.br/" },
  },
  {
    period: "jan. 2024 — jan. 2025",
    role: "Desenvolvedor Full-Stack",
    place: { label: "Tempario", href: "https://www.tempario.com.br/" },
  },
  {
    period: "nov. 2022 — jan. 2024",
    role: "Desenvolvedor Front-end",
    place: { label: "Tempario", href: "https://www.tempario.com.br/" },
  },
  {
    period: "2020 — presente",
    role: "Manutenção de PCs/Notebooks (autônomo)",
    place: { label: "Padilha Tech", href: "https://www.instagram.com/padilha_tech/" },
  },
];

export function Experiences() {
  return (
    <div className="mt-10 flex flex-col gap-5">
      <h2 className="font-mono text-xs uppercase tracking-widest text-foreground/50 text-center xl:text-start">
        Experiência
      </h2>

      <ol className="flex flex-col border-l border-white/10 pl-5">
        {experiences.map((item) => (
          <li key={item.role + item.period} className="relative pb-6 last:pb-0">
            <span
              className={`absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full ${
                item.current ? "bg-accent" : "bg-accent/40"
              }`}
            />

            <span className="font-mono text-xs text-accent/80">
              {item.period}
            </span>

            <p className="text-foreground text-sm mt-0.5">
              <span className="font-medium">{item.role}</span>
              {item.place && (
                <>
                  {" "}
                  ·{" "}
                  {item.place.href ? (
                    <Link
                      href={item.place.href}
                      target="_blank"
                      className="text-foreground/70 hover:text-accent hover:underline"
                    >
                      {item.place.label}
                    </Link>
                  ) : (
                    <span className="text-foreground/70">
                      {item.place.label}
                    </span>
                  )}
                </>
              )}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
