import { AboutStory } from "@/components/sections/AboutStory";
import { AboutCta } from "@/components/sections/AboutCta";
import type { Locale } from "./content";

/** Сторінка «Про мене»: розповідь і заклик до «Контактів»; тексти в `aboutStory` (`content.ts`). */
export function AboutPage({ locale }: { locale: Locale }) {
  return (
    // pt-section: місце під закріпленою шапкою.
    <main className="pt-section max-md:mt-4">
      <AboutStory locale={locale} />
      <AboutCta locale={locale} />
    </main>
  );
}
