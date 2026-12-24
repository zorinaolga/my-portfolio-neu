"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

const zoom =
  "transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100";

/**
 * Медіа секції «ШІ Контент»: беззвучне вертикальне відео на 3 с (грає один раз і зупиняється на останньому кадрі) із кнопкою паузи
 * (WCAG 2.2.2) і статичний кадр поруч. Поки відео не грає, видно постер.
 * При зменшенні руху відео не запускається, кнопка прихована.
 * Клік по кадрах веде за `href`, якщо він є (посилання для миші, `tabIndex={-1}`);
 * кнопка паузи стоїть поза посиланням: інтерактивні елементи не вкладаються.
 */
export function AiReel({
  href,
  linkLabel,
  poster,
  mp4,
  webm,
  label,
  still,
  stillAlt,
  pauseLabel,
  playLabel,
}: {
  /** Адреса сторінки; без неї кадри не клікаються. */
  href?: string;
  /** Підпис посилання для скрінрідера (видимий лише йому). */
  linkLabel: string;
  poster: StaticImageData;
  mp4: string;
  webm: string;
  /** Опис відео для скрінрідера. */
  label: string;
  /** Статичний кадр поруч із відео. */
  still: StaticImageData;
  stillAlt: string;
  pauseLabel: string;
  playLabel: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    video.current?.play().then(
      () => setPlaying(true),
      () => setPlaying(false),
    );
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      );
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  // Збільшується вся композиція разом: окремо кадри зсувалися один відносно одного й давали смугу на стику.
  const frames = (
    <div className={`grid grid-cols-7 will-change-transform ${href ? zoom : ""}`}>
      <Image
        src={still}
        alt={stillAlt}
        sizes="(min-width: 1024px) 12vw, 28vw"
        className="col-span-4 col-start-1 row-span-3 row-start-1 aspect-reel h-auto w-full object-cover"
      />
      <div className="relative z-10 col-span-4 col-start-4 row-span-3 row-start-3">
        <video
          ref={video}
          poster={poster.src}
          muted
          playsInline
          onEnded={() => setPlaying(false)}
          preload="metadata"
          role="img"
          aria-label={label}
          className="aspect-reel h-auto w-full object-cover"
        >
          <source src={webm} type="video/webm" />
          <source src={mp4} type="video/mp4" />
        </video>
      </div>
    </div>
  );

  return (
    // Сітка з 7 колонок: статичний кадр займає колонки 1-4 і три рядки, відео
    // колонки 4-7 і рядки 3-5. Однакові розміри, тому лівий верхній кут відео
    // лягає на нижню третину й праву чверть статичного кадру.
    <div className="relative isolate w-5/8 max-lg:mx-auto lg:ml-auto lg:w-6/11">
      {href ? (
        <Link href={href} tabIndex={-1} className="group relative block">
          {frames}
          {/* Зона наведення: на 24 px (від 1024 на 32 px з боків) ширша за кадри, не додає розмірів. */}
          <span aria-hidden="true" className="absolute -inset-6 lg:-inset-x-8 lg:inset-y-0" />
          <span className="sr-only">{linkLabel}</span>
        </Link>
      ) : (
        frames
      )}
      <button
        type="button"
        aria-label={playing ? pauseLabel : playLabel}
        onClick={toggle}
        className="absolute right-0 bottom-0 z-20 m-2 cursor-pointer rounded-control bg-surface p-2 text-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink motion-reduce:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-icon-sm">
          <path d={playing ? "M6 5h4v14H6zM14 5h4v14h-4z" : "M7 5l12 7-12 7z"} />
        </svg>
      </button>
    </div>
  );
}
