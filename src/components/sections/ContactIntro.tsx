import { contactPage, type Locale } from "@/app/content";

/** Початок сторінки «Контакти»: заголовок і підзаголовок на всю ширину контенту. */
export function ContactIntro({ locale }: { locale: Locale }) {
  const text = contactPage[locale];

  return (
    <section
      id="contact-intro"
      aria-labelledby="contact-intro-title"
      className="px-8 pt-section pb-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col gap-4">
        <h1 id="contact-intro-title" className="text-display text-primary">
          {text.title}
        </h1>
        <p className="text-body">{text.lead}</p>
      </div>
    </section>
  );
}
