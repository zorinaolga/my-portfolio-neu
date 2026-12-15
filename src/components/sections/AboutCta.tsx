import { Button } from "@/components/Button/Button";
import { aboutStory, contactPaths, type Locale } from "@/app/content";

/** Заклик унизу «Про мене»: текст і кнопка до форми на сторінці «Контакти». */
export function AboutCta({ locale }: { locale: Locale }) {
  const { cta } = aboutStory[locale];

  return (
    <section
      aria-labelledby="about-cta-title"
      className="px-8 pb-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col items-center gap-6 text-center md:w-3/4 lg:w-1/2">
        <h2 id="about-cta-title" className="text-heading text-primary">
          {cta.title}
        </h2>
        <Button
          href={`${contactPaths[locale]}#contact-form`}
          variant="text"
          size="lg"
        >
          {cta.button}
        </Button>
      </div>
    </section>
  );
}
