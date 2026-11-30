import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Ribbon } from "./Ribbon";

const description = `
Декоративна стрічка з текстом на всю ширину: показує напрями роботи й відділяє блоки сторінки. Текст не клікається; фокус отримує лише кнопка паузи.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | слова або фрази по черзі, між ними крапка | «UX/UI Design», «AI Content» |
| \`moving\` | чи рухається стрічка | \`true\` |
| \`pauseLabel\` | назва кнопки паузи для скрінрідера | «Зупинити стрічку» |
| \`playLabel\` | назва кнопки запуску для скрінрідера | «Запустити стрічку» |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення під вимкненою стрічкою | немає |

## Варіанти і стани

Варіант один. Стрічка рухається справа наліво по колу або стоїть (\`moving={false}\`). Якщо в системі увімкнено зменшення руху, вона стоїть завжди.

Праворуч кнопка паузи: натискання зупиняє рух на місці, наступне запускає далі. Вибір не запамʼятовується після перезавантаження сторінки. Кнопка прихована, коли стрічка нерухома. Фокус кнопки (Tab): контур \`ink\`. При наведенні зʼявляється рамка кольору ink.

**disabled**: стрічка стоїть (рух без кнопки, що його зупиняє, порушив би WCAG 2.2.2), значок напівпрозорий, курсор «заборонено», hover вимкнено. Кнопка має \`aria-disabled\` і лишається у фокусі; пояснення (\`disabledReason\`) стоїть під стрічкою.

## Доступність

Текст стрічки прихований від скрінрідера (\`aria-hidden\`), бо це прикраса; важливу інформацію пишіть ще й звичайним текстом на сторінці. Кнопка паузи виконує WCAG 2.2.2: рух можна зупинити мишею, дотиком або клавіатурою (Enter, пробіл). На сайті передавайте назви кнопки мовою сторінки.

## Токени

Заливка \`accent\`, текст \`ink\`, шрифт \`font-sans\`, розмір \`text-lead\` (від \`md\` — \`text-heading\`), трекінг \`tracking-caps\`, рух \`animate-ribbon\`. Кнопка: \`rounded-control\`, значок \`size-icon\`. Відступи: \`py-4\`, \`gap-6\`, \`pr-6\`, \`p-3\`, \`mx-2\`.

## Коли використовувати

- Між великими секціями, на всю ширину вікна.
- Не для посилань, кнопок чи тексту, який обовʼязково треба прочитати.

## Як брати в код

\`\`\`tsx
import { Ribbon } from "@/components/Ribbon/Ribbon";

<Ribbon items={["UX/UI дизайн", "ШІ-контент"]} />
\`\`\`
`;

const meta = {
  title: "Components/Ribbon",
  component: Ribbon,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: description } },
  },
  argTypes: {
    items: { control: "object" },
    moving: { control: "boolean" },
    pauseLabel: { control: "text" },
    playLabel: { control: "text" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    items: ["UX/UI Design", "AI Content"],
    moving: true,
    pauseLabel: "Зупинити стрічку",
    playLabel: "Запустити стрічку",
    disabled: false,
    disabledReason: "Рух стрічки вимкнено.",
  },
} satisfies Meta<typeof Ribbon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
