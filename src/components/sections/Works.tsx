import Image from "next/image";
import Link from "next/link";
import miorra from "@/assets/work-miorra-tablet.webp";
import renofix from "@/assets/work-renofix-phone.webp";
import { content, type Locale } from "@/app/content";
import { Button } from "@/components/Button/Button";

/**
 * Секція «Веб-дизайн»: опис, кнопка й два зображення (планшет Miorra,
 * телефон RenoFix). Сама секція на наведення не реагує: зображення
 * збільшуються, коли курсор на них або в зоні навколо, а кнопка має власну
 * анімацію. Клік по зображенню веде туди ж, куди кнопка.
 *
 * Від `lg` композиція асиметрична (як у ваєрфреймі): текст ліворуч, зображення
 * біля правого краю, планшет починається на рівні останнього рядка опису.
 * До `lg` (768 і вужче) усе йде одне під одним: заголовок, опис, зображення,
 * кнопка.
 */
export function Works({ locale }: { locale: Locale }) {
  const text = content[locale].works;

  return (
    <section
      id="works"
      aria-labelledby="works-title"
      className="px-8 py-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col gap-section lg:grid lg:grid-cols-12 lg:gap-0">
        <div className="flex flex-col gap-4 lg:col-span-5 lg:row-start-1">
          <h2 id="works-title" className="text-heading text-primary">
            {text.title}
          </h2>
          <p className="text-body">{text.text}</p>
        </div>

        {/*
          Те саме посилання, що й кнопка, для миші: `tabIndex={-1}` прибирає
          його з Tab (щоб не було двох однакових зупинок), а скрінрідер
          читає зображення й видимий лише йому підпис, куди веде клік.
          Від `lg` верх посилання зсунуто вгору на останній рядок опису.
        */}
        <Link
          href={text.href}
          tabIndex={-1}
          className="group relative flex justify-center px-6 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:ml-split lg:-mt-8 lg:justify-start lg:px-0"
        >
          <div className="relative w-2/3 lg:w-6/11">
            <div className="transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <Image
                src={miorra}
                alt={text.miorraAlt}
                sizes="(min-width: 1024px) 20vw, 80vw"
                className="h-auto w-5/6"
              />
              <Image
                src={renofix}
                alt={text.renofixAlt}
                sizes="(min-width: 1024px) 12vw, 35vw"
                className="absolute right-0 bottom-1/24 h-auto w-4/11"
              />
            </div>
          </div>
          {/* Зона наведення: на 24 px вище й нижче зображень, не додає висоти. */}
          <span aria-hidden="true" className="absolute inset-x-0 -inset-y-6 lg:-inset-x-8 lg:inset-y-0" />
          <span className="sr-only">{text.button}</span>
        </Link>

        {/* До `lg` кнопка остання: відʼємний відступ гасить її прозорі поля, щоб низ секції був рівно `section`. */}
        <div className="flex max-md:-mb-3 md:max-lg:-mb-4 lg:col-span-5 lg:row-start-2 lg:mt-section lg:self-start">
          <Button variant="text" size="lg" href={text.href} className="-ml-4 whitespace-nowrap">
            {text.button}
          </Button>
        </div>
      </div>
    </section>
  );
}
