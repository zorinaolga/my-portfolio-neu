"use client";

import { content, contactEmail, type Locale } from "@/app/content";
import { ContactForm } from "./ContactForm";

/** Секція «Заявка» на головній і на «Про мене»: заклик, пошта й форма. */
export function Contact({ locale }: { locale: Locale }) {
  const { title, form } = content[locale].contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-8 py-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col items-center gap-8">
        <ContactForm
          locale={locale}
          align="center"
          className="flex w-full flex-col gap-6 md:w-3/4 xl:w-3/5"
          // Після успіху заклик зникає: замість нього заголовок про надсилання.
          header={(success) =>
            !success && (
              <div className="flex flex-col items-center gap-3 text-center">
                <h2 id="contact-title" className="text-heading text-primary">
                  {title}
                </h2>
                <p className="text-caption text-ink-muted">{form.emailLabel}</p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-body underline outline-offset-2 hover:text-primary focus-visible:outline-2 focus-visible:outline-ink"
                >
                  {contactEmail}
                </a>
              </div>
            )
          }
        />
      </div>
    </section>
  );
}
