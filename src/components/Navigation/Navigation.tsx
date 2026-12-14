"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export interface NavigationItem {
  /** Напис пункту. */
  label: string;
  /** Адреса, куди веде пункт. */
  href: string;
}

export const defaultNavigationItems: NavigationItem[] = [
  { label: "Веб-дизайн", href: "/#works" },
  { label: "ШІ Контент", href: "/#ai-content" },
  { label: "Про мене", href: "/#about" },
  { label: "Контакти", href: "/#contact" },
];

export interface NavigationProps {
  /** Пункти меню. */
  items?: NavigationItem[];
  /** `href` пункту поточної сторінки; він отримує `aria-current="page"`. */
  activeHref?: string;
  /** Напис кнопки, що відкриває меню на вузькому екрані. */
  menuLabel?: string;
  /** Назва меню для скрінрідера. */
  ariaLabel?: string;
  /**
   * Налаштування сайту (наприклад, перемикач мови): на широкому екрані після
   * пунктів, на вузькому внизу відкритого меню під роздільником.
   */
  extra?: ReactNode;
  /**
   * Вимкнене меню: пункти й кнопка меню мають `aria-disabled`, лишаються у
   * фокусі, але нікуди не ведуть і нічого не відкривають.
   */
  disabled?: boolean;
  /** Пояснення під вимкненим меню; зв'язується через `aria-describedby`. */
  disabledReason?: string;
}

const interactive =
  "font-sans text-caption rounded-control " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink";

const itemBase = `${interactive} block px-3 py-2 lg:py-3 xl:px-4`;
// group вмикає hover напису (HoverLabel), тому вимкнені елементи його не мають.
const itemDisabled = "cursor-not-allowed text-ink-muted";
const itemDefault = "text-ink";
const itemActive = "text-primary";
// Активний пункт одразу більший і жирніший, щоб не покладатися лише на колір.

/**
 * Напис, що на hover стає більшим і жирнішим; підкреслений на hover і
 * focus. Невидима копія тримає місце під більший текст, тому сусіди не
 * зсуваються.
 */
export function HoverLabel({
  children,
  active = false,
}: {
  children: string;
  active?: boolean;
}) {
  return (
    <span className="grid items-center justify-items-center whitespace-nowrap max-lg:justify-items-start">
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 text-lead max-lg:text-caption max-lg:font-strong">
        {children}
      </span>
      <span
        className={`col-start-1 row-start-1 group-hover:underline group-focus-visible:underline lg:group-hover:text-lead ${active ? "text-lead max-lg:text-caption max-lg:font-strong" : ""}`}
      >
        {children}
      </span>
    </span>
  );
}

/**
 * Меню сайту. На широкому екрані пункти стоять у ряд, на вузькому
 * ховаються під кнопку й відкриваються поверх контенту.
 */
export function Navigation({
  items = defaultNavigationItems,
  activeHref,
  menuLabel = "Меню",
  ariaLabel = "Головне меню",
  extra,
  disabled = false,
  disabledReason,
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const expanded = open && !disabled;
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);
  const describedBy = hasReason ? reasonId : undefined;
  const listId = useId();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      // Фокус повертається на кнопку, щоб не загубитись у схованому меню.
      navRef.current?.querySelector("button")?.focus();
    };

    // Меню закривається, коли торкнулися, клацнули або перейшли фокусом поза нього.
    const handleOutside = (event: Event) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("focusin", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("focusin", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      className={`relative flex ${hasReason ? "flex-col items-end gap-2" : "justify-end"}`}
    >
      <div className="lg:hidden">
        {/* Не Button: її hover має заливку, якої в меню немає. */}
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          aria-disabled={disabled || undefined}
          aria-describedby={describedBy}
          onClick={() => {
            if (!disabled) setOpen((value) => !value);
          }}
          className={`${interactive} border-2 px-3 py-2 ${
            disabled
              ? `${itemDisabled} border-line`
              : "group cursor-pointer border-ink-muted text-ink"
          }`}
        >
          <HoverLabel>{menuLabel}</HoverLabel>
        </button>
      </div>
      <div
        id={listId}
        className={[
          expanded ? "flex" : "hidden",
          "flex-col gap-2 lg:flex lg:flex-row lg:items-center",
          // Панель на вузькому екрані: absolute, тому не зсуває сторінку.
          "max-lg:absolute max-lg:top-full max-lg:right-0 max-lg:z-10 max-lg:mt-2",
          "max-lg:w-max max-lg:rounded-card max-lg:border max-lg:border-ink-muted",
          "max-lg:bg-surface max-lg:p-2",
        ].join(" ")}
      >
        <ul className="flex flex-col gap-2 lg:flex-row">
          {items.map((item) => {
            const active = item.href === activeHref;
            const label = (
              <HoverLabel active={active}>{item.label}</HoverLabel>
            );
            return (
              <li key={item.label}>
                {disabled ? (
                  <a
                    role="link"
                    aria-disabled="true"
                    aria-current={active ? "page" : undefined}
                    aria-describedby={describedBy}
                    tabIndex={0}
                    className={`${itemBase} ${itemDisabled}`}
                  >
                    {label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`${itemBase} group ${active ? itemActive : itemDefault}`}
                  >
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        {/* Налаштування: у ряду після пунктів, на телефоні під роздільником. */}
        {extra && (
          <div className="max-lg:border-t max-lg:border-line max-lg:pt-2">
            {extra}
          </div>
        )}
      </div>
      {hasReason && (
        <p id={reasonId} className="font-sans text-caption text-ink-muted">
          {disabledReason}
        </p>
      )}
    </nav>
  );
}
