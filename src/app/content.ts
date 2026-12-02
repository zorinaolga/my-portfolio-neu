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
    ribbon: {
      items: ["UX/UI дизайн", "ШІ-контент"],
      pauseLabel: "Зупинити стрічку",
      playLabel: "Запустити стрічку",
    },
    about: {
      title: "Хто я",
      photoAlt: "Портрет Ольги",
      paragraphs: [
        "Мене звати Ольга. Після переїзду з України до Німеччини я вирішила професійно займатися дизайном.",
        "До цього я працювала в торгівлі та B2B-продажах. Цей досвід допомагає мені розуміти потреби бізнесу, очікування клієнтів і те, що впливає на їхній вибір.",
        "Сьогодні я створюю сайти та візуальний контент, які допомагають бізнесу зрозуміло й привабливо представляти свою пропозицію онлайн.",
      ],
      button: "Обговорити проєкт",
      whyTitle: "Чому варто працювати зі мною",
      reasons: [
        {
          title: "Сайт і контент в одному стилі.",
          text: "Вам не доведеться пояснювати свою ідею кільком виконавцям та узгоджувати їхню роботу.",
        },
        {
          title: "Починаю з вашого клієнта.",
          text: "Спочатку зʼясовую, кому і що ви пропонуєте, а вже потім працюю над проєктом.",
        },
        {
          title: "Зручність на будь-якому пристрої.",
          text: "Проєктую сайт так, щоб ваші клієнти могли легко знайти потрібну інформацію та звʼязатися з вами як із телефона, так і з компʼютера.",
        },
      ],
    },
    testimonials: {
      title: "Відгуки",
      note: "Це приклади-заглушки: імена й тексти вигадані. Справжні відгуки зʼявляться пізніше.",
      items: [
        {
          name: "Марина Приклад",
          role: "власниця квіткової майстерні",
          quote:
            "Тепер клієнти з першого екрана розуміють, що ми пропонуємо. Сайт виглядає спокійно й цілісно.",
        },
        {
          name: "Андрій Зразок",
          role: "приватний репетитор",
          quote:
            "Мені допомогли впорядкувати послуги й пояснити їх простими словами. Запити стали набагато конкретнішими.",
        },
        {
          name: "Софія Тестова",
          role: "координаторка громадської організації",
          quote:
            "Зображення та каруселі нарешті в одному стилі із сайтом. Працювати було легко й зрозуміло.",
        },
      ],
      button: "Написати мені",
      buttonReason: "Звʼязок через сайт ще готується.",
    },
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
    ribbon: {
      items: ["UX/UI Design", "AI Content"],
      pauseLabel: "Pause the ribbon",
      playLabel: "Play the ribbon",
    },
    about: {
      title: "About me",
      photoAlt: "Portrait of Olha",
      paragraphs: [
        "My name is Olha. After moving from Ukraine to Germany, I decided to pursue a career in design.",
        "Before that, I worked in commerce and B2B sales. This experience helps me understand what businesses need, what their customers expect, and what influences their decisions.",
        "Today, I create websites and visual content that help businesses present their offering clearly and attractively online.",
      ],
      button: "Discuss your project",
      whyTitle: "Why work with me",
      reasons: [
        {
          title: "Your website and content, in one consistent style.",
          text: "You won’t have to explain your vision to several providers or coordinate their work.",
        },
        {
          title: "I start by understanding your customers.",
          text: "First, I clarify who you serve and what you offer. Then I move on to the project.",
        },
        {
          title: "Easy to use on any device.",
          text: "I design websites so your customers can easily find the information they need and contact you on both their phones and computers.",
        },
      ],
    },
    testimonials: {
      title: "Testimonials",
      note: "These are placeholders: the names and texts are made up. Real testimonials will follow.",
      items: [
        {
          name: "Maryna Example",
          role: "flower studio owner",
          quote:
            "Clients now understand what we offer from the very first screen. The site looks calm and consistent.",
        },
        {
          name: "Andrii Sample",
          role: "private tutor",
          quote:
            "I got help organising my services and explaining them in plain words. Enquiries are much clearer now.",
        },
        {
          name: "Sofiia Test",
          role: "non-profit coordinator",
          quote:
            "Our images and carousel posts finally match the website. Working together was easy and clear.",
        },
      ],
      button: "Write to me",
      buttonReason: "Contact through the site is not ready yet.",
    },
  },
  de: {
    description:
      "Ich gestalte Websites und visuelle Inhalte für Ihr Unternehmen in einem einheitlichen Stil.",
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
      "KI-generierte Bilder und Carousel-\u2060Posts",
      "Kurze KI-generierte Videos",
    ],
    ribbon: {
      items: ["UX/UI-Design", "KI-Content"],
      pauseLabel: "Laufband anhalten",
      playLabel: "Laufband starten",
    },
    about: {
      title: "Über mich",
      photoAlt: "Porträt von Olha",
      paragraphs: [
        "Ich heiße Olha. Nach meinem Umzug aus der Ukraine nach Deutschland habe ich mich entschieden, beruflich im Designbereich zu arbeiten.",
        "Zuvor war ich im Handel und im B2B-Vertrieb tätig. Diese Erfahrung hilft mir, die Bedürfnisse von Unternehmen, die Erwartungen ihrer Kundinnen und Kunden und die Faktoren hinter deren Entscheidungen zu verstehen.",
        "Heute erstelle ich Websites und visuelle Inhalte, mit denen Unternehmen ihr Angebot online verständlich und ansprechend präsentieren können.",
      ],
      button: "Projekt besprechen",
      whyTitle: "Warum Sie mit mir arbeiten sollten",
      reasons: [
        {
          title: "Website und Content in einheitlichem Stil.",
          text: "Sie müssen Ihre Idee nicht mehreren Dienstleistern erklären und deren Arbeit koordinieren.",
        },
        {
          title: "Ich denke aus Sicht Ihrer Kundschaft.",
          text: "Zuerst kläre ich, wer Ihre Kundinnen und Kunden sind und was Sie anbieten. Erst danach beginne ich mit der Gestaltung.",
        },
        {
          title: "Auf jedem Gerät einfach zu nutzen.",
          text: "Ich gestalte Ihre Website so, dass Ihre Kundinnen und Kunden die gewünschten Informationen sowohl auf dem Smartphone als auch am Computer leicht finden und Sie kontaktieren können.",
        },
      ],
    },
    testimonials: {
      title: "Kundenstimmen",
      note: "Dies sind Platzhalter: Namen und Texte sind erfunden. Echte Kundenstimmen folgen später.",
      items: [
        {
          name: "Maryna Beispiel",
          role: "Inhaberin eines Blumenateliers",
          quote:
            "Unsere Kundschaft versteht jetzt auf den ersten Blick, was wir anbieten. Die Website wirkt ruhig und stimmig.",
        },
        {
          name: "Andrii Muster",
          role: "privater Nachhilfelehrer",
          quote:
            "Ich bekam Hilfe, meine Leistungen zu ordnen und einfach zu erklären. Die Anfragen sind jetzt viel klarer.",
        },
        {
          name: "Sofiia Test",
          role: "Koordinatorin eines Vereins",
          quote:
            "Bilder und Carousel-\u2060Posts passen endlich zur Website. Die Zusammenarbeit war unkompliziert und klar.",
        },
      ],
      button: "Schreiben Sie mir",
      buttonReason: "Die Kontaktaufnahme über die Website ist noch in Arbeit.",
    },
  },
} as const;
