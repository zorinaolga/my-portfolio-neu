"use client";

import Link from "next/link";
import { useId, type ComponentPropsWithoutRef, type MouseEvent } from "react";

export type ButtonVariant = "primary" | "secondary" | "text";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends Omit<ComponentPropsWithoutRef<"button">, "disabled"> {
  /** Вигляд кнопки: основна, другорядна або текстова. */
  variant?: ButtonVariant;
  /** Розмір: звичайний або великий. */
  size?: ButtonSize;
  /**
   * Вимкнена кнопка. Це `aria-disabled`, а не атрибут `disabled`:
   * кнопка лишається у фокусі, клік не спрацьовує.
   */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою; зв'язується через `aria-describedby`. */
  disabledReason?: string;
  /** Адреса. З нею кнопка стає посиланням (`<a>`) з тим самим виглядом. */
  href?: string;
  /** Вирівнювання вимкненої кнопки та її пояснення: ліворуч або по центру. */
  align?: "start" | "center";
  /** Куди дивиться стрілка текстової кнопки: праворуч (після тексту) або ліворуч (перед текстом). */
  arrowDirection?: "right" | "left";
}

const base =
  "inline-flex items-center justify-center border-2 bg-transparent font-sans uppercase rounded-control " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink";

const sizes: Record<ButtonSize, string> = {
  md: "px-4 py-3 text-caption",
  lg: "px-4 py-3 text-caption md:px-8 md:py-4 md:text-body",
};

// Спочатку жирніший текст із трекінгом, при наведенні слова звужуються.
const wideText = "not-hover:font-strong not-hover:tracking-hover";
const wideDisabled = "font-strong tracking-hover";

// Обводка при наведенні товщає всередину (inset-ring), тому кнопка не стрибає.
const variants: Record<ButtonVariant, { active: string; disabled: string }> = {
  primary: {
    active: `cursor-pointer border-accent text-ink inset-ring-accent hover:inset-ring-2 ${wideText}`,
    disabled: `border-line text-ink-muted cursor-not-allowed ${wideDisabled}`,
  },
  secondary: {
    active: `cursor-pointer border-ink-muted text-ink inset-ring-ink-muted hover:inset-ring-2 ${wideText}`,
    disabled: `border-line text-ink-muted cursor-not-allowed ${wideDisabled}`,
  },
  text: {
    active: `cursor-pointer border-transparent text-primary ${wideText}`,
    disabled: `border-transparent text-ink-muted cursor-not-allowed ${wideDisabled}`,
  },
};

// Фігурна стрілка текстової кнопки: прикраса, скрінрідер її не читає.
function Arrow({ direction }: { direction: "right" | "left" }) {
  const left = direction === "left";
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 48 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block h-icon-sm w-icon-lg align-middle ${left ? "mr-3 -scale-x-100" : "ml-3"}`}
    >
      <path d="M2 12h43" />
      <path d="M34 4c2 5 6 7 11 8-5 1-9 3-11 8" />
    </svg>
  );
}

/**
 * Кнопка дизайн-системи: три варіанти, два розміри, стани default,
 * hover, focus і disabled.
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  href,
  align = "start",
  arrowDirection = "right",
  className,
  onClick,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const describedBy = hasReason ? reasonId : rest["aria-describedby"];

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const classes = [
    base,
    sizes[size],
    disabled ? variants[variant].disabled : variants[variant].active,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // У текстової стрілка стоїть у рядку після останнього слова, тому кожен
  // рядок лишається по центру кнопки, на скільки б рядків не переносився текст.
  let label = children;
  if (variant === "text") {
    const left = arrowDirection === "left";
    const arrow = <Arrow direction={arrowDirection} />;
    if (typeof children === "string") {
      // Стрілка тримається за крайнє слово: останнє (праворуч) або перше (ліворуч).
      const cut = left ? Math.max(children.indexOf(" "), 0) : children.lastIndexOf(" ") + 1;
      const head = children.slice(0, cut);
      const tail = children.slice(cut);
      label = left ? (
        <>
          <span className="whitespace-nowrap">
            {arrow}
            {head}
          </span>
          {tail}
        </>
      ) : (
        <>
          {head}
          <span className="whitespace-nowrap">
            {tail}
            {arrow}
          </span>
        </>
      );
    } else {
      label = left ? (
        <>
          {arrow}
          {children}
        </>
      ) : (
        <>
          {children}
          {arrow}
        </>
      );
    }
  }

  const content = (
    // Невидима копія тримає місце під жирний широкий текст, щоб кнопка не росла.
    // items-center: копії можуть займати різну кількість рядків.
    <span className="grid items-center justify-items-center text-center">
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 font-strong tracking-hover"
      >
        {label}
      </span>
      <span className="col-start-1 row-start-1">{label}</span>
    </span>
  );

  // Атрибути посилання; `type` йому не потрібен.
  const linkProps = rest as unknown as ComponentPropsWithoutRef<"a">;

  let button;
  if (href === undefined) {
    button = (
      <button
        {...rest}
        type={type}
        aria-disabled={disabled || undefined}
        aria-describedby={describedBy}
        onClick={handleClick}
        className={classes}
      >
        {content}
      </button>
    );
  } else if (disabled) {
    // Вимкнене посилання: без `href`, але лишається у фокусі.
    button = (
      <a
        {...linkProps}
        role="link"
        aria-disabled="true"
        aria-describedby={describedBy}
        tabIndex={0}
        className={classes}
      >
        {content}
      </a>
    );
  } else {
    button = (
      <Link
        {...linkProps}
        href={href}
        onClick={onClick as unknown as ComponentPropsWithoutRef<"a">["onClick"]}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  if (!hasReason) return button;

  return (
    <div
      className={`inline-flex flex-col gap-2 ${align === "center" ? "items-center text-center" : "items-start"}`}
    >
      {button}
      <p id={reasonId} className="font-sans text-caption text-ink-muted">
        {disabledReason}
      </p>
    </div>
  );
}
