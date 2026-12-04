import { content, type Locale } from "@/app/content";

/** З ким працюю та що роблю. */
export function Services({ locale }: { locale: Locale }) {
  const text = content[locale];

  return (
    <section className="px-4 py-section md:px-8 lg:px-page">
      <div className="mx-auto flex max-w-page flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <p className="text-heading lg:w-6/11">
          {text.intro}
        </p>
        <ul className="flex flex-col gap-3 text-body md:whitespace-nowrap lg:min-w-1/3 lg:shrink-0">
          {text.services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
