"use client";

/**
 * Film VSL w hero na /online, trzymany bezpośrednio na stronie (plik w public/videos/), bez YouTube.
 *
 * Zanim ktoś kliknie, widać tylko zdjęcie (poster) z przyciskiem „play”, a sam plik wideo NIE jest pobierany.
 * Dzięki temu strona ładuje się tak samo szybko jak bez filmu.
 * Po kliknięciu w to samo miejsce wstawiamy odtwarzacz (<video>), który rusza od razu.
 *
 * Kliknięcie wysyła do Umami zdarzenie „Film VSL”.
 */

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type VideoEmbedProps = {
  /** Plik wideo w public/, np. "/videos/vsl.mp4". */
  src: string;
  /** Tytuł filmu dla czytników ekranu. */
  title: string;
  /** Zdjęcie widoczne przed kliknięciem (ścieżka w public/). */
  poster: string;
  /** Napis na dole, np. „Zobacz, jak pracuję”. */
  label?: string;
  /** Proporcje filmu: pionowy (9:16) albo poziomy (16:9). */
  orientation?: "vertical" | "horizontal";
  className?: string;
};

export function VideoEmbed({ src, title, poster, label = "Obejrzyj film", orientation = "vertical", className }: VideoEmbedProps) {
  // false = pokazujemy poster, true = odtwarzacz.
  const [playing, setPlaying] = useState(false);

  const start = () => {
    trackEvent("Film VSL");
    setPlaying(true);
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-white/10 bg-black",
        orientation === "vertical" ? "aspect-[9/16]" : "aspect-video",
        className
      )}
    >
      {playing ? (
        // <video> powstaje dopiero teraz, więc dopiero teraz pobiera się plik.
        // playsInline: na iPhonie film gra w miejscu, a nie otwiera się na siłę na pełnym ekranie.
        <video
          src={src}
          poster={poster}
          title={title}
          autoPlay
          controls
          playsInline
          className="absolute inset-0 h-full w-full object-contain"
        />
      ) : (
        <button type="button" onClick={start} className="group absolute inset-0 h-full w-full text-left" aria-label={`Odtwórz film: ${title}`}>
          <Image src={poster} alt="" fill priority sizes="(min-width: 1024px) 380px, 90vw" className="object-cover" />
          {/* Przyciemnienie od dołu, żeby napis był czytelny */}
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />
          {/* Okrągły przycisk play na środku */}
          <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand shadow-[0_0_60px_rgba(184,34,49,0.55)] transition duration-300 group-hover:scale-110">
            <Play className="ml-1 h-9 w-9 fill-white text-white" />
          </span>
          <span className="absolute inset-x-0 bottom-0 p-5">
            <span className="block text-lg font-black text-white">{label}</span>
          </span>
        </button>
      )}
    </div>
  );
}
