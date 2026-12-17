import Link from "next/link";
import { featuredProjects } from "../utils/featured-projects";

export function Featured() {
  return (
    <ul className="flex flex-col gap-4">
      {featuredProjects.map((project, index) => {
        return (
          <li
            key={project.id}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800/60 p-6 flex flex-col gap-3 transition-colors hover:border-accent/50"
          >
            <span className="absolute -top-4 -right-2 font-mono text-7xl font-bold text-white/[0.03] select-none">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="relative flex items-start justify-between gap-2">
              {project.url ? (
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-xl text-foreground group-hover:text-accent hover:underline"
                >
                  {project.name}
                </Link>
              ) : (
                <span className="font-semibold text-xl text-foreground">
                  {project.name}
                </span>
              )}

              <span className="shrink-0 font-mono text-[10px] uppercase tracking-wide text-accent border border-accent/40 rounded-full px-2 py-0.5">
                {project.status}
              </span>
            </div>

            <p className="relative font-mono text-xs text-foreground/50">
              {project.tagline}
            </p>

            <p className="relative text-sm text-foreground/80 max-w-2xl">
              {project.description}
            </p>

            <div className="relative flex flex-wrap gap-1.5 mt-1">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] text-foreground/70 bg-white/5 border border-white/10 rounded-full px-2 py-0.5"
                >
                  {tech}
                </span>
              ))}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
