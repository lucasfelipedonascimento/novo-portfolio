import Link from "next/link";

export function Diploma() {
  return (
    <Link
      href="/documents/diploma.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="font-mono text-sm text-foreground/80 border border-white/15 rounded-full px-4 py-2 hover:text-accent hover:border-accent/50 transition-colors"
    >
      ./diploma.pdf
    </Link>
  );
}
