import Image from "next/image";
import Logo from "../../../public/logo-2.png";
import { Desktop } from "./desktop";
import { Mobile } from "./mobile";
import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10">
      <div className="absolute inset-0 -z-10 bg-ink-900/80 backdrop-blur-md" />

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 xl:px-10 h-20">
        <Link href="/" className="flex items-center gap-2">
          <Image src={Logo} width={40} height={52} alt="Logo" className="h-12 w-auto" />
          <span className="hidden sm:block font-mono text-sm text-foreground/70">
            lucas<span className="text-accent">.dev</span>
          </span>
        </Link>

        <Mobile />
        <Desktop />
      </div>
    </header>
  );
}
