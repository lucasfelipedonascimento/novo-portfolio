import Image from "next/image";
import Lucas from "../../../../public/lucas.png";

export function Photo() {
  return (
    <div className="relative mx-auto xl:mx-0 mt-16 xl:mt-0">
      <div className="absolute -inset-4 rounded-[2rem] bg-accent/20 blur-2xl" />

      <div className="relative rounded-[1.75rem] border border-white/10 bg-ink-800 p-2">
        <Image
          src={Lucas}
          alt="Imagem de Lucas"
          width={340}
          height={404}
          className="rounded-[1.4rem] object-cover"
          priority
        />
      </div>

      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 xl:left-4 xl:translate-x-0 flex items-center gap-2 rounded-full border border-white/10 bg-ink-800/95 px-4 py-2 shadow-lg whitespace-nowrap">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="font-mono text-xs text-foreground/80">
          aberto a novos projetos
        </span>
      </div>
    </div>
  );
}
