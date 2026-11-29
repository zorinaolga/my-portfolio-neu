"use client";

import { useSyncExternalStore } from "react";
import { Logo } from "@/components/Logo/Logo";
import {
  Navigation,
  type NavigationItem,
} from "@/components/Navigation/Navigation";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

/** Шапка: прозора поверх першого екрана, отримує тло після прокручування. */
export function SiteHeader({ items }: { items: NavigationItem[] }) {
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 0,
    () => false,
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-10 border-b px-4 py-2 md:px-8 lg:px-page ${
        scrolled ? "border-line bg-canvas" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-page items-center justify-between gap-4">
        <Logo />
        <Navigation items={items} />
      </div>
    </header>
  );
}
