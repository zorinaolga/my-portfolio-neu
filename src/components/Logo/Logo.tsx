import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import logo from "@/assets/logo.svg";

export interface LogoProps {
  /** Адреса, куди веде логотип. */
  href?: string;
  /** Назва посилання для скрінрідера (alt картинки). */
  label?: string;
  /**
   * Вимкнений логотип. Це `aria-disabled` без `href`: елемент лишається у
   * фокусі, але нікуди не веде.
   */
  disabled?: boolean;
  /** Пояснення під вимкненим логотипом; зв'язується через `aria-describedby`. */
  disabledReason?: string;
}

const base =
  "block w-fit shrink-0 border-b-2 border-transparent " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink";

/** Логотип сайту: знак з літер О та З, який веде на головну. */
export function Logo({
  href = "/",
  label = "Olha Zorina, на головну",
  disabled = false,
  disabledReason,
}: LogoProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const image = (
    <Image
      src={logo}
      alt={label}
      loading="eager"
      className={`aspect-logo h-16 w-auto ${disabled ? "opacity-50" : ""}`}
    />
  );

  if (!disabled) {
    return (
      <Link href={href} className={`${base} hover:border-accent`}>
        {image}
      </Link>
    );
  }

  const link = (
    <a
      role="link"
      aria-disabled="true"
      aria-describedby={hasReason ? reasonId : undefined}
      tabIndex={0}
      className={`${base} cursor-not-allowed`}
    >
      {image}
    </a>
  );

  if (!hasReason) return link;

  return (
    <div className="flex flex-col items-start gap-2">
      {link}
      <p id={reasonId} className="font-sans text-caption text-ink-muted">
        {disabledReason}
      </p>
    </div>
  );
}
