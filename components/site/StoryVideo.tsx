"use client";

/**
 * Nagranie rozmowy w karcie historii (karuzela „Historie” na /online).
 *
 * Najpierw widać tylko poziomą miniaturkę z bordowym przyciskiem „play” i czasem filmu, jak na YouTube.
 * Sam plik wideo NIE jest pobierany, dopóki ktoś nie kliknie, więc strona ładuje się tak samo szybko.
 *
 * Po kliknięciu na całą kartę nakłada się pionowy odtwarzacz i film rusza od razu.
 * „×” w rogu wraca do karty. Gdy ktoś przesunie karuzelę na inną kartę albo przewinie stronę dalej,
 * film sam się zatrzymuje i karta wraca do zwykłego widoku.
 *
 * Kliknięcie wysyła do Umami zdarzenie „Nagranie historii” (pole `osoba`).
 *
 * Ważne: element, w którym leży ten komponent (karta), musi mieć klasę `relative`,
 * bo odtwarzacz rozciąga się na całą jego powierzchnię (absolute inset-0).
 */

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

/** Dane nagrania. Pliki leżą w public/ (adres zaczyna się od „/”). */
export type StoryVideoData = {
  /** Plik wideo, np. "/videos/maja.mp4" (public/videos/maja.mp4). */
  src: string;
  /** Pozioma miniaturka 16:9, np. "/images/wywiady/maja.jpg". */
  poster: string;
  /** Czas filmu widoczny na miniaturce, np. "0:31". */
  duration: string;
  /** Podpis pod miniaturką, np. „Zobacz rozmowę z Mają”. */
  label: string;
};

export function StoryVideo({ video, person }: { video: StoryVideoData; person: string }) {
  // false = miniaturka, true = odtwarzacz na całą kartę.
  const [playing, setPlaying] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Gdy odtwarzacz jest otwarty, a karta wyjedzie z ekranu (przesunięcie karuzeli, przewinięcie strony),
  // zamykamy go. Film się zatrzymuje, bo element <video> znika ze strony.
  useEffect(() => {
    if (!playing || !overlayRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.5) setPlaying(false);
      },
      { threshold: [0, 0.5] }
    );
    observer.observe(overlayRef.current);

    // W karuzeli boczne karty dalej są widoczne (mniejsze, przygaszone), więc samo „zniknięcie z ekranu”
    // nie wystarczy. Karuzela oznacza kartę na środku atrybutem aria-current – gdy go traci, zamykamy film.
    const slide = overlayRef.current.closest('[role="group"]');
    const slideObserver = new MutationObserver(() => {
      if (slide && !slide.hasAttribute("aria-current")) setPlaying(false);
    });
    if (slide) slideObserver.observe(slide, { attributes: true, attributeFilter: ["aria-current"] });

    return () => {
      observer.disconnect();
      slideObserver.disconnect();
    };
  }, [playing]);

  const start = () => {
    trackEvent("Nagranie historii", { osoba: person });
    setPlaying(true);
  };

  return (
    <>
      {/* Miniaturka (zawsze w karcie, w miejscu tabelki z liczbami) */}
      <button type="button" onClick={start} className="group mt-4 block w-full text-left" aria-label={`${video.label} (film, ${video.duration})`}>
        <span className="relative block aspect-video overflow-hidden rounded-md bg-black">
          <Image
            src={video.poster}
            alt=""
            fill
            sizes="(min-width: 640px) 400px, 70vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
          {/* Lekkie przyciemnienie, żeby przycisk i czas były czytelne */}
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
          {/* Przycisk „play” na środku, w stylu YouTube, w kolorze marki */}
          <span className="absolute left-1/2 top-1/2 flex h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-brand shadow-lg transition group-hover:bg-brand-light">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-0.5 h-6 w-6 fill-white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          {/* Czas filmu w prawym dolnym rogu */}
          <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-bold text-white">
            {video.duration}
          </span>
        </span>
        <span className="mt-2 block text-sm font-bold text-white">{video.label}</span>
      </button>

      {/* Odtwarzacz na całą kartę. <video> powstaje dopiero teraz, więc dopiero teraz pobiera się plik. */}
      {playing && (
        <div ref={overlayRef} className="absolute inset-0 z-10 overflow-hidden rounded-lg bg-black">
          <video
            src={video.src}
            poster={video.poster}
            autoPlay
            controls
            playsInline
            className="h-full w-full object-contain"
            onEnded={() => setPlaying(false)}
          />
          <button
            type="button"
            onClick={() => setPlaying(false)}
            aria-label="Zamknij film"
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-brand"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}
