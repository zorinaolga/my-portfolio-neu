import { Button } from "@/components/Button/Button";
import { aboutPaths, content, type Locale } from "@/app/content";

/** Хто я: коротко; повна розповідь на сторінці «Про мене». */
export function About({ locale }: { locale: Locale }) {
  const text = content[locale].about;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="px-8 py-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col items-center gap-6 text-center md:w-3/4 lg:w-1/2">
        <h2 id="about-title" className="text-heading text-primary">
          {text.title}
        </h2>
        {text.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-body">
            {paragraph}
          </p>
        ))}
        <Button href={aboutPaths[locale]} variant="text" size="lg">
          {text.button}
        </Button>
      </div>
    </section>
  );
}
