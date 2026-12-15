import {
  contactEmail,
  contactPage,
  socialLinks,
  type Locale,
} from "@/app/content";

const linkClass =
  "inline-block py-2 text-body underline underline-offset-8 outline-offset-2 hover:text-primary hover:decoration-accent hover:decoration-2 focus-visible:outline-2 focus-visible:outline-ink";

/**
 * Лівий стовпчик сторінки «Контакти»: короткий текст, лінія й канали звʼязку
 * (пошта, LinkedIn, Behance), кожен одним посиланням.
 */
export function ContactChannels({ locale }: { locale: Locale }) {
  const text = contactPage[locale];
  const channels = [
    { label: contactEmail, href: `mailto:${contactEmail}` },
    ...socialLinks,
  ];

  return (
    <div id="contact-channels" className="flex flex-col gap-6">
      <p className="text-body">{text.sideText}</p>
      <ul className="flex flex-col gap-4 border-t border-line pt-6">
        {channels.map(({ label, href }) => (
          <li key={label}>
            <a href={href} className={linkClass}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
