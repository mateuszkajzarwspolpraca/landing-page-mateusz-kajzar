/**
 * Statystyki odwiedzin: Umami (cloud.umami.is).
 *
 * Umami nie zapisuje plików cookies ani nie zbiera danych, które pozwalają rozpoznać konkretną osobę,
 * dlatego strona nie potrzebuje banera zgody. Liczy wejścia na podstrony automatycznie,
 * a własne zdarzenia wysyła lib/analytics.ts.
 *
 * Identyfikator strony (UMAMI_WEBSITE_ID) jest w lib/site.ts. Pusty = statystyki wyłączone.
 * Dodawany raz, w app/layout.tsx.
 */
import Script from "next/script";
import { UMAMI_WEBSITE_ID } from "@/lib/site";

export function UmamiAnalytics() {
  if (!UMAMI_WEBSITE_ID) return null;
  return <Script src="https://cloud.umami.is/script.js" data-website-id={UMAMI_WEBSITE_ID} strategy="afterInteractive" />;
}
