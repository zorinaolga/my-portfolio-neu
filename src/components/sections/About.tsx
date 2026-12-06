import Image from "next/image";
import portrait from "@/assets/olha-portrait.webp";
import { Button } from "@/components/Button/Button";
import { content, type Locale } from "@/app/content";

/** Хто я й чому варто працювати зі мною. */
export function About({ locale }: { locale: Locale }) {
  const text = content[locale];

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="px-8 py-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col gap-section md:w-3/4 lg:w-full">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <h2 id="about-title" className="text-heading text-primary">
              {text.about.title}
            </h2>
            {text.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-body">
                {paragraph}
              </p>
            ))}
          </div>
          {/* У DOM після тексту, щоб на телефоні заголовок ішов першим. */}
          <div className="border-b border-line lg:order-first lg:w-4/5">
            <Image
              src={portrait}
              alt={text.about.photoAlt}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-portrait h-auto w-full object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <h2 className="text-heading text-primary">
            {text.about.whyTitle}
          </h2>
          <ul className="grid gap-6 lg:grid-cols-3">
            {text.about.reasons.map((reason) => (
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
        <div className="self-center">
          <Button href="#contact" variant="text" size="lg">
            {text.about.button}
          </Button>
        </div>
      </div>
    </section>
  );
}
