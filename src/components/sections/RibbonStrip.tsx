import { content, type Locale } from "@/app/content";
import { Ribbon } from "@/components/Ribbon/Ribbon";

/** Рухома стрічка з напрямами. */
export function RibbonStrip({ locale }: { locale: Locale }) {
  const { ribbon } = content[locale];

  return (
    <Ribbon
      items={ribbon.items}
      pauseLabel={ribbon.pauseLabel}
      playLabel={ribbon.playLabel}
    />
  );
}
