import Image from "next/image";

type LogoProps = {
  inverted?: boolean;
  size?: "default" | "lg";
  href?: string;
};

const sizeClassName = {
  default: "h-10 w-auto",
  lg: "h-14 w-auto sm:h-16",
} as const;

export function Logo({ inverted = false, size = "default", href = "#ana-sayfa" }: LogoProps) {
  const logoSrc = inverted ? "/beyazseffaflogo.png" : "/renkliseffaf.png";

  return (
    <a
      href={href}
      className="group inline-flex items-center transition-all duration-300"
      aria-label="Limia Dijital ana sayfa"
    >
      <Image
        src={logoSrc}
        alt="Limia Dijital logosu"
        width={220}
        height={64}
        priority={size === "lg"}
        className={`object-contain transition-transform duration-300 group-hover:scale-[1.02] ${sizeClassName[size]}`}
      />
    </a>
  );
}
