type LogoProps = {
  inverted?: boolean;
};

export function Logo({ inverted = false }: LogoProps) {
  return (
    <a
      href="#ana-sayfa"
      className="group inline-flex items-center gap-3 transition-all duration-300"
      aria-label="Limia Dijital ana sayfa"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-bold tracking-tight text-white shadow-soft-orange transition-all duration-300 group-hover:scale-105">
        LD
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-lg font-bold tracking-tight transition-all duration-300 ${
            inverted ? "text-white" : "text-limia-dark"
          }`}
        >
          Limia
        </span>
        <span
          className={`text-xs font-bold uppercase tracking-[0.28em] transition-all duration-300 ${
            inverted ? "text-white/70" : "text-limia-dark/60"
          }`}
        >
          Dijital
        </span>
      </span>
    </a>
  );
}
