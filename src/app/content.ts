import type { LanguageCode } from "@/components/Language/Language";

export type Locale = LanguageCode;

/** Адреси головних сторінок за мовами. */
export const homePaths = {
  uk: "/",
  en: "/en",
  de: "/de",
} as const satisfies Record<Locale, string>;

// Сторінок напрямів і блоку контактів ще немає, тому пункти меню ведуть на якорі.
export const content = {
  uk: {
    description:
      "Створюю сайти та візуальний контент для вашого бізнесу в єдиному стилі.",
    navigation: [
      { label: "UX/UI Дизайн", href: "#design" },
      { label: "ШІ Контент", href: "#ai-content" },
      { label: "Контакти", href: "#contacts" },
    ],
    logoLabel: "Olha Zorina, на головну",
    menuLabel: "Меню",
    navigationLabel: "Головне меню",
    languageLabel: "Мова сайту",
    heroAlt:
      "Композиція з темно-зелених мармурових плит, згорнутого паперу, кулі, скляної краплі та коралової тканини",
    directions: "UX/UI дизайн · ШІ-контент",
    intro:
      "Працюю з бізнесом, якому потрібно зрозуміло розповісти про себе та привабливо виглядати онлайн.",
    services: [
      "Лендинги для ваших послуг",
      "Невеликі сайти для бізнесу",
      "Редизайн сайтів",
      "ШІ-зображення та каруселі",
      "Короткі ШІ-відео",
    ],
  },
  en: {
    description:
      "I create websites and visual content for your business in one consistent style.",
    navigation: [
      { label: "UX/UI Design", href: "#design" },
      { label: "AI Content", href: "#ai-content" },
      { label: "Contact", href: "#contacts" },
    ],
    logoLabel: "Olha Zorina, home",
    menuLabel: "Menu",
    navigationLabel: "Main menu",
    languageLabel: "Site language",
    heroAlt:
      "Composition of dark green marble slabs, rolled paper, a sphere, a glass drop and coral fabric",
    directions: "UX/UI design · AI content",
    intro:
      "I work with businesses that want to explain what they do clearly and present themselves attractively online.",
    services: [
      "Landing pages for your services",
      "Small business websites",
      "Website redesigns",
      "AI-generated images and carousel posts",
      "Short AI-generated videos",
    ],
  },
  de: {
    description:
      "Ich gestalte Websites und visuelle Inhalte für Ihr Unternehmen – in einem einheitlichen Stil.",
    navigation: [
      { label: "UX/UI-Design", href: "#design" },
      { label: "KI-Content", href: "#ai-content" },
      { label: "Kontakt", href: "#contacts" },
    ],
    logoLabel: "Olha Zorina, zur Startseite",
    menuLabel: "Menü",
    navigationLabel: "Hauptmenü",
    languageLabel: "Sprache der Website",
    heroAlt:
      "Komposition aus dunkelgrünen Marmorplatten, gerolltem Papier, einer Kugel, einem Glastropfen und korallenrotem Stoff",
    directions: "UX/UI-Design · KI-Content",
    intro:
      "Ich unterstütze Unternehmen dabei, ihr Angebot verständlich zu präsentieren und online ansprechend aufzutreten.",
    services: [
      "Landingpages für Ihre Dienstleistungen",
      "Kompakte Websites für Unternehmen",
      "Redesign bestehender Websites",
      "KI-generierte Bilder und Carousel-Posts",
      "Kurze KI-generierte Videos",
    ],
  },
} as const;
