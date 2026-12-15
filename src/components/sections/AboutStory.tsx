import Image from "next/image";
import portrait from "@/assets/olha-portrait.webp";
import { aboutStory, type Locale } from "@/app/content";

/**
 * Розповідь сторінки «Про мене»: від 1024 портрет ліворуч стоїть на місці,
 * поки праворуч гортається текст; вужче все в одну колонку.
 */
export function AboutStory({ locale }: { locale: Locale }) {
  const text = aboutStory[locale];

  return (
    <section
      aria-labelledby="story-title"
      className="px-8 pt-section pb-section md:px-8 lg:px-page"
    >
      {/* Порядок у DOM як на телефоні: заголовок, фото, текст. */}
      <div className="mx-auto grid max-w-page gap-8 md:w-3/4 lg:w-full lg:grid-cols-5 lg:gap-x-section">
        <h1
          id="story-title"
          className="text-display text-primary lg:col-span-3 lg:col-start-3"
        >
          {text.title}
        </h1>
        <div className="self-start border-b border-line lg:sticky lg:top-section lg:col-span-2 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <Image
            src={portrait}
            alt={text.photoAlt}
            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 75vw, 100vw"
            className="aspect-portrait h-auto w-full object-cover"
            preload
          />
        </div>
        <div className="flex flex-col gap-section lg:col-span-3 lg:col-start-3">
          <div className="flex flex-col gap-6">
            {text.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-body"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-heading text-primary">{text.whyTitle}</h2>
            <ul className="flex flex-col gap-6">
              {text.reasons.map((reason) => (
                <li
                  key={reason.title}
                  className="flex flex-col gap-2 border-t border-line pt-4"
                >
                  <h3 className="text-lead text-ink">{reason.title}</h3>
                  <p className="text-body">{reason.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
