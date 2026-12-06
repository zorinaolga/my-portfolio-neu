import { AiContent } from "@/components/sections/AiContent";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { RibbonStrip } from "@/components/sections/RibbonStrip";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { Works } from "@/components/sections/Works";
import type { Locale } from "./content";

// Відгуки сховані, доки немає справжніх: тексти в content.ts вигадані.
const showTestimonials = false;
// Секція «Роботи»: опис, кнопка й зображення двох проєктів.
const showWorks = true;

/** Головна сторінка: секції по порядку; тексти беруться з `content.ts` за мовою. */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Nav locale={locale} />

      <main>
        <Hero locale={locale} />
        <Services locale={locale} />
        <RibbonStrip locale={locale} />
        <About locale={locale} />
        {showWorks && <Works locale={locale} />}
        <AiContent locale={locale} />
        {showTestimonials && <Testimonials locale={locale} />}
        <Contact locale={locale} />
      </main>

      <Footer locale={locale} />
    </>
  );
}
