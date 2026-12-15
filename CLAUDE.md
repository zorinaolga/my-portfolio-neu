@AGENTS.md

# Olha Zorina — сайт-портфоліо

## Проєкт і стек

- Портфоліо з головною сторінкою трьома мовами: `/` (UA), `/en`, `/de`; тексти в `src/app/content.ts`.
- Next.js (App Router, код у `src/app`), React, TypeScript, Tailwind CSS v4, Storybook.
- Аліас імпортів: `@/*` → `src/*`.
- Команди: `npm run dev`, `npm run build`, `npm run lint`, `npm run storybook`.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки користувач прямо не попросить.
- Пуш у `main` публікує сайт (Vercel), тому перед пушем завжди питай користувача.

## Кольори

Єдине джерело значень дизайн-системи: блок `@theme` у `src/app/globals.css`. Стандартну палітру скинуто. Темної теми немає.

| Токен | Для чого | Приклад |
| --- | --- | --- |
| `canvas` | фон сторінки | `bg-canvas` |
| `surface` | картки, поля, випадні меню | `bg-surface` |
| `line` | декоративні лінії, рамки карток | `border-line` |
| `primary` | імʼя, ключові заголовки, активний пункт | `text-primary` |
| `accent` | лише заливки й лінії | `bg-accent`, `border-accent` |
| `ink` | текст, контур фокусу | `text-ink`, `outline-ink` |
| `ink-muted` | приглушений текст, межі полів і кнопок | `text-ink-muted`, `border-ink-muted` |
| `danger` | помилка | `text-danger`, `border-danger` |

- `accent` не використовувати для тексту: контраст 3,01. На `bg-accent` текст `text-ink`, не `text-canvas`.
- `surface`, `ink-muted`, `danger` запропоновані, не з макета.

## Типографіка

- `font-sans` (Manrope, латиниця й кирилиця): увесь текст.
- `font-display` (Aboreto, лише латиниця): тільки імʼя.
- Шрифти підключені в `src/app/fonts.ts`.

| Клас | px до 768 | px від 768 | Де |
| --- | --- | --- | --- |
| `text-caption` | 14 | 14 | підписи, поля, кнопка `md` |
| `text-body` | 16 | 16 | основний текст, меню, кнопка `lg` |
| `text-lead` | 18 | 20 | підзаголовок (`h3`): назва картки, активний пункт меню |
| `text-heading` | 20 | 24 | назва розділу (`h2`), великий текст секції |
| `text-display` | 28 | 32 | назва сторінки (`h1`) на «Про мене» і «Контакти» |
| `text-hero` | 40–160 | 40–160 | лише імʼя на першому екрані (запропоновано) |

- Три рівні заголовків: сторінка `text-display`, розділ `text-heading`, підзаголовок `text-lead`. Усі `text-primary` (крім підзаголовка причин на «Про мене»: `text-ink`), жирність 600.
- Мобільна й десктопна сітки: базові значення в `@theme` мобільні, від 768 їх перекриває `@media` під `@theme` у `globals.css` (як `--spacing-section`). Змінювати обидва місця разом.
- Висота рядка, трекінг і жирність уже задані в кожному `text-*`.
- Окремо: `tracking-label` (напівжирні підписи), `tracking-caps` (великі літери), `tracking-hover` і `font-strong` (кнопка без наведення).

## Відступи, радіуси й пропорції

- **Відступи (крім токена `section`):** 8, 12, 16, 24, 32 px: `p-2`, `p-3`, `gap-4`, `gap-6`, `px-8`.
- **Радіуси:** `rounded-control` (кнопки, поля), `rounded-card` (картки, меню). Обидва 0: кути прямі (запропоновано).
- **Пропорції:** `aspect-hero` (27:11), `aspect-hero-min` (16:10, найменша висота першого екрана горизонтально), `aspect-logo` (52:66), `aspect-cover` (4:3, обкладинка), `aspect-portrait` (4:5). З макета лише `hero` і `logo`.
- **Значки:** `size-icon-sm` (16), `size-icon` (24), `size-icon-lg` (32); витягнутий: `h-icon-sm w-icon-lg`. Не для відступів.
- **Рух:** `animate-ribbon` (40 с по колу, запропоновано).
- **Розкладка сторінки:** `max-w-page` (1240), `px-page` (100). `py-section` / `gap-section` / `mt-section` один токен `--spacing-section`, що змінюється за шириною: 40 на 375, 60 від 768, 80 від 1024 (значення в `@media` під `@theme` у `globals.css`). Це поля секції зверху й знизу та відстані між великими блоками (текст, зображення, кнопка); між секціями вдвічі більше. Окремий випадок: секція «Контакти» має власні відстані між полями. Токен `split` (`ml-split`, `pr-split`) 160 px: відстань між текстом і зображеннями, що стоять поруч (від 1024), у «Веб-дизайн» і «ШІ Контент».

## Компоненти

Лежать у `src/components/<Назва>/`: `<Назва>.tsx` і `<Назва>.stories.tsx`. Параметри й приклади: Storybook → Components/<Назва> → Docs.

- **Button**: варіанти `primary` (обводка `accent`), `secondary` (обводка `ink-muted`), `text` (фігурна стрілка після останнього слова); розміри `md`, `lg`. Без заливки, великі літери. З `href` це посилання з тим самим виглядом. На сайті кнопки текстові (`text`). Стани: default (жирний текст із широким трекінгом), hover (слова звужуються, обводка товщає), focus, disabled (`disabled` + `disabledReason`).
- **FormField**: поле форми запиту; варіанти `name`, `email`, `interest` (список), `project` (до 1000 символів), `company` (до 250). Стани: default, hover, focus, заповнене, disabled (атрибут `disabled`), помилка (`error`; у `project` і `company` лише з `errorText`). Текст помилки стоїть замість лічильника. Тексти для інших мов: `label`, `placeholder`, `options`, `errorText`, `errorPrefix` (прихований «Помилка:» для скрінрідера), `counterText`. `id` задавай, коли на поле треба послатися. Випадний список завширшки як поле: стилі `.field-select` у `globals.css` (`base-select`; старіші браузери показують системний).
- **WorkCard**: картка-посилання: `cover`, `title`, `description`, `href`. Стани: default, hover, focus, disabled.
- **Navigation** (+ `HoverLabel`): `items`, `activeHref`, `menuLabel`, `ariaLabel`, `extra` (налаштування після пунктів). Стани пункту: default, hover, focus, активний (`aria-current="page"`), disabled (усе меню). Нижче `lg` згортається в кнопку; меню поверх контенту, закривається Escape.
- **Logo**: посилання на головну: `href`, `label`. Один розмір, лише для світлого фону. Стани: default, hover (лінія `accent`), focus, disabled.
- **Language**: перемикач UA / EN / DE з випадним списком: `value`, `onChange`, `ariaLabel`. Стани: default, hover, focus, відкритий, вибрана мова, disabled. Закривається після вибору, Escape, клацанням або фокусом поза ним. Тексти сам не перекладає; стоїть у шапці.
- **Ribbon**: декоративна стрічка `bg-accent` з текстом: `items`, `moving`, `pauseLabel`, `playLabel`. Кнопка паузи (WCAG 2.2.2): default, hover, focus, disabled (стрічка тоді стоїть). Рух зупиняється при зменшенні руху в системі. Стоїть на головній перед секцією «Хто я».

Вимкнений стан у всіх, крім FormField: `disabled` + `disabledReason`.

## Правила

- Кольори, розміри тексту, радіуси й пропорції тільки з токенів `@theme`.
- Класів, яких немає в `@theme` (`text-white`, `bg-black`, `bg-blue-600`, `text-sm`, `rounded-lg`), не використовувати: вони мовчки не працюють.
- Hex і rgb у компонентах не писати.
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#...]`) заборонені.
- Нових кольорів не додавати.
- Відступи в компонентах тільки з кроків 8, 12, 16, 24, 32 px: числа 2, 3, 4, 6, 8 у класах.
- Токени розкладки (`max-w-page`, `px-page`, `py-section`, `gap-section`, `mt-section`) тільки на сторінках (`src/app`), не в компонентах.
- На сторінках ширину й висоту блоків можна задавати частками (`h-1/2`, `lg:w-6/11`, `lg:min-w-1/3`).
- Ширини курсу: 375 — без префікса, 768 — `md:`, 1024 — `lg:`, 1440 — `xl:` (діє від 1280). `sm:` і `2xl:` не використовувати.
- Секції сторінки лежать у `src/components/sections/`; це не компоненти системи, історій у Storybook вони не потребують. Токени розкладки в них дозволені.
- Готові компоненти використовувати замість нових.
- Шапка і футер — лише в `src/app/(uk)/layout.tsx`, `src/app/(en)/layout.tsx` і `src/app/(de)/layout.tsx`, сторінки їх не повторюють.
- Кожен інтерактивний елемент має стани default, hover, focus, disabled, а поле форми ще й помилку (`project` і `company` захищає ліміт символів; помилка там лише з власним `errorText`, наприклад для порожнього повідомлення).
- Фокус: `outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink`.
- Вимкнена кнопка через `aria-disabled` з поясненням (`disabledReason`, звʼязане `aria-describedby`), не через атрибут `disabled`. Вимкнене посилання так само: `aria-disabled`, `role="link"`, `tabIndex={0}`, без `href`.
- Посилання-дублікат кнопки для миші (`tabIndex={-1}`, наприклад із зображеннями в секції «Роботи») стану disabled не має. Скрінрідер читає його `alt` і прихований підпис (`sr-only`).
- Картинки лежать у `src/assets` та імпортуються: `import logo from "@/assets/logo.svg"`.
- Після змін у компонентах оновлювати його історію й документацію в Storybook (одна історія на компонент, стани через Controls). Після змін у `@theme` оновлювати `src/stories/Tokens.mdx`.
- `cursor-pointer` на кнопках тимчасовий: коли зʼявиться курсор-крапка з плану сайту, прибрати або замінити.

## Форма заявки

- Серверна функція (Server Action): `submitContact` у `src/app/contact-action.ts`. Перевіряє поля й пастку для ботів, потім надсилає лист.
- Лист надсилається через Resend (`resend.emails.send()`), простим текстом. Клієнт Resend створюється всередині серверної функції.
- Ключ у змінній `RESEND_API_KEY`: локально в `.env.local`, для опублікованого сайту в налаштуваннях Vercel (Environment Variables). У код ключ не записувати.
- Файли `.env*` не відкривати й не читати; вони в `.gitignore`.
- Відправник `forma@send.olhazorina.de`; домен `send.olhazorina.de` підтверджений у Resend, DNS-записи в IONOS. Отримувач `olha@olhazorina.de`.

## Посилання

- Опис головної сторінки (секції, розкладки, форма заявки): [docs/homepage.md](docs/homepage.md). Після змін секцій оновлювати його.
- Опис сторінки «Про мене»: [docs/about.md](docs/about.md).
- Опис сторінки «Контакти»: [docs/contact.md](docs/contact.md).
- Спільне для всіх сторінок (навігація й футер): [docs/layout.md](docs/layout.md).
- План сайту: [План сайту-портфоліо — Olha Zorina (v2).md](<./План сайту-портфоліо — Olha Zorina (v2).md>)
- Storybook (локально): `npm run storybook` → http://localhost:6006. Опублікований: https://my-portfolio-neu.vercel.app/storybook (відкритий для всіх; оновлюється разом із сайтом після пушу в `main`).
- Сторінка токенів: Storybook → Foundations/Tokens (`src/stories/Tokens.mdx`).
