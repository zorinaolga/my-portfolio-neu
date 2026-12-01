import Image, { getImageProps } from "next/image";
import { Button } from "@/components/Button/Button";
import { Ribbon } from "@/components/Ribbon/Ribbon";
import heroTall from "@/assets/hero-tall.webp";
import heroWide from "@/assets/hero-wide.webp";
import portrait from "@/assets/olha-portrait.webp";
import { content, type Locale } from "./content";
import { SiteHeader } from "./SiteHeader";

// Відгуки сховані, доки немає справжніх: тексти в content.ts вигадані.
const showTestimonials = false;

/** Головна сторінка; тексти беруться з `content.ts` за мовою. */
export function HomePage({ locale }: { locale: Locale }) {
  const text = content[locale];

  // Дві картинки під орієнтацію екрана: горизонтальна й вертикальна.
  const common = { alt: text.heroAlt, sizes: "100vw" };
  const {
    props: { srcSet: wideSrcSet },
  } = getImageProps({ ...common, src: heroWide });
  const { props: tallProps } = getImageProps({
    ...common,
    src: heroTall,
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <>
      <SiteHeader locale={locale} />

      <main>
        {/* Не нижче 16:10 (горизонтально) і 4:5 (вертикально), щоб тексти не лягали на предмети. */}
        <section className="relative min-h-svh w-full landscape:aspect-hero-min portrait:aspect-portrait">
          <picture>
            <source
              media="(orientation: landscape)"
              srcSet={wideSrcSet}
              sizes="100vw"
            />
            {/* eslint-disable-next-line jsx-a11y/alt-text -- alt приходить із tallProps */}
            <img
              {...tallProps}
              className="absolute inset-0 size-full object-cover object-bottom"
            />
          </picture>
          <div className="absolute inset-x-0 top-0 flex h-1/2 flex-col items-center justify-center gap-4 px-4 pt-8 text-center">
            <h1 className="font-display text-hero whitespace-nowrap text-primary">
              Olha Zorina
            </h1>
            <p className="text-body md:text-lead">
              {text.description}
            </p>
            <p className="text-caption tracking-caps uppercase">
              {text.directions}
            </p>
          </div>
        </section>

        <section className="px-4 py-section md:px-8 lg:px-page">
          <div className="mx-auto flex max-w-page flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="text-heading lg:w-6/11">
              {text.intro}
            </p>
            <ul className="flex flex-col gap-3 text-body md:whitespace-nowrap lg:min-w-1/3 lg:shrink-0">
              {text.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </section>

        <Ribbon
          items={text.ribbon.items}
          pauseLabel={text.ribbon.pauseLabel}
          playLabel={text.ribbon.playLabel}
        />

        <section
          aria-labelledby="about-title"
          className="px-4 py-section md:px-8 lg:px-page"
        >
          <div className="mx-auto flex max-w-page flex-col gap-section">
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
            {/* Веде до блоку контактів; запрацює, коли той зʼявиться. */}
            <div className="self-center">
              <Button href="#contacts" size="lg">
                {text.about.button}
              </Button>
            </div>
          </div>
        </section>

        {showTestimonials && (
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
        )}
      </main>
    </>
  );
}
