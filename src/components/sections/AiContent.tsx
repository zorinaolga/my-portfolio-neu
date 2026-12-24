import characterPoster from "@/assets/ai-3d-poster.webp";
import fashionPoster from "@/assets/ai-fashion-poster.webp";
import { content, workPagesReady, type Locale } from "@/app/content";
import { Button } from "@/components/Button/Button";
import { AiReel } from "./AiReel";

/**
 * Секція «ШІ Контент»: два вертикальні кадри ліворуч (вирівняні по верху),
 * текст і кнопка праворуч (поки внизу; вирівнювання ще можна змінити).
 * Стрілка кнопки дивиться ліворуч, на зображення.
 *
 * Модний показ іде коротким беззвучним відео з паузою, героїня 3Д лишається
 * постером, менша й нижча (див. `AiReel`).
 * До `lg` усе йде одне під одним: зображення, заголовок, опис, кнопка.
 */
export function AiContent({ locale }: { locale: Locale }) {
  const text = content[locale].aiContent;

  return (
    <section
      id="ai-content"
      aria-labelledby="ai-content-title"
      className="px-8 py-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col gap-section lg:grid lg:grid-cols-12 lg:gap-x-0">
        <div className="lg:col-span-7 lg:self-start lg:pr-split">
          <AiReel
            href={workPagesReady ? text.href : undefined}
            linkLabel={text.button}
            poster={fashionPoster}
            mp4="/video/ai-fashion.mp4"
            webm="/video/ai-fashion.webm"
            label={text.fashionAlt}
            still={characterPoster}
            stillAlt={text.characterAlt}
            pauseLabel={text.pauseLabel}
            playLabel={text.playLabel}
          />
        </div>

        <div className="flex flex-col lg:col-span-5 lg:col-start-8 lg:justify-end">
          <h2 id="ai-content-title" className="text-heading text-primary mb-4">
            {text.title}
          </h2>
          <p className="text-body mb-section">{text.text}</p>
          {/* Стрілка дивиться на зображення лише від lg, де вони ліворуч; нижче lg вони над текстом, тож стрілка стандартна. */}
          <div className="lg:hidden">
            <Button
              variant="text"
              size="lg"
              href={text.href}
              disabled={!workPagesReady}
              disabledReason={text.buttonReason}
              className="-ml-4 whitespace-nowrap"
            >
              {text.button}
            </Button>
          </div>
          <div className="max-lg:hidden">
            <Button
              variant="text"
              size="lg"
              href={text.href}
              disabled={!workPagesReady}
              disabledReason={text.buttonReason}
              arrowDirection="left"
              className="-ml-4 whitespace-nowrap"
            >
              {text.button}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
