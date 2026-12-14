import { AboutStory } from "@/components/sections/AboutStory";
import { Contact } from "@/components/sections/Contact";
import type { Locale } from "./content";

/** Сторінка «Про мене»: розповідь і форма заявки; тексти в `aboutStory` (`content.ts`). */
export function AboutPage({ locale }: { locale: Locale }) {
  return (
    // pt-section: місце під закріпленою шапкою.
    <main className="pt-section max-md:mt-4">
      <AboutStory locale={locale} />
      <Contact locale={locale} />
    </main>
  );
}
