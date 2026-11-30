import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";

export interface WorkCardProps {
  /** Обкладинка: імпортований файл з `src/assets`. Обрізається під `aspect-cover`. */
  cover: StaticImageData;
  /** Назва роботи. */
  title: string;
  /** Короткий опис: одне речення про роботу. */
  description: string;
  /** Адреса сторінки кейсу. */
  href: string;
  /**
   * Вимкнена картка. Це `aria-disabled` без `href`: картка лишається у
   * фокусі, але нікуди не веде.
   */
  disabled?: boolean;
  /** Пояснення внизу вимкненої картки; зв'язується через `aria-describedby`. */
  disabledReason?: string;
}

const base =
  "flex w-full flex-col rounded-card border border-line font-sans text-ink " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink";

/**
 * Картка роботи: обкладинка, назва, короткий опис. Уся картка є
 * одним посиланням; стани default, hover, focus і disabled.
 */
export function WorkCard({
  cover,
  title,
  description,
  href,
  disabled = false,
  disabledReason,
}: WorkCardProps) {
  const titleId = useId();
  const descriptionId = useId();
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const content = (
    <>
      <div className="relative aspect-cover overflow-hidden rounded-card">
        {/* Обкладинка декоративна: зміст картки передають назва й опис. */}
        <Image
          src={cover}
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className={`object-cover ${disabled ? "opacity-50" : ""}`}
        />
      </div>
      <div className="flex flex-col gap-2 p-4">
        <h3
          id={titleId}
          className={`text-lead ${disabled ? "text-ink-muted" : "text-primary group-hover:underline"}`}
        >
          {title}
        </h3>
        <p id={descriptionId} className="text-caption text-ink-muted">
          {description}
        </p>
        {hasReason && (
          <p id={reasonId} className="text-caption text-ink">
            {disabledReason}
          </p>
        )}
      </div>
    </>
  );

  if (disabled) {
    return (
      <a
        role="link"
        aria-disabled="true"
        aria-labelledby={titleId}
        aria-describedby={
          hasReason ? `${descriptionId} ${reasonId}` : descriptionId
        }
        tabIndex={0}
        className={`${base} cursor-not-allowed bg-transparent`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={`group ${base} bg-surface hover:border-accent`}
    >
      {content}
    </Link>
  );
}
