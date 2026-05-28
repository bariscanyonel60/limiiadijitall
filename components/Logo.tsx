import Image from "next/image";

type LogoProps = {
  inverted?: boolean;
};

export function Logo({ inverted = false }: LogoProps) {
  const logoSrc = inverted ? "/beyazseffaflogo.png" : "/renkliseffaf.png";

  return (
    <a
      href="#ana-sayfa"
      className="group inline-flex items-center transition-all duration-300"
      aria-label="Limia Dijital ana sayfa"
    >
      <Image
        src={logoSrc}
        alt="Limia Dijital logosu"
        width={180}
        height={52}
        priority
        className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </a>
  );
}
