"use client";

import { usePathname, useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Language } from "@/components/Language/Language";
import { Logo } from "@/components/Logo/Logo";
import { Navigation } from "@/components/Navigation/Navigation";
import {
  aboutPaths,
  contactPaths,
  content,
  homePaths,
  type Locale,
} from "@/app/content";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

/** Шапка: прозора поверх першого екрана, отримує тло після прокручування. */
export function Nav({ locale }: { locale: Locale }) {
  const text = content[locale];
  const router = useRouter();
  const pathname = usePathname();
  // Перемикач мови лишає на тій самій сторінці.
  const paths =
    [aboutPaths, contactPaths].find((set) => set[locale] === pathname) ??
    homePaths;
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 0,
    () => false,
  );
  return (
    <header
      id="nav"
      className={`fixed inset-x-0 top-0 z-10 border-b px-8 py-2 md:px-8 lg:px-page ${
        scrolled ? "border-line bg-canvas" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-page items-center justify-between gap-4">
        <Logo href={homePaths[locale]} label={text.logoLabel} />
        <Navigation
          items={[...text.navigation]}
          activeHref={pathname}
          menuLabel={text.menuLabel}
          ariaLabel={text.navigationLabel}
          extra={
            <Language
              value={locale}
              onChange={(code) => router.push(paths[code])}
              ariaLabel={text.languageLabel}
            />
          }
        />
      </div>
    </header>
  );
}
