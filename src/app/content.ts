import type { LanguageCode } from "@/components/Language/Language";

export type Locale = LanguageCode;

/** Адреси головних сторінок за мовами. */
export const homePaths = {
  uk: "/",
  en: "/en",
  de: "/de",
} as const satisfies Record<Locale, string>;

// Сторінок напрямів ще немає, тому пункти меню ведуть на якорі секцій.
export const content = {
  uk: {
    description:
      "Створюю сайти та візуальний контент для вашого бізнесу в єдиному стилі.",
    navigation: [
      { label: "UX/UI Дизайн", href: "#works" },
      { label: "ШІ Контент", href: "#ai-content" },
      { label: "Контакти", href: "#contact" },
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
    footer: {
      linkReason: "Посилання ще готується.",
    },
    works: {
      title: "UX/UI Дизайн",
      text: "Вебсервіс Miorra та мобільний застосунок RenoFix — два проєкти з різними задачами, сценаріями й інтерфейсами.",
      button: "Переглянути роботи",
      miorraAlt: "Вебсервіс Miorra на планшеті",
      renofixAlt: "Мобільний застосунок RenoFix на телефоні",
      href: "/works",
    },
     aiContent: {
      title: "ШІ Контент",
      text: "AI-зображення та короткі відео для товарів, послуг і соцмереж",
      button: "Переглянути роботи",
      fashionAlt: "Модний показ, створений ШІ: сукні змінюють одна одну",
      characterAlt: "Анімаційна героїня, створена ШІ, п'є каву за столом",
      pauseLabel: "Зупинити відео",
      playLabel: "Запустити відео",
      href: "/ai-content",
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
      { label: "UX/UI Design", href: "#works" },
      { label: "AI Content", href: "#ai-content" },
      { label: "Contact", href: "#contact" },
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
    footer: {
      linkReason: "This link is not ready yet.",
    },
    works: {
      title: "UX/UI Design",
      text: "The Miorra web service and the RenoFix mobile app are two projects with different goals, scenarios, and interfaces.",
      button: "View work",
      miorraAlt: "The Miorra web service on a tablet",
      renofixAlt: "The RenoFix mobile app on a phone",
      href: "/en/works",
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
      { label: "UX/UI-Design", href: "#works" },
      { label: "KI-Content", href: "#ai-content" },
      { label: "Kontakt", href: "#contact" },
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
    footer: {
      linkReason: "Dieser Link ist noch in Arbeit.",
    },
    works: {
      title: "UX/UI-Design",
      text: "Der Webservice Miorra und die mobile App RenoFix sind zwei Projekte mit unterschiedlichen Aufgaben, Szenarien und Oberflächen.",
      button: "Arbeiten ansehen",
      miorraAlt: "Der Webservice Miorra auf einem Tablet",
      renofixAlt: "Die mobile App RenoFix auf einem Smartphone",
      href: "/de/works",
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
