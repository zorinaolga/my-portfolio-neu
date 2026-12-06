import { content, type Locale } from "@/app/content";
import { Button } from "@/components/Button/Button";

/**
 * Секція «ШІ Контент»: зображення ліворуч (вирівняне по верху), текст і кнопка
 * праворуч (поки внизу; вирівнювання ще можна змінити). Стрілка кнопки
 * дивиться ліворуч, на зображення.
 *
 * Замість зображень поки заглушка: що саме показувати, ще вирішується.
 * До `lg` усе йде одне під одним: зображення, заголовок, опис, кнопка.
 */
export function AiContent({ locale }: { locale: Locale }) {
  const text = content[locale].aiContent;

  return (
    <section
      id="ai-content"
      aria-labelledby="ai-content-title"
      className="px-4 py-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col gap-6 lg:grid lg:grid-cols-12 lg:gap-x-4 lg:py-section">
        {/* Заглушка під майбутні приклади (ШІ-зображення й відео). */}
        <div
          role="img"
          aria-label={text.placeholderAlt}
          className="aspect-cover w-full bg-surface lg:col-span-6 lg:self-start"
        />

        <div className="flex flex-col gap-4 lg:col-span-5 lg:col-start-8 lg:justify-end">
          <h2 id="ai-content-title" className="text-heading text-primary">
            {text.title}
          </h2>
          <p className="text-body">{text.text}</p>
          <div className="flex">
            <Button
              variant="text"
              size="lg"
              href={text.href}
              arrowDirection="left"
              className="-ml-4 whitespace-nowrap"
            >
              {text.button}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
