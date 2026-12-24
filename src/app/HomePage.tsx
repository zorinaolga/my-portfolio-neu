import { AiContent } from "@/components/sections/AiContent";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { RibbonStrip } from "@/components/sections/RibbonStrip";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { Works } from "@/components/sections/Works";
import type { Locale } from "./content";

// Відгуки сховані, доки немає справжніх: тексти в content.ts вигадані.
const showTestimonials = false;
// Секція «Роботи»: опис, кнопка й зображення двох проєктів.
const showWorks = true;

/** Головна сторінка: секції по порядку (шапка й футер у кореневих макетах); тексти беруться з `content.ts` за мовою. */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <main>
      <Hero locale={locale} />
      <Services locale={locale} />
      <RibbonStrip locale={locale} />
      {showWorks && <Works locale={locale} />}
      <AiContent locale={locale} />
      {showTestimonials && <Testimonials locale={locale} />}
      <About locale={locale} />
      <Contact locale={locale} />
    </main>
  );
}
