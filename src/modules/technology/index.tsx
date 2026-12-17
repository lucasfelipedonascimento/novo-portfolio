import { IoLogoCss3, IoLogoHtml5 } from "react-icons/io";
import { FaJsSquare } from "react-icons/fa";
import { RiReactjsLine, RiNextjsLine, RiTailwindCssLine } from "react-icons/ri";
import { FaNodeJs, FaFigma } from "react-icons/fa6";
import {
  SiExpress,
  SiFastify,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiRender,
  SiZod,
  SiReacthookform,
  SiReactquery,
  SiChakraui,
  SiRadixui,
  SiCanva,
  SiJest,
  SiVitest,
  SiDocker,
  SiGithubactions,
  SiFlydotio,
  SiCloudflare,
  SiSupabase,
  SiGoogleappsscript,
  SiClaude,
  SiGooglegemini,
  SiThreedotjs,
  SiGoogle,
} from "react-icons/si";
import SharePoint from "../../../public/Microsoft_Office_SharePoint_(2019–2025).png";
import PowerAutomate from "../../../public/Microsoft_Power_Automate.png";
import PowerApp from "../../../public/Powerapps-logo.png";
import { TbSql } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import Image from "next/image";

const groups = [
  {
    label: "IA & automação",
    featured: true,
    items: [
      { icon: SiClaude, label: "Claude Code" },
      { icon: SiGooglegemini, label: "Gemini PRO" },
    ],
  },
  {
    label: "RPA & low-code",
    items: [
      { image: PowerAutomate, label: "Power Automate" },
      { image: PowerApp, label: "Power Apps" },
      { image: SharePoint, label: "SharePoint" },
      { icon: SiGoogleappsscript, label: "Google Apps Script" },
    ],
  },
  {
    label: "Frontend",
    items: [
      { icon: IoLogoHtml5, label: "HTML" },
      { icon: IoLogoCss3, label: "CSS" },
      { icon: FaJsSquare, label: "JavaScript" },
      { icon: RiReactjsLine, label: "React" },
      { icon: RiNextjsLine, label: "Next.js" },
      { icon: RiTailwindCssLine, label: "Tailwind" },
      { icon: SiChakraui, label: "Chakra UI" },
      { icon: SiRadixui, label: "Radix UI" },
      { icon: SiReactquery, label: "React Query" },
      { icon: SiReacthookform, label: "React Hook Form" },
      { icon: SiThreedotjs, label: "Three.js" },
    ],
  },
  {
    label: "Backend & dados",
    items: [
      { icon: FaNodeJs, label: "Node.js" },
      { icon: SiExpress, label: "Express" },
      { icon: SiFastify, label: "Fastify" },
      { icon: TbSql, label: "SQL" },
      { icon: SiPostgresql, label: "PostgreSQL" },
      { icon: SiMongodb, label: "MongoDB" },
      { icon: SiPrisma, label: "Prisma" },
      { icon: SiZod, label: "Zod" },
    ],
  },
  {
    label: "Infra & qualidade",
    items: [
      { icon: SiDocker, label: "Docker" },
      { icon: SiGithubactions, label: "GitHub Actions" },
      { icon: SiFlydotio, label: "Fly.io" },
      { icon: SiCloudflare, label: "Cloudflare" },
      { icon: SiSupabase, label: "Supabase" },
      { icon: SiRender, label: "Render" },
      { icon: SiJest, label: "Jest" },
      { icon: SiVitest, label: "Vitest" },
    ],
  },
  {
    label: "Ferramentas",
    items: [
      { icon: VscVscode, label: "VS Code" },
      { icon: SiClaude, label: "Claude Code Desktop" },
      { icon: SiGoogle, label: "Antigravity" },
      { icon: FaFigma, label: "Figma" },
      { icon: SiCanva, label: "Canva" },
    ],
  },
];

export function Technology({ id }: { id: string }) {
  return (
    <section id={id} className="max-w-7xl mx-auto px-6 xl:px-10 py-20">
      <div className="flex flex-col items-center xl:items-start gap-3 text-center xl:text-left mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          stack
        </span>
        <h2 className="text-2xl xl:text-3xl font-semibold">
          Ferramentas que uso no dia a dia
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {groups.map((group) => (
          <div
            key={group.label}
            className={`rounded-2xl border p-5 ${
              group.featured
                ? "border-accent/40 bg-accent/5"
                : "border-white/10 bg-ink-800/60"
            }`}
          >
            <span
              className={`font-mono text-xs uppercase tracking-wide ${
                group.featured ? "text-accent" : "text-foreground/50"
              }`}
            >
              {group.label}
            </span>

            <div className="flex flex-wrap gap-2 mt-3">
              {group.items.map((item) => (
                <span
                  key={item.label}
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-foreground/80"
                >
                  {"image" in item && item.image ? (
                    <Image src={item.image} alt={item.label} width={14} height={14} />
                  ) : "icon" in item && item.icon ? (
                    <item.icon size={14} />
                  ) : null}
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
