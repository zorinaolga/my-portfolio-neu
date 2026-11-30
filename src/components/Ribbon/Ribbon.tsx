"use client";

import { useState } from "react";

export interface RibbonProps {
  /** Слова або фрази стрічки, по черзі; між ними стоїть крапка. */
  items?: readonly string[];
  /** Чи рухається стрічка. Нерухома стрічка не має кнопки паузи. */
  moving?: boolean;
  /** Назва кнопки паузи для скрінрідера. */
  pauseLabel?: string;
  /** Назва кнопки запуску для скрінрідера. */
  playLabel?: string;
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
}: RibbonProps) {
  const [paused, setPaused] = useState(false);
  const half = Array.from({ length: REPEATS }, () => items).flat();

  return (
    <div className="flex w-full items-center bg-accent text-ink">
      <div aria-hidden="true" className="min-w-0 flex-1 overflow-hidden py-4">
        {/* Дві однакові половини: зсув на половину ширини дає безшовне коло. */}
        <div
          className={`flex w-max ${moving ? "animate-ribbon motion-reduce:animate-none" : ""}`}
          style={paused ? { animationPlayState: "paused" } : undefined}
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
          aria-label={paused ? playLabel : pauseLabel}
          onClick={() => setPaused((isPaused) => !isPaused)}
          className="mx-2 shrink-0 cursor-pointer rounded-control p-3 inset-ring-ink hover:inset-ring-2 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink motion-reduce:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-icon">
            <path d={paused ? "M7 5l12 7-12 7z" : "M6 5h4v14H6zM14 5h4v14h-4z"} />
          </svg>
        </button>
      )}
    </div>
  );
}
