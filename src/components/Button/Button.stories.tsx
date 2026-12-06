import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка для дій на сторінці: надіслати, відкрити, перейти.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`primary\`, \`secondary\`, \`text\` | \`primary\` |
| \`size\` | \`md\`, \`lg\` | \`md\` |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення під вимкненою кнопкою | немає |
| \`align\` | \`start\`, \`center\`: вирівнювання вимкненої кнопки з поясненням | \`start\` |
| \`href\` | адреса: кнопка стає посиланням | немає |
| \`arrowDirection\` | \`right\`, \`left\`: куди дивиться стрілка текстової кнопки (ліворуч вона стоїть перед першим словом) | \`right\` |

Решта атрибутів \`<button>\` (\`onClick\`, \`type\`, \`aria-*\`) передаються далі.

## Варіанти

Текст у всіх варіантах великими літерами.

- **primary** (основна): без заливки, обводка \`accent\`, текст \`ink\`. Контраст обводки з фоном canvas: 3,01:1 (вимога 3:1).
- **secondary** (другорядна): без заливки, обводка \`ink-muted\`, текст \`ink\`. Контраст обводки з фоном: 6,16:1.
- **text** (текстова): без заливки, обводки й підкреслення, текст \`primary\`, після останнього слова фігурна стрілка (додається сама, скрінрідер її не читає); перенесений текст лишається по центру. Контраст на canvas: 11,18:1.

## Стани

- **default**: як у варіанті; текст жирніший (\`font-strong\`) із широким трекінгом \`tracking-hover\`.
- **hover**: слова звужуються: текст стає звичайним, без широкого трекінгу; в основної та другорядної обводка вдвічі товща. Розмір кнопки не змінюється.
- **focus** (клавіша Tab): контур \`ink\` з відступом, контраст з фоном 15,34:1.
- **disabled**: текст \`ink-muted\`, обводка \`line\` (у текстової без обводки), курсор «заборонено», hover вимкнено. Кнопка зроблена через \`aria-disabled\`, тож лишається у фокусі, а клік нічого не робить. Пояснення під нею (\`disabledReason\`) прив'язане через \`aria-describedby\`.

## Токени

Кольори: \`accent\`, \`primary\`, \`ink\`, \`ink-muted\`, \`line\`. Радіус: \`rounded-control\`. Текст: \`text-caption\` (звичайна), \`text-body\` (велика; нижче \`md\` — \`text-caption\`), шрифт \`font-sans\`, без наведення \`font-strong\` і \`tracking-hover\`. Відступи: звичайна \`px-4 py-3\`, велика \`px-8 py-4\` (нижче \`md\` — як звичайна), проміжок до пояснення \`gap-2\`, між текстом і стрілкою \`ml-3\`.

## Коли використовувати

- Основна: одна головна дія в блоці (наприклад, «Написати мені»).
- Другорядна: додаткова дія поруч з основною.
- Текстова: легка дія в тексті або третьорядна.
- Для переходу на сторінку чи якір передай \`href\`: вигляд той самий, а в коді це посилання. Вимкнене посилання не має \`href\`, але лишається у фокусі.
- Вимикай кнопку лише з поясненням, чому дія недоступна.

## Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button/Button";

<Button variant="primary" size="lg" onClick={send}>
  Написати мені
</Button>

<Button href="#contacts" size="lg">
  Обговорити проєкт
</Button>

<Button disabled disabledReason="Заповніть імʼя та пошту, щоб надіслати.">
  Надіслати
</Button>
\`\`\`
`;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "text"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    href: { control: "text" },
    align: { control: "select", options: ["start", "center"] },
    arrowDirection: { control: "select", options: ["right", "left"] },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    size: "md",
    disabled: false,
    align: "start",
    arrowDirection: "right",
    href: undefined,
    disabledReason: "Заповніть форму, щоб надіслати повідомлення.",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
