import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { Language, languages } from "./Language";

const description = `
Перемикач мови сайту: кнопка з поточною мовою та вертикальний випадний список доступних мов: українська (UA), англійська (EN), німецька (DE).

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`value\` | \`uk\`, \`en\`, \`de\` | \`uk\` |
| \`onChange\` | функція, отримує код вибраної мови | немає |
| \`ariaLabel\` | назва перемикача для скрінрідера | «Мова сайту» |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення під вимкненим перемикачем | немає |

## Варіанти

Один вигляд на всіх екранах. Кнопка показує поточну мову й стрілку; натискання відкриває список поверх контенту, мови стоять одна під одною, сторінка не зсувається. Список вирівняний по правому краю кнопки.

Список закривається після вибору мови, повторним натисканням кнопки, клавішею Escape (фокус повертається на кнопку), клацанням або переходом фокусу поза компонент.

Компонент сам не запамʼятовує мову й не перекладає тексти. Щоб мова змінилася, сторінка має передати новий \`value\` після \`onChange\`.

## Стани

- **default**: кнопка з поточною мовою, текст \`ink\`, без заливки, стрілка вниз.
- **відкритий**: стрілка вгору, під кнопкою панель \`surface\` з рамкою \`ink-muted\`. Кнопка має \`aria-expanded="true"\`.
- **hover**: напис стає більшим і жирнішим (\`text-lead\`) та підкресленим. Місце під більший текст зарезервоване.
- **focus** (клавіша Tab): підкреслений напис і контур \`ink\` завтовшки 2 px з відступом.
- **поточна мова в списку**: текст \`primary\`, більший і жирніший (\`text-lead\`). Має \`aria-current="true"\`; її вибір лише закриває список.
- **disabled**: текст \`ink-muted\`, курсор «заборонено», hover вимкнено, список не відкривається. Кнопка має \`aria-disabled\` і лишається у фокусі; пояснення (\`disabledReason\`) стоїть під нею.

Скрінрідер читає скорочення й повну назву мови.

## Токени

Кольори: \`ink\`, \`ink-muted\`, \`primary\`, \`surface\`. Радіус: \`rounded-card\`. Текст: \`text-caption\`, на hover і в поточної мови \`text-lead\`, шрифт \`font-sans\`. Відступи: кнопки \`px-3 py-3\`, між мовами та до стрілки \`gap-2\`, панель \`p-2\` і \`mt-2\`.

## Коли використовувати

- Один раз на сторінці: у шапці після пунктів меню, на телефоні внизу відкритого меню.
- Лише коли є готові переклади всіх трьох версій.
- Не для вибору в формі: там список у FormField.

## Як брати в код

\`\`\`tsx
import { Language, type LanguageCode } from "@/components/Language/Language";

const [language, setLanguage] = useState<LanguageCode>("uk");

<Language value={language} onChange={setLanguage} />
\`\`\`
`;

const meta = {
  title: "Components/Language",
  component: Language,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    value: {
      name: "Поточна мова",
      control: {
        type: "select",
        labels: Object.fromEntries(
          languages.map((language) => [language.code, language.name]),
        ),
      },
      options: languages.map((language) => language.code),
    },
    onChange: { control: false },
    ariaLabel: { control: "text" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    value: "uk",
    ariaLabel: "Мова сайту",
    disabled: false,
    disabledReason: "Переклади ще готуються.",
  },
  // Текст під перемикачем показує, що список лягає поверх нього.
  decorators: [
    (Story) => (
      <div className="flex flex-col items-end gap-8 pb-8">
        <Story />
        {[1, 2, 3, 4].map((line) => (
          <p key={line} className="font-sans text-body text-ink-muted">
            Це приклад контенту сторінки під перемикачем.
          </p>
        ))}
      </div>
    ),
  ],
  // Вибір мови в списку оновлює і Controls.
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <Language {...args} onChange={(value) => updateArgs({ value })} />
    );
  },
} satisfies Meta<typeof Language>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
