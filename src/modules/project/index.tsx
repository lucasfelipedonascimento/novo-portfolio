import { Featured } from "./components/featured";
import { List } from "./components/list";

export function Projects({ id }: { id: string }) {
  return (
    <div id={id} className="flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          projetos
        </span>
        <h2 className="text-2xl font-semibold text-foreground">
          Em destaque
        </h2>

        <Featured />
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="font-mono text-sm text-foreground/50">
          outros repositórios
        </h3>

        <List />
      </div>
    </div>
  );
}
