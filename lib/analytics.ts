/**
 * Wysyłanie własnych zdarzeń do statystyk Umami (np. kliknięcie „Napisz do mnie”, dojście do sekcji).
 *
 * Skrypt Umami ładuje się w app/layout.tsx (components/site/UmamiAnalytics.tsx) i tworzy w przeglądarce `window.umami`.
 * Umami nie używa plików cookies, więc nie potrzebuje banera zgody i liczy wszystkich odwiedzających
 * (poza osobami z blokerem reklam).
 *
 * Zdarzenia zobaczysz w panelu cloud.umami.is → Twoja strona → Events.
 */

// Informujemy TypeScript, że w przeglądarce może istnieć obiekt `window.umami`.
declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, string | number>) => void };
  }
}

/**
 * Wysyła zdarzenie do Umami.
 *
 * Przykład: trackEvent("Klik DM", { miejsce: "online-hero" })
 * Nazwa zdarzenia może mieć maksymalnie 50 znaków.
 *
 * Jeśli skrypt Umami jeszcze się nie wczytał (np. zaraz po otwarciu strony), próbujemy ponownie co pół sekundy,
 * maksymalnie przez 10 sekund. Dzięki temu nie gubimy zdarzeń z samego początku wizyty.
 */
export function trackEvent(name: string, data?: Record<string, string | number>, attempt = 0) {
  if (typeof window === "undefined") return; // na serwerze nie ma okna przeglądarki
  if (window.umami) {
    window.umami.track(name.slice(0, 50), data);
  } else if (attempt < 20) {
    window.setTimeout(() => trackEvent(name, data, attempt + 1), 500);
  }
}
