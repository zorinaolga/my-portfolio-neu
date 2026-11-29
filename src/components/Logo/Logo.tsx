import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.svg";

export interface LogoProps {
  /** Адреса, куди веде логотип. */
  href?: string;
  /** Назва посилання для скрінрідера (alt картинки). */
  label?: string;
}

/** Логотип сайту: знак з літер О та З, який веде на головну. */
export function Logo({ href = "/", label = "Olha Zorina, на головну" }: LogoProps) {
  return (
    <Link
      href={href}
      className="block w-fit shrink-0 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink"
    >
      <Image src={logo} alt={label} loading="eager" className="aspect-logo h-16 w-auto" />
    </Link>
  );
}
