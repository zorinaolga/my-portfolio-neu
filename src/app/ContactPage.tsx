import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactIntro } from "@/components/sections/ContactIntro";
import { contactPage, type Locale } from "./content";

/** Сторінка «Контакти»: вступ, канали звʼязку й форма заявки; тексти в `contactPage`. */
export function ContactPage({ locale }: { locale: Locale }) {
  const text = contactPage[locale];

  return (
    // pt-section: місце під закріпленою шапкою.
    <main className="pt-section max-md:mt-4">
      <ContactIntro locale={locale} />
      <section
        id="contact-form"
        aria-labelledby="contact-title"
        className="px-8 py-section md:px-8 lg:px-page"
      >
        <div className="mx-auto grid max-w-page gap-8 md:w-3/4 lg:w-full lg:grid-cols-3 lg:gap-x-section">
          <div className="flex flex-col gap-6 lg:self-start">
            <h2 id="contact-title" className="text-heading text-primary">
              {text.formTitle}
            </h2>
            <ContactChannels locale={locale} />
          </div>
          <ContactForm
            locale={locale}
            align="left"
            nested
            className="flex w-full flex-col gap-6 lg:col-span-2"
          />
        </div>
      </section>
    </main>
  );
}
