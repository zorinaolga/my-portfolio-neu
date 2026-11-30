import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo } from "./Logo";

const description = `
Логотип сайту: знак з літер О та З із зіркою на вертикальній лінії. Стоїть ліворуч у шапці й веде на головну сторінку.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`href\` | адреса, куди веде логотип | \`/\` |
| \`label\` | назва посилання для скрінрідера | «Olha Zorina, на головну» |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення під вимкненим логотипом | немає |

## Варіанти

Варіант один: темно-зелений знак на прозорому фоні, один розмір. Картинка лежить у \`src/assets/logo.svg\`; її колір записаний у самому файлі, а не взятий з токена (картинка не бачить змінних CSS). Він збігається з токеном primary: коли змінюється токен, змініть і файл.

## Стани

- **default**: знак без рамки й заливки.
- **focus** (клавіша Tab): контур \`ink\` завтовшки 2 px з відступом.
- **hover**: під знаком зʼявляється лінія \`accent\`.
- **disabled**: знак напівпрозорий, курсор «заборонено», лінії на hover немає. Це \`aria-disabled\` без адреси: елемент лишається у фокусі, але нікуди не веде. Пояснення (\`disabledReason\`) стоїть під знаком.

## Токени

Контур фокусу: \`ink\`. Лінія на hover: \`accent\`. Пояснення: \`text-caption\`, \`ink-muted\`, \`gap-2\`. Пропорція: \`aspect-logo\`. Висота: \`h-16\`.

## Коли використовувати

- У шапці сайту як перехід на головну.
- Лише на світлому фоні: на темному знак не видно.
- Не як декоративну картинку: це завжди посилання.

## Як брати в код

\`\`\`tsx
import { Logo } from "@/components/Logo/Logo";

<Logo />
\`\`\`
`;

const meta = {
  title: "Components/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    href: { control: "text" },
    label: { control: "text" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    href: "/",
    label: "Olha Zorina, на головну",
    disabled: false,
    disabledReason: "Ви вже на головній.",
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
