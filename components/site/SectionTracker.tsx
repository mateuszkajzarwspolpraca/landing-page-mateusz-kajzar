"use client";

/**
 * Liczy, ile osób dochodzi do kolejnych sekcji strony.
 *
 * Szuka na stronie elementów z atrybutem data-track (sekcje z propem `track`, np. <Section track="Historie">)
 * i wysyła do Umami zdarzenie, gdy górna krawędź sekcji minie połowę ekranu.
 * Każda sekcja wysyła zdarzenie najwyżej raz na wizytę na podstronie, więc liczba zdarzeń ≈ liczba osób.
 *
 * Nazwa zdarzenia: „<podstrona> 02 Historie”. Numer to kolejność sekcji na stronie, żeby w panelu Umami
 * dało się czytać listę od góry do dołu jak lejek: ile osób weszło, ile doszło do historii, ile do FAQ.
 *
 * Dodawany raz, w app/layout.tsx. Nowe sekcje liczą się same, wystarczy dać im `track`.
 */

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function SectionTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-track]"));
    if (sections.length === 0) return;

    // „/online” → „online”, strona główna → „start”
    const page = pathname.replace(/^\//, "").replace(/\//g, "-") || "start";
    const seen = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || seen.has(entry.target)) continue;
          seen.add(entry.target);
          observer.unobserve(entry.target);
          const index = sections.indexOf(entry.target as HTMLElement) + 1;
          const name = (entry.target as HTMLElement).dataset.track ?? "";
          trackEvent(`${page} ${String(index).padStart(2, "0")} ${name}`);
        }
      },
      // Dolna połowa ekranu jest „wycięta”, więc sekcja liczy się dopiero, gdy jej góra dojdzie do środka ekranu
      // (albo od razu, jeśli jest na górze strony, jak hero).
      { rootMargin: "0px 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
