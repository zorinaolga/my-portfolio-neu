import { content, type Locale } from "@/app/content";

/** Вибрані роботи. Поки лише заголовок. */
export function Works({ locale }: { locale: Locale }) {
  const text = content[locale];

  return (
    <section
      id="works"
      aria-labelledby="works-title"
      className="px-4 py-section md:px-8 lg:px-page"
    >
      <div className="mx-auto max-w-page">
        <h2 id="works-title" className="text-heading text-primary">
          {text.works.title}
        </h2>
      </div>
    </section>
  );
}
