import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Language } from "@/components/Language/Language";
import { Navigation, defaultNavigationItems } from "./Navigation";

const description = `
Меню сайту: пункти для переходу між напрямами й до контактів.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | список \`{ label, href }\` | Веб-дизайн (\`/#works\`), ШІ Контент (\`/#ai-content\`), Про мене (\`/#about\`), Контакти (\`/#contact\`) |
| \`activeHref\` | \`href\` пункту поточної сторінки | немає активного |
| \`menuLabel\` | напис кнопки на вузькому екрані | «Меню» |
| \`ariaLabel\` | назва меню для скрінрідера | «Головне меню» |
| \`extra\` | налаштування сайту, наприклад \`<Language />\` | немає |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення під вимкненим меню | немає |

## Варіанти

Вигляд залежить від ширини екрана (поріг Tailwind \`lg\`, 1024 px), окремого параметра немає.

- **Широкий екран:** пункти в ряд, кнопки меню немає.
- **Вузький екран:** є лише кнопка меню з рамкою \`ink-muted\`. Меню відкривається поверх контенту й не зсуває сторінку. Закривається клавішею Escape (фокус повертається на кнопку), повторним натисканням кнопки, вибором пункту, а також дотиком, клацанням або фокусом поза меню. Кнопка й пункти тут компактні (\`px-3 py-2\`), написи притиснуті ліворуч.

Те, що передано в \`extra\`, на широкому екрані стоїть у ряду після пунктів, а на вузькому внизу відкритого меню під роздільником \`line\`.

## Стани пункту

- **default**: текст \`ink\`, без заливки.
- **hover**: напис стає більшим і жирнішим (\`text-lead\`) та підкресленим, без заливки. Місце під більший текст зарезервоване, тому сусідні пункти не зсуваються. На вузькому екрані напис не збільшується, лише підкреслюється; так само кнопка меню.
- **focus** (клавіша Tab): підкреслений напис і контур \`ink\` завтовшки 2 px з відступом, контраст з фоном canvas 15,34:1 (вимога 3:1).
- **активний**: текст \`primary\`, більший і жирніший (\`text-lead\`; на вузькому екрані лише жирніший), без підкреслення (підкреслення є лише на hover і focus). Має \`aria-current="page"\`.
- **disabled** (усе меню): текст \`ink-muted\`, курсор «заборонено», hover вимкнено, пункти нікуди не ведуть, але лишаються у фокусі (\`aria-disabled\`). Кнопка меню на вузькому екрані має рамку \`line\` і не відкривається, тому \`extra\` там теж недоступне. Пояснення (\`disabledReason\`) стоїть під меню. Елемент з \`extra\` на широкому екрані вимикається окремо.

## Токени

Кольори: \`ink\`, \`ink-muted\`, \`line\`, \`primary\`, \`surface\`. Радіуси: \`rounded-control\`, \`rounded-card\`. Текст: \`text-caption\`, на hover і в активного пункту \`text-lead\`, шрифт \`font-sans\`. Відступи: пункт \`px-3 py-3\`, від 1280 \`px-4\`, між пунктами \`gap-2\`, панель \`p-2\` і \`mt-2\`.

## Коли використовувати

- Один раз на сторінці, у шапці, праворуч.
- Не для посилань у тексті чи підвалі (Impressum, Datenschutz).
- Перемикачі мови та теми в компонент не вбудовані: їх передають через \`extra\`.

## Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation/Navigation";

<Navigation activeHref="/#works" />
\`\`\`
`;

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    nextjs: { appDirectory: true },
  },
  argTypes: {
    activeHref: {
      name: "Активний пункт",
      control: {
        type: "select",
        labels: {
          "": "немає",
          ...Object.fromEntries(
            defaultNavigationItems.map((item) => [item.href, item.label]),
          ),
        },
      },
      options: ["", ...defaultNavigationItems.map((item) => item.href)],
    },
    items: { control: false },
    menuLabel: { control: "text" },
    ariaLabel: { control: "text" },
    extra: {
      name: "Перемикач мови",
      control: { type: "boolean" },
    },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  // У Controls це перемикач так/ні, а компонент отримує готовий елемент.
  render: ({ extra, ...args }) => (
    <Navigation {...args} extra={extra ? <Language /> : undefined} />
  ),
  args: {
    extra: true,
    activeHref: "/#works",
    menuLabel: "Меню",
    ariaLabel: "Головне меню",
    disabled: false,
    disabledReason: "Розділи ще готуються.",
  },
  // Текст під меню показує, що відкрита панель лягає поверх нього.
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-4 pb-8">
        <Story />
        <p className="font-sans text-body text-ink">
          Створюю сайти та візуальний контент для вашого бізнесу в єдиному
          стилі.
        </p>
        <p className="font-sans text-caption text-ink-muted">
          Це приклад контенту сторінки під меню.
        </p>
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
