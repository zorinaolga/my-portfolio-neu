import { getImageProps } from "next/image";
import heroTall from "@/assets/hero-tall.webp";
import heroWide from "@/assets/hero-wide.webp";
import { SiteHeader } from "./SiteHeader";

// Сторінок напрямів і блоку контактів ще немає, тому пункти меню ведуть на якорі.
const navigationItems = [
  { label: "UX/UI Дизайн", href: "#design" },
  { label: "ШІ Контент", href: "#ai-content" },
  { label: "Контакти", href: "#contacts" },
];

const services = [
  "Лендинги для ваших послуг",
  "Невеликі сайти для бізнесу",
  "Редизайн сайтів",
  "ШІ-зображення та каруселі",
  "Короткі ШІ-відео",
];

const heroAlt =
  "Композиція з темно-зелених мармурових плит, згорнутого паперу, кулі, скляної краплі та коралової тканини";

export default function Home() {
  // Дві картинки під орієнтацію екрана: горизонтальна й вертикальна.
  const common = { alt: heroAlt, sizes: "100vw" };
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
      <SiteHeader items={navigationItems} />

      <main>
        {/* Не нижче 16:10 (горизонтально) і 4:5 (вертикально), щоб тексти не лягали на предмети. */}
        <section className="relative min-h-svh w-full landscape:aspect-16/10 portrait:aspect-portrait">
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
              Створюю сайти та візуальний контент для вашого бізнесу в єдиному
              стилі.
            </p>
            <p className="text-caption tracking-caps uppercase">
              UX/UI дизайн · ШІ-контент
            </p>
          </div>
        </section>

        <section className="px-4 py-section md:px-8 lg:px-page">
          <div className="mx-auto flex max-w-page flex-col gap-8 py-8 lg:flex-row lg:items-start lg:justify-between">
            <p className="text-heading lg:w-6/11">
              Працюю з бізнесом, якому потрібно зрозуміло розповісти про себе та
              привабливо виглядати онлайн.
            </p>
            <ul className="flex flex-col gap-3 text-body whitespace-nowrap lg:w-1/3">
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
