import { content, type Locale } from "@/app/content";

type FooterLinkItem = {
  label: string;
  /** Без адреси посилання вимкнене. */
  href?: string;
};

const contacts: FooterLinkItem[] = [
  { label: "olha@olhazorina.de", href: "mailto:olha@olhazorina.de" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/olha-zorina/" },
  { label: "Behance", href: "https://www.behance.net/1f2583ab" },
];
// Юридичних сторінок ще немає: додати href, коли зʼявляться.
const legal: FooterLinkItem[] = [
  { label: "Impressum" },
  { label: "Datenschutz" },
];

// Поза компонентом: Next не дозволяє new Date() під час пререндеру.
const year = new Date().getFullYear();

const reasonId = "footer-link-reason";

// Фон темний, тому контур фокусу тут світлий (canvas), а не ink.
const linkClass =
  "inline-block py-2 outline-offset-2 focus-visible:outline-2 focus-visible:outline-canvas";

function FooterLinks({
  items,
  reason,
}: {
  items: FooterLinkItem[];
  reason: string;
}) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {items.map(({ label, href }) => (
        <li key={label}>
          {href ? (
            <a
              href={href}
              className={`${linkClass} underline underline-offset-8 hover:decoration-accent hover:decoration-2`}
            >
              {label}
            </a>
          ) : (
            <a
              role="link"
              tabIndex={0}
              aria-disabled="true"
              aria-describedby={reasonId}
              title={reason}
              className={`${linkClass} cursor-default`}
            >
              {label}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Футер: імʼя, пошта й профілі, під кораловою лінією рік і юридичні сторінки. */
export function Footer({ locale }: { locale: Locale }) {
  const reason = content[locale].footer.linkReason;
  const row =
    "flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between";

  return (
    <footer
      id="footer"
      className="bg-primary px-4 py-6 text-caption text-canvas md:px-8 md:py-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col gap-4 md:gap-6">
        <div className={row}>
          <p className="font-display text-lead md:text-heading">Olha Zorina</p>
          <FooterLinks items={contacts} reason={reason} />
        </div>
        <div className={`${row} border-t border-accent pt-4`}>
          <p>© {year}</p>
          <FooterLinks items={legal} reason={reason} />
        </div>
        <p id={reasonId} className="sr-only">
          {reason}
        </p>
      </div>
    </footer>
  );
}
