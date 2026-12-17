import Link from "next/link";

const links = [
  { href: "/#about", label: "sobre" },
  { href: "/#ai", label: "ia" },
  { href: "/#stack", label: "stack" },
  { href: "/#projects", label: "projetos" },
  { href: "/#certificates", label: "certificações" },
];

export function Nav({ onClick }: { onClick?: () => void }) {
  return (
    <nav>
      <ul className="flex flex-col items-center xl:flex-row xl:items-center gap-6 xl:gap-1 mt-10 xl:mt-0 font-mono text-sm">
        {links.map((link, index) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onClick}
              className="flex items-center gap-1 px-3 py-2 rounded-full text-foreground/70 hover:text-foreground hover:bg-white/5 transition-colors"
            >
              <span className="text-accent">
                {String(index + 1).padStart(2, "0")}.
              </span>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
