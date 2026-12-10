"use client";

/**
 * „Pętla porażki” w sekcji „Znasz to?” na /online.
 *
 * Pięć kafelków ułożonych zygzakiem (lewo, prawo, lewo…), połączonych szarymi strzałkami.
 * Z ostatniego kafelka bordowa przerywana linia wraca do pierwszego, z podpisem „i znowu od poniedziałku”.
 * Nad grafiką jest jej tytuł, a obok ostatniego kafelka opcjonalne zdanie (`question`).
 *
 * Bordowe podświetlenie co kilka sekund przeskakuje na kolejny kafelek, jakby ktoś szedł przez pętlę.
 * - Animacja rusza dopiero, gdy grafika jest na ekranie (zawsze od „Start”), i zatrzymuje się, gdy zniknie.
 * - Osoby z włączonym ograniczeniem animacji w systemie widzą stały układ z podświetloną „Łatką”.
 *
 * Strzałki są rysowane w SVG nałożonym na kafelki. Ich położenie liczymy z rozmiarów kafelków
 * i przeliczamy przy każdej zmianie rozmiaru (inna szerokość ekranu = inna wysokość kafelków).
 *
 * Treść (tytuły, cytaty, pytanie, podpis) jest w app/online/content.tsx (`failureLoop`).
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type FailureLoopData = {
  /** Tytuł nad grafiką, np. „Cykl życia Twojej motywacji”. */
  title?: string;
  steps: { title: string; text: string }[];
  /** Zdanie obok ostatniego kafelka. Opcjonalne: bez niego to miejsce zostaje puste. */
  question?: string;
  /** Podpis pod linią powrotną. */
  returnLabel: string;
};

/** Co ile milisekund podświetlenie przechodzi na następny kafelek. */
const STEP_MS = 2200;

type Paths = {
  arrows: string[];
  heads: string[];
  back: string;
  backHead: string;
  width: number;
  height: number;
};

export function FailureLoop({ data, className }: { data: FailureLoopData; className?: string }) {
  const { steps } = data;
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [paths, setPaths] = useState<Paths | null>(null);
  // Domyślnie (i bez animacji) podświetlona jest ostatnia „Łatka”.
  const [active, setActive] = useState(steps.length - 1);

  /** Liczy kształt strzałek z aktualnego położenia kafelków. */
  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const box = wrap.getBoundingClientRect();
    const rects = cardRefs.current.map((el) => {
      const r = el!.getBoundingClientRect();
      return {
        left: r.left - box.left,
        right: r.right - box.left,
        top: r.top - box.top,
        bottom: r.bottom - box.top,
        width: r.width,
        height: r.height,
      };
    });

    const arrows: string[] = [];
    const heads: string[] = [];
    for (let i = 0; i < rects.length - 1; i++) {
      const a = rects[i];
      const b = rects[i + 1];
      const fromLeft = i % 2 === 0; // kafelki 0, 2, 4 są w lewej kolumnie
      const sx = fromLeft ? a.right + 4 : a.left - 4;
      const sy = a.top + a.height * 0.3;
      const ex = b.left + b.width / 2;
      const ey = b.top - 6;
      arrows.push(`M ${sx} ${sy} Q ${ex} ${sy} ${ex} ${ey}`);
      heads.push(`M ${ex - 5} ${ey - 7} L ${ex} ${ey} L ${ex + 5} ${ey - 7}`);
    }

    // Powrót: spod ostatniego kafelka w dół, w lewo do krawędzi, w górę i w prawo do „Start”.
    const last = rects[rects.length - 1];
    const first = rects[0];
    const x0 = last.left + last.width / 2;
    const yLow = last.bottom + 18;
    const xEdge = 3;
    const yTop = first.top + first.height * 0.3;
    const xEnd = first.left - 5;
    const back = `M ${x0} ${last.bottom + 4} L ${x0} ${yLow} L ${xEdge} ${yLow} L ${xEdge} ${yTop} L ${xEnd} ${yTop}`;
    const backHead = `M ${xEnd - 7} ${yTop - 5} L ${xEnd} ${yTop} L ${xEnd - 7} ${yTop + 5}`;

    setPaths({
      arrows,
      heads,
      back,
      backHead,
      width: box.width,
      height: box.height,
    });
  }, []);

  // Przeliczenie strzałek po wyrenderowaniu i przy każdej zmianie rozmiaru.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [measure]);

  // Animacja: tylko gdy grafika jest widoczna i użytkownik nie wyłączył animacji w systemie.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearInterval(timer);
        if (entry.isIntersecting) {
          setActive(0);
          timer = window.setInterval(() => setActive((i) => (i + 1) % steps.length), STEP_MS);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(wrap);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [steps.length]);

  return (
    <div className={cn("w-full max-w-[480px]", className)}>
      {data.title && <h3 className="mb-6 pl-4 text-xl font-black text-white sm:text-2xl">{data.title}</h3>}
      <div ref={wrapRef} className="relative pb-12 pl-4">
        <ol aria-label="Pętla, w której utyka wiele osób" className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              style={{ gridRow: i + 1, gridColumn: (i % 2) + 1 }}
              className={cn(
                "rounded-lg border p-3 transition-colors duration-500 sm:p-4",
                i === active ? "border-brand bg-brand" : "border-white/10 bg-surface"
              )}
            >
              <p className="text-base font-black text-white sm:text-lg">{step.title}</p>
              <p
                className={cn(
                  "mt-1 text-sm font-bold leading-snug transition-colors duration-500 sm:text-base",
                  i === active ? "text-white/90" : "text-white/55"
                )}
              >
                „{step.text}”
              </p>
            </li>
          ))}
          {/* Zdanie obok ostatniego kafelka (opcjonalne) */}
          {data.question && (
            <li
              style={{ gridRow: steps.length, gridColumn: 2 }}
              className="flex items-center justify-center px-1 text-center text-sm font-bold leading-snug text-white/85 sm:text-base"
            >
              „{data.question}”
            </li>
          )}
        </ol>

        {/* Strzałki (sama dekoracja, czytniki ekranu je pomijają) */}
        {paths && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-visible"
            width={paths.width}
            height={paths.height}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {paths.arrows.map((d, i) => (
              <path key={`a${i}`} d={d} stroke="#4a4a52" strokeWidth={2} />
            ))}
            {paths.heads.map((d, i) => (
              <path key={`h${i}`} d={d} stroke="#4a4a52" strokeWidth={2} />
            ))}
            <path d={paths.back} stroke="var(--color-brand-light)" strokeWidth={2} strokeDasharray="6 5" />
            <path d={paths.backHead} stroke="var(--color-brand-light)" strokeWidth={2} />
          </svg>
        )}

        <p className="absolute bottom-0 left-4 text-sm font-bold text-brand-light sm:text-base">{data.returnLabel}</p>
      </div>
    </div>
  );
}
