import Image from "next/image";

type LogoProps = {
  inverted?: boolean;
  /** Navbar için beyaz arka planlı logo */
  navbar?: boolean;
  size?: "default" | "lg" | "footer";
  href?: string;
  priority?: boolean;
};

const NAVBAR_LOGO = {
  src: "/beyazarkaplanlogo.jpg",
  width: 1000,
  height: 1000,
} as const;

const sizeClassName = {
  default: "max-h-10 w-auto max-w-[10rem]",
  lg: "max-h-14 w-auto max-w-[12rem] sm:max-h-16",
  footer: "max-h-20 w-auto max-w-[16rem] sm:max-h-[5.5rem] sm:max-w-[20rem]",
} as const;

export function Logo({
  inverted = false,
  navbar = false,
  size = "default",
  href = "/#ana-sayfa",
  priority = false,
}: LogoProps) {
  const logoSrc = navbar
    ? NAVBAR_LOGO.src
    : inverted
      ? "/beyazseffaflogo.png"
      : "/renkliseffaf.png";

  const imageWidth = navbar ? NAVBAR_LOGO.width : size === "footer" ? 320 : 220;
  const imageHeight = navbar ? NAVBAR_LOGO.height : size === "footer" ? 88 : 64;

  return (
    <a
      href={href}
      className={`group inline-flex shrink-0 items-center transition-all duration-300 ${
        navbar ? "h-full w-full max-h-full items-center justify-center" : ""
      }`}
      aria-label="Limia Dijital ana sayfa"
    >
      <Image
        src={logoSrc}
        alt="Limia Dijital logosu"
        width={imageWidth}
        height={imageHeight}
        priority={priority || size === "lg" || size === "footer" || navbar}
        loading={priority || size === "lg" || size === "footer" || navbar ? "eager" : undefined}
        sizes={
          navbar
            ? "(max-width: 640px) 116px, (max-width: 1024px) 132px, 248px"
            : size === "footer"
              ? "320px"
              : "220px"
        }
        className={`transition-transform duration-300 group-hover:scale-[1.02] ${
          navbar
            ? "h-full max-h-full w-auto max-w-full object-contain object-center max-lg:scale-[1.22] sm:max-lg:scale-[1.28] lg:h-full lg:w-full lg:max-w-none lg:scale-[1.55]"
            : `object-contain ${sizeClassName[size]}`
        }`}
        style={
          navbar
            ? { width: "auto", height: "auto", maxHeight: "100%" }
            : { width: "auto", height: "auto" }
        }
      />
    </a>
  );
}
