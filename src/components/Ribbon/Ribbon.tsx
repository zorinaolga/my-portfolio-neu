"use client";

import { useId, useState } from "react";

export interface RibbonProps {
  /** Слова або фрази стрічки, по черзі; між ними стоїть крапка. */
  items?: readonly string[];
  /** Чи рухається стрічка. Нерухома стрічка не має кнопки паузи. */
  moving?: boolean;
  /** Назва кнопки паузи для скрінрідера. */
  pauseLabel?: string;
  /** Назва кнопки запуску для скрінрідера. */
  playLabel?: string;
  /**
   * Вимкнена кнопка паузи (`aria-disabled`). Стрічка тоді стоїть: рух без
   * можливості його зупинити порушив би WCAG 2.2.2.
   */
  disabled?: boolean;
  /** Пояснення під вимкненою стрічкою; зв'язується через `aria-describedby`. */
  disabledReason?: string;
}

// Половина стрічки має бути ширшою за екран, тому список повторюється.
const REPEATS = 6;

/**
 * Декоративна стрічка з текстом на всю ширину. Сам текст не клікається;
 * єдина кнопка зупиняє й запускає рух (WCAG 2.2.2).
 */
export function Ribbon({
  items = ["UX/UI Design", "AI Content"],
  moving = true,
  pauseLabel = "Зупинити стрічку",
  playLabel = "Запустити стрічку",
  disabled = false,
  disabledReason,
}: RibbonProps) {
  const [paused, setPaused] = useState(false);
  const stopped = paused || disabled;
  const reasonId = useId();
  // Без кнопки пояснювати нічого.
  const hasReason = moving && disabled && Boolean(disabledReason);
  const half = Array.from({ length: REPEATS }, () => items).flat();

  const ribbon = (
    <div className="flex w-full items-center bg-accent text-ink">
      <div aria-hidden="true" className="min-w-0 flex-1 overflow-hidden py-4">
        {/* Дві однакові половини: зсув на половину ширини дає безшовне коло. */}
        <div
          className={`flex w-max ${moving ? "animate-ribbon motion-reduce:animate-none" : ""}`}
          style={stopped ? { animationPlayState: "paused" } : undefined}
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {half.map((item, index) => (
                <span
                  key={index}
                  className="flex items-center gap-6 pr-6 text-lead tracking-caps whitespace-nowrap uppercase md:text-heading"
                >
                  {item}
                  <span>·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      {/* При зменшенні руху стрічка й так стоїть, тому кнопка не потрібна. */}
      {moving && (
        <button
          type="button"
          aria-label={stopped ? playLabel : pauseLabel}
          aria-disabled={disabled || undefined}
          aria-describedby={hasReason ? reasonId : undefined}
          onClick={() => {
            if (!disabled) setPaused((isPaused) => !isPaused);
          }}
          className={`mx-2 shrink-0 rounded-control p-3 inset-ring-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink motion-reduce:hidden ${
            disabled ? "cursor-not-allowed" : "cursor-pointer hover:inset-ring-2"
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={`size-icon ${disabled ? "opacity-50" : ""}`}
          >
            <path d={stopped ? "M7 5l12 7-12 7z" : "M6 5h4v14H6zM14 5h4v14h-4z"} />
          </svg>
        </button>
      )}
    </div>
  );

  if (!hasReason) return ribbon;

  return (
    <div className="flex w-full flex-col gap-2">
      {ribbon}
      <p
        id={reasonId}
        className="px-4 text-right font-sans text-caption text-ink-muted motion-reduce:hidden"
      >
        {disabledReason}
      </p>
    </div>
  );
}
