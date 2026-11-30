"use client";

import { useEffect, useId, useRef, useState } from "react";
import { HoverLabel } from "@/components/Navigation/Navigation";

export const languages = [
  { code: "uk", label: "UA", name: "Українська" },
  { code: "en", label: "EN", name: "English" },
  { code: "de", label: "DE", name: "Deutsch" },
] as const;

export type LanguageCode = (typeof languages)[number]["code"];

export interface LanguageProps {
  /** Код поточної мови. */
  value?: LanguageCode;
  /** Викликається, коли вибрали іншу мову. */
  onChange?: (code: LanguageCode) => void;
  /** Назва перемикача для скрінрідера. */
  ariaLabel?: string;
}

const itemBase =
  "group cursor-pointer font-sans text-caption rounded-card px-3 py-3 " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink";

/**
 * Перемикач мови сайту: кнопка з поточною мовою, під нею випадний список
 * доступних мов. Лише повідомляє про вибір; тексти сторінки не перекладає.
 */
export function Language({
  value = "uk",
  onChange,
  ariaLabel = "Мова сайту",
}: LanguageProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const current =
    languages.find((language) => language.code === value) ?? languages[0];

  useEffect(() => {
    if (!open) return;

    // Список закривається, коли клацнули або перейшли фокусом поза нього.
    const handleOutside = (event: Event) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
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
    <div ref={rootRef} className="relative inline-block">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${ariaLabel}: ${current.label}, ${current.name}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className={`${itemBase} flex items-center gap-2 text-ink`}
      >
        <HoverLabel>{current.label}</HoverLabel>
        <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      <ul
        id={listId}
        className={[
          open ? "flex" : "hidden",
          // absolute: список лягає поверх контенту й не зсуває сторінку.
          "absolute top-full right-0 z-10 mt-2 flex-col gap-2 p-2",
          "rounded-card border border-ink-muted bg-surface",
        ].join(" ")}
      >
        {languages.map((language) => {
          const active = language.code === current.code;
          return (
            <li key={language.code}>
              <button
                type="button"
                lang={language.code}
                aria-label={`${language.label}, ${language.name}`}
                aria-current={active ? "true" : undefined}
                onClick={() => {
                  setOpen(false);
                  buttonRef.current?.focus();
                  if (!active) onChange?.(language.code);
                }}
                className={`${itemBase} block w-full ${active ? "text-primary" : "text-ink"}`}
              >
                <HoverLabel active={active}>{language.label}</HoverLabel>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
