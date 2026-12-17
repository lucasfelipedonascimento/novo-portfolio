"use client";

import { useQuery } from "@tanstack/react-query";
import { getRepos } from "../utils/get-repos";
import type { Project } from "../../../../types/Project";
import Link from "next/link";

export function List() {
  const { data, isLoading } = useQuery({
    enabled: true,
    queryKey: ["repos"],
    queryFn: getRepos,
  });

  return (
    <div className="flex flex-col">
      {isLoading && (
        <p className="font-mono text-sm text-foreground/50">
          $ buscando repositórios...
        </p>
      )}

      <ul className="divide-y divide-white/10 border-y border-white/10">
        {data?.map((project: Project) => {
          return (
            <li
              key={project.id}
              className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3"
            >
              <div className="flex flex-col">
                <Link
                  href={project.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground group-hover:text-accent hover:underline text-sm font-medium"
                >
                  {project.name}
                </Link>
                <p className="text-foreground/50 text-xs">
                  {project.description || "Sem descrição ainda"}
                </p>
              </div>

              <span className="font-mono text-[11px] text-foreground/40 shrink-0">
                atualizado em{" "}
                {new Date(project.updated_at).toLocaleDateString("pt-BR", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
