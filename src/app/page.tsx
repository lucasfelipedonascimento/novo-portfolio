import { Apresentation } from "@/modules/apresentation";
import { AiWorkflow } from "@/modules/ai";
import { Certification } from "@/modules/certification";
import { Projects } from "@/modules/project";
import { Technology } from "@/modules/technology";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Apresentation id="about" />

      <div className="border-t border-white/10">
        <AiWorkflow id="ai" />
      </div>

      <div className="border-t border-white/10">
        <Technology id="stack" />
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 xl:px-10 py-20 grid grid-cols-1 xl:grid-cols-2 gap-16">
          <Projects id="projects" />
          <Certification id="certificates" />
        </div>
      </div>

      <footer className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 xl:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="font-mono text-xs text-foreground/40">
            lucas.dev — construído com Next.js e Claude Code
          </p>
          <p className="font-mono text-xs text-foreground/40">
            © {new Date().getFullYear()} Lucas Felipe
          </p>
        </div>
      </footer>
    </div>
  );
}
