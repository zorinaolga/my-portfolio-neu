import { Button } from "@/components/Button/Button";
import { aboutPaths, content, type Locale } from "@/app/content";

/**
 * Секція «Про мене»: коротко; повна розповідь на однойменній сторінці.
 * Від `lg` заголовок і кнопка ліворуч, текст праворуч (7 колонок з 12),
 * вирівняний по правому краю; низ кнопки й тексту на одному рівні.
 * До `lg` усе йде одне під одним по центру.
 */
export function About({ locale }: { locale: Locale }) {
  const text = content[locale].about;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="px-8 py-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col items-center gap-6 text-center md:w-3/4 lg:grid lg:w-full lg:grid-cols-12 lg:gap-x-0">
        <h2
          id="about-title"
          className="text-heading text-primary lg:col-span-5 lg:row-start-1 lg:self-start lg:justify-self-start lg:text-left"
        >
          {text.title}
        </h2>
        <div className="flex flex-col gap-4 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-end lg:text-right">
          {text.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body">
              {paragraph}
            </p>
          ))}
        </div>
        <Button
          href={aboutPaths[locale]}
          variant="text"
          size="lg"
          className="lg:col-span-5 lg:row-start-2 max-md:-mb-3 md:-mb-4 lg:-ml-8 lg:self-end lg:justify-self-start"
        >
          {text.button}
        </Button>
      </div>
    </section>
  );
}
