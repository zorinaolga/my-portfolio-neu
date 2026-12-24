import type { LanguageCode } from "@/components/Language/Language";

export type Locale = LanguageCode;

/** Адреси головних сторінок за мовами. */
export const homePaths = {
  uk: "/",
  en: "/en",
  de: "/de",
} as const satisfies Record<Locale, string>;

/** Адреси сторінок «Про мене» за мовами. */
export const aboutPaths = {
  uk: "/about",
  en: "/en/about",
  de: "/de/about",
} as const satisfies Record<Locale, string>;

/** Адреси сторінок «Контакти» за мовами. */
export const contactPaths = {
  uk: "/contact",
  en: "/en/contact",
  de: "/de/contact",
} as const satisfies Record<Locale, string>;

/** Пошта й профілі: однакові на всіх мовах (футер і сторінка «Контакти»). */
export const contactEmail = "olha@olhazorina.de";
export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/olha-zorina/" },
  { label: "Behance", href: "https://www.behance.net/1f2583ab" },
] as const;

/** Чи готові сторінки `/works` і `/ai-content`. Доки `false`, кнопки «Переглянути роботи» вимкнені. */
export const workPagesReady: boolean = false;

// Сторінок напрямів ще немає, тому пункти меню ведуть на якорі секцій.
export const content = {
  uk: {
    description:
      "Створюю сайти та візуальний контент для вашого бізнесу в єдиному стилі.",
    navigation: [
      { label: "Веб-дизайн", href: "/#works" },
      { label: "ШІ Контент", href: "/#ai-content" },
      { label: "Про мене", href: "/about" },
      { label: "Контакти", href: "/contact" },
    ],
    logoLabel: "Olha Zorina, на головну",
    menuLabel: "Меню",
    navigationLabel: "Головне меню",
    languageLabel: "Мова сайту",
    heroAlt:
      "Композиція з темно-зелених мармурових плит, згорнутого паперу, кулі, скляної краплі та коралової тканини",
    directions: "Веб-дизайн · ШІ-контент",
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
      items: ["Веб-дизайн", "ШІ-контент"],
      pauseLabel: "Зупинити стрічку",
      playLabel: "Запустити стрічку",
    },
    about: {
      title: "Про мене",
      paragraphs: [
        // \u00a0: нерозривний пробіл, щоб короткі слова не лишалися в кінці рядка.
        "Я Ольга. Досвід у\u00a0торгівлі та\u00a0B2B-продажах навчив мене дивитися на\u00a0сайт очима вашого покупця. Спершу розбираюся в\u00a0завданні, потім беруся за\u00a0дизайн і\u00a0доводжу його до\u00a0результату.",
      ],
      button: "Більше про мене",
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
    footer: {
      linkReason: "Посилання ще готується.",
    },
    works: {
      title: "Веб-дизайн",
      text: "Зрозуміла структура й інтерфейси для цифрових продуктів.",
      button: "Переглянути роботи",
      miorraAlt: "Вебсервіс Miorra на планшеті",
      renofixAlt: "Мобільний застосунок RenoFix на телефоні",
      href: "/works",
      buttonReason: "Сторінка з роботами ще готується.",
    },
    aiContent: {
      title: "ШІ Контент",
      text: "AI-зображення та короткі відео для товарів, послуг і соцмереж",
      button: "Переглянути роботи",
      fashionAlt: "Модний показ, створений ШІ: сукні змінюють одна одну",
      characterAlt: "Анімаційна героїня, створена ШІ, пʼє каву за столом",
      pauseLabel: "Зупинити відео",
      playLabel: "Запустити відео",
      href: "/ai-content",
      buttonReason: "Сторінка з роботами ще готується.",
    },
    contact: {
      title: "Розкажіть про проєкт",
      form: {
        emailLabel: "або напишіть мені на пошту",
        name: {
          label: "Ваше імʼя",
          placeholder: "Наприклад, Олена"
        },
        email: {
          label: "Електронна пошта",
          placeholder: "name@example.com"
        },
        interest: {
          label: "Що вас цікавить?",
          placeholder: "Оберіть напрям",
          options: [
            "Лендінг",
            "Багатосторінковий сайт",
            "Редизайн сайту",
            "Створення зображень",
            "Створення відео",
            "Комплексне рішення",
            "Інше завдання",
            "Потрібна консультація"
          ]
        },
        message: {
          label: "Повідомлення",
          placeholder: "Розкажіть про ваш бізнес і завдання, яке хочете вирішити"
        },
        counter: "{length} з {limit} символів",
        submit: "Надіслати заявку на обговорення",
        sending: "Надсилаємо заявку…",
        note: "Відповім на вашу електронну пошту протягом одного робочого дня.",
        privacy: "Дані з форми я використовую, щоб відповісти на вашу заявку. Докладніше в політиці конфіденційності.",
        summaryTitle: "Перевірте поля форми",
        trapLabel: "Не заповнюйте це поле",
        errorPrefix: "Помилка:",
        errors: {
          name: "Введіть ваше імʼя.",
          emailEmpty: "Введіть електронну пошту.",
          emailFormat: "Електронна пошта має бути у форматі name@example.com.",
          interest: "Оберіть, що вас цікавить.",
          message: "Опишіть коротко вашу ідею в повідомленні.",
          messageLong: "Повідомлення має містити не більше 1000 символів."
        },
        successTitle: "Заявку надіслано",
        successText: "Я прочитаю її й відповім на вашу електронну пошту протягом одного робочого дня.",
        failure: "Заявка не надіслалася через збій. Спробуйте ще раз або напишіть на olha@olhazorina.de."
      },
    },
  },
  en: {
    description:
      "I create websites and visual content for your business in one consistent style.",
    navigation: [
      { label: "Web Design", href: "/en#works" },
      { label: "AI Content", href: "/en#ai-content" },
      { label: "About Me", href: "/en/about" },
      { label: "Contact", href: "/en/contact" },
    ],
    logoLabel: "Olha Zorina, home",
    menuLabel: "Menu",
    navigationLabel: "Main menu",
    languageLabel: "Site language",
    heroAlt:
      "Composition of dark green marble slabs, rolled paper, a sphere, a glass drop and coral fabric",
    directions: "Web design · AI content",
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
      items: ["Web Design", "AI Content"],
      pauseLabel: "Pause the ribbon",
      playLabel: "Play the ribbon",
    },
    about: {
      title: "About me",
      paragraphs: [
        "I’m Olha. My experience in retail and B2B sales helps me see a website through your customers’ eyes. First I get to know what you need, then I design and see it through to the finished result.",
      ],
      button: "More about me",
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
    footer: {
      linkReason: "This link is not ready yet.",
    },
    works: {
      title: "Web Design",
      text: "Clear structure and intuitive interfaces for digital products.",
      button: "View work",
      miorraAlt: "The Miorra web service on a tablet",
      renofixAlt: "The RenoFix mobile app on a phone",
      href: "/en/works",
      buttonReason: "The work page is still in progress.",
    },
    aiContent: {
      title: "AI Content",
      text: "AI images and short videos for products, services, and social media",
      button: "View work",
      fashionAlt: "AI-generated fashion show: gowns change one into another",
      characterAlt: "AI-generated animated character having coffee at a table",
      pauseLabel: "Pause video",
      playLabel: "Play video",
      href: "/en/ai-content",
      buttonReason: "The work page is still in progress.",
    },
    contact: {
      title: "Tell me about your project",
      form: {
        emailLabel: "or email me",
        name: {
          label: "Your name",
          placeholder: "For example, Helen"
        },
        email: {
          label: "Email address",
          placeholder: "name@example.com"
        },
        interest: {
          label: "What are you interested in?",
          placeholder: "Choose a service",
          options: [
            "Landing page",
            "Multi-page website",
            "Website redesign",
            "Image creation",
            "Video creation",
            "Complete package",
            "Something else",
            "I need advice"
          ]
        },
        message: {
          label: "Message",
          placeholder: "Tell me about your business and what you want to solve"
        },
        counter: "{length} of {limit} characters",
        submit: "Send your project enquiry",
        sending: "Sending your enquiry…",
        note: "I’ll reply to your email address within one business day.",
        privacy: "I use the data from this form to reply to your enquiry. More in the privacy policy.",
        summaryTitle: "Check the form fields",
        trapLabel: "Do not fill in this field",
        errorPrefix: "Error:",
        errors: {
          name: "Enter your name.",
          emailEmpty: "Enter your email address.",
          emailFormat: "The email address needs the format name@example.com.",
          interest: "Select what you are interested in.",
          message: "Briefly describe your idea in the message.",
          messageLong: "The message can be up to 1000 characters long."
        },
        successTitle: "Your enquiry has been sent",
        successText: "I’ll read it and reply to your email address within one business day.",
        failure: "Your enquiry wasn’t sent because of a technical problem. Try again or write to olha@olhazorina.de."
      },
    },
  },
  de: {
    description:
      "Ich gestalte Websites und visuelle Inhalte für Ihr Unternehmen in einem einheitlichen Stil.",
    navigation: [
      { label: "Webdesign", href: "/de#works" },
      { label: "KI-Content", href: "/de#ai-content" },
      { label: "Über mich", href: "/de/about" },
      { label: "Kontakt", href: "/de/contact" },
    ],
    logoLabel: "Olha Zorina, zur Startseite",
    menuLabel: "Menü",
    navigationLabel: "Hauptmenü",
    languageLabel: "Sprache der Website",
    heroAlt:
      "Komposition aus dunkelgrünen Marmorplatten, gerolltem Papier, einer Kugel, einem Glastropfen und korallenrotem Stoff",
    directions: "Webdesign · KI-Content",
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
      items: ["Webdesign", "KI-Content"],
      pauseLabel: "Laufband anhalten",
      playLabel: "Laufband starten",
    },
    about: {
      title: "Über mich",
      paragraphs: [
        "Ich bin Olha. Durch meine Erfahrung im Handel und im B2B-Vertrieb sehe ich eine Website mit den Augen Ihrer Kunden. Zuerst kläre ich, was Sie brauchen, dann gestalte ich und setze alles bis zum Ende um.",
      ],
      button: "Mehr über mich",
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
    footer: {
      linkReason: "Dieser Link ist noch in Arbeit.",
    },
    works: {
      title: "Webdesign",
      text: "Klare Struktur und intuitive Benutzeroberflächen für digitale Produkte.",
      button: "Arbeiten ansehen",
      miorraAlt: "Der Webservice Miorra auf einem Tablet",
      renofixAlt: "Die mobile App RenoFix auf einem Smartphone",
      href: "/de/works",
      buttonReason: "Die Seite mit den Arbeiten ist in Vorbereitung.",
    },
    aiContent: {
      title: "KI-Content",
      text: "KI-Bilder und kurze Videos für Produkte, Dienstleistungen und Social Media",
      button: "Arbeiten ansehen",
      fashionAlt: "KI-generierte Modenschau: Kleider gehen ineinander über",
      characterAlt: "KI-generierte Animationsfigur beim Kaffee am Tisch",
      pauseLabel: "Video anhalten",
      playLabel: "Video abspielen",
      href: "/de/ai-content",
      buttonReason: "Die Seite mit den Arbeiten ist in Vorbereitung.",
    },
    contact: {
      title: "Erzählen Sie mir von Ihrem Projekt",
      form: {
        emailLabel: "oder schreiben Sie mir eine E-Mail",
        name: {
          label: "Ihr Name",
          placeholder: "Zum Beispiel Helena"
        },
        email: {
          label: "E-Mail-Adresse",
          placeholder: "name@example.com"
        },
        interest: {
          label: "Was interessiert Sie?",
          placeholder: "Leistung auswählen",
          options: [
            "Landingpage",
            "Mehrseitige Website",
            "Website-Redesign",
            "Bilderstellung",
            "Videoerstellung",
            "Komplettpaket",
            "Anderes Anliegen",
            "Ich brauche Beratung"
          ]
        },
        message: {
          label: "Nachricht",
          placeholder: "Erzählen Sie von Ihrem Unternehmen und Ihrem Anliegen"
        },
        counter: "{length} von {limit} Zeichen",
        submit: "Projektanfrage senden",
        sending: "Anfrage wird gesendet …",
        note: "Ich antworte Ihnen innerhalb eines Werktags per E-Mail.",
        privacy: "Ich verwende Ihre Angaben aus dem Formular, um Ihre Anfrage zu beantworten. Mehr dazu in der Datenschutzerklärung.",
        summaryTitle: "Prüfen Sie die Formularfelder",
        trapLabel: "Dieses Feld nicht ausfüllen",
        errorPrefix: "Fehler:",
        errors: {
          name: "Geben Sie Ihren Namen ein.",
          emailEmpty: "Geben Sie Ihre E-Mail-Adresse ein.",
          emailFormat: "Die E-Mail-Adresse braucht das Format name@example.com.",
          interest: "Wählen Sie aus, was Sie interessiert.",
          message: "Beschreiben Sie Ihre Idee kurz in der Nachricht.",
          messageLong: "Die Nachricht darf höchstens 1000 Zeichen lang sein."
        },
        successTitle: "Ihre Anfrage wurde gesendet",
        successText: "Ich lese sie und antworte Ihnen innerhalb eines Werktags per E-Mail.",
        failure: "Ihre Anfrage wurde wegen einer technischen Störung nicht gesendet. Versuchen Sie es erneut oder schreiben Sie an olha@olhazorina.de."
      },
    },
  },
} as const;

/** Тексти сторінки «Про мене»; блок «Хто я» на головній має власні. */
export const aboutStory = {
  uk: {
    title: "Привіт, я Ольга.",
    photoAlt: "Портрет Ольги",
    paragraphs: [
      "До дизайну я багато років працювала в торгівлі та B2B-продажах. Там навчилася слухати клієнта й помічати, що допомагає йому зробити вибір, а що заважає.",
      "Тепер із цього починається кожен мій проєкт: спершу розбираюся, чим ви займаєтеся і кого хочете зацікавити, а вже потім беруся за дизайн. Сайт доводжу від ідеї до працюючої сторінки, а зображення та відео створюю за допомогою ШІ в тому самому стилі.",
      "Навчання: UX/UI дизайн, AI Content Maker, AI UI/UX Engineering.",
    ],
    whyTitle: "Чому варто зі мною працювати",
    reasons: [
      {
        title: "Один стиль усюди.",
        text: "Сайт, зображення та відео виглядають як частини одного бренду.",
      },
      {
        title: "Не лише макет.",
        text: "Ви отримуєте готову сторінку, якою вже можна користуватися.",
      },
      {
        title: "Пряме спілкування.",
        text: "Ви обговорюєте все зі мною, від першої ідеї до запуску.",
      },
    ],
    cta: {
      title: "Розкажіть про ваш проєкт або ідею",
      button: "Зв’язатися зі мною",
    },
  },
  en: {
    title: "Hi, I’m Olha.",
    photoAlt: "Portrait of Olha",
    paragraphs: [
      "Before moving into design, I spent many years in retail and B2B sales. That taught me to listen to customers and notice what helps them decide and what gets in the way.",
      "Now every project of mine starts there: first I find out what you do and who you want to reach, and then I start designing. I take your website from idea to a working page, and I create images and videos with AI in the same style.",
      "Training: UX/UI Design, AI Content Maker, AI UI/UX Engineering.",
    ],
    whyTitle: "Why work with me",
    reasons: [
      {
        title: "One consistent style.",
        text: "Your website, images and videos look like parts of one brand.",
      },
      {
        title: "More than a mockup.",
        text: "You get a finished page that’s ready to use.",
      },
      {
        title: "Direct communication.",
        text: "You discuss everything with me, from the first idea to launch.",
      },
    ],
    cta: {
      title: "Tell me about your project or idea",
      button: "Contact me",
    },
  },
  de: {
    title: "Hallo, ich bin Olha.",
    photoAlt: "Porträt von Olha",
    paragraphs: [
      "Vor dem Design habe ich viele Jahre im Handel und im B2B-Vertrieb gearbeitet. Dort habe ich gelernt, Kunden zuzuhören und zu erkennen, was ihnen bei der Entscheidung hilft und was sie daran hindert.",
      "Heute beginnt jedes meiner Projekte genau damit: Zuerst kläre ich, was Sie machen und wen Sie ansprechen möchten, erst danach beginne ich mit dem Design. Ihre Website setze ich von der Idee bis zur fertigen Seite um. Bilder und Videos erstelle ich mithilfe von KI im selben Stil.",
      "Weiterbildung: UX/UI Design, AI Content Maker, AI UI/UX Engineering.",
    ],
    whyTitle: "Was Sie von mir bekommen",
    reasons: [
      {
        title: "Ein Stil auf allen Kanälen.",
        text: "Website, Bilder und Videos wirken wie Teile einer Marke.",
      },
      {
        title: "Mehr als ein Entwurf.",
        text: "Sie erhalten eine fertige Seite, die Sie direkt nutzen können.",
      },
      {
        title: "Direkter Austausch.",
        text: "Sie besprechen alles mit mir, von der ersten Idee bis zur Veröffentlichung.",
      },
    ],
    cta: {
      title: "Erzählen Sie mir von Ihrem Projekt oder Ihrer Idee",
      button: "Kontakt aufnehmen",
    },
  },
} as const;

/** Тексти сторінки «Контакти»; форма бере тексти з `content[locale].contact`. */
export const contactPage = {
  uk: {
    title: "Контакти",
    lead: "Розкажіть про проєкт або напишіть мені на пошту.",
    formTitle: "Я на зв’язку",
    sideText:
      "Маєте питання про сайт, візуальний контент чи співпрацю? Напишіть мені: без зобов’язань, лише чесні відповіді.",
  },
  en: {
    title: "Contact",
    lead: "Tell me about your project or email me directly.",
    formTitle: "I’m here to help",
    sideText:
      "Have a question about a website, visual content or working together? Write to me: no pressure, just honest answers.",
  },
  de: {
    title: "Kontakt",
    lead: "Erzählen Sie mir von Ihrem Projekt oder schreiben Sie mir eine E-Mail.",
    formTitle: "Ich bin für Sie da",
    sideText:
      "Haben Sie eine Frage zu Website, visuellen Inhalten oder zur Zusammenarbeit? Schreiben Sie mir: unverbindlich und mit ehrlichen Antworten.",
  },
} as const;
