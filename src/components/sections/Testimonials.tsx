import { Button } from "@/components/Button/Button";
import { content, type Locale } from "@/app/content";

/** Відгуки. Не показувати, доки немає справжніх: тексти в content.ts вигадані. */
export function Testimonials({ locale }: { locale: Locale }) {
  const text = content[locale];

  return (
    <section
      aria-labelledby="testimonials-title"
      className="px-4 py-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h2 id="testimonials-title" className="text-heading text-primary">
            {text.testimonials.title}
          </h2>
          <p className="text-caption text-ink-muted">
            {text.testimonials.note}
          </p>
        </div>
        <ul className="grid gap-6 lg:grid-cols-3">
          {text.testimonials.items.map((item) => (
            <li key={item.name}>
              <figure className="flex h-full flex-col justify-between gap-6 rounded-card border border-line bg-surface p-6">
                <blockquote className="text-body">
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption className="flex flex-col gap-2">
                  <span className="text-lead text-primary">{item.name}</span>
                  <span className="text-caption text-ink-muted">
                    {item.role}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        {/* Кнопка вимкнена, доки немає форми чи адреси для звʼязку. */}
        <div className="self-center">
          <Button
            variant="text"
            size="lg"
            align="center"
            disabled
            disabledReason={text.testimonials.buttonReason}
          >
            {text.testimonials.button}
          </Button>
        </div>
      </div>
    </section>
  );
}
