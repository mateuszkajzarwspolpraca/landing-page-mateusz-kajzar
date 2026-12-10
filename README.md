# dekomplikator.com

Strona trenera personalnego Mateusza Kajzara: prowadzenie online i treningi w Jaworznie.
Kontakt z klientem odbywa się przez wiadomość (DM) na Instagramie, więc strona nie ma formularza ani bazy danych.

## Technologie

- **Next.js 16** (App Router): framework do budowy stron w React. Każdy folder w `app/` to osobny adres strony.
- **React 19**: komponenty, czyli kawałki interfejsu (przycisk, karta, sekcja).
- **TypeScript**: JavaScript z typami. Edytor podpowiada, jakie pola ma obiekt, i wyłapuje literówki.
- **Tailwind CSS 4**: style pisane klasami prosto w kodzie, np. `className="text-white bg-black p-4"`.
- **shadcn/ui + Radix UI**: gotowy, dostępny komponent rozwijanej listy (tylko FAQ).
- **lucide-react**: ikony.
- **Netlify**: hosting.

## Uruchomienie na komputerze

Potrzebny jest Node.js (wersja 20 albo nowsza).

```bash
npm install      # instaluje biblioteki (raz, i po każdej zmianie package.json)
npm run dev      # podgląd na żywo: http://localhost:3000
```

Przed publikacją warto sprawdzić, czy wszystko się buduje:

```bash
npm run lint     # szuka błędów w kodzie
npm run build    # buduje stronę tak, jak zrobi to Netlify
```

## Struktura projektu

```
app/                          Podstrony. Folder = adres, plik page.tsx = treść strony.
  layout.tsx                  Szkielet wspólny dla wszystkich stron (SEO, loader, statystyki).
  globals.css                 Globalne style: kolory marki, czcionka, animacje.
  page.tsx                    Strona główna (/) z wyborem: online albo Jaworzno.
  online/
    page.tsx                  Układ strony /online (kolejność sekcji).
    content.tsx               Teksty strony /online (historie, obawy, cennik, FAQ…).
  jaworzno/
    page.tsx                  Układ strony /jaworzno.
    content.tsx               Teksty strony /jaworzno.
  regulamin/page.tsx          Regulamin.
  polityka-prywatnosci/page.tsx  Polityka prywatności (RODO).
  error.tsx, not-found.tsx    Strona błędu i strona 404.
  robots.ts, sitemap.ts       Pliki dla wyszukiwarek (/robots.txt, /sitemap.xml).

components/
  site/                       Komponenty tej strony.
    Section.tsx               Sekcja, nagłówek sekcji, blok tekstu.
    Cards.tsx                 Karty: opinia, cennik, kroki, lista z ptaszkami, ocena Google.
    OnlineSections.tsx        Karty tylko dla /online: historie, obawy, etapy, roadmapa.
    SwipeCarousel.tsx         Zapętlona karuzela do przesuwania palcem.
    StoryVideo.tsx            Nagranie rozmowy w karcie historii (miniaturka → odtwarzacz po kliknięciu).
    ReviewWall.tsx            Ściana opinii z przyciskiem „Zobacz więcej opinii” (/online).
    VideoEmbed.tsx            Film VSL w hero /online (plik na stronie), wczytywany dopiero po kliknięciu.
    DmButton.tsx              Przyciski „Napisz do mnie na Instagramie”.
    StickyDm.tsx              Przycisk DM przyklejony do dołu ekranu (telefon).
    SiteHeader.tsx            Górny pasek z menu.
    SiteFooter.tsx            Stopka.
    Faq.tsx                   Rozwijane pytania i odpowiedzi.
    LegalPage.tsx             Układ regulaminu i polityki prywatności.
    PageLoader.tsx            Ekran ładowania z logo.
    UmamiAnalytics.tsx        Statystyki odwiedzin Umami (bez cookies).
    SectionTracker.tsx        Liczy, ile osób dochodzi do kolejnych sekcji (zdarzenia w Umami).
  ui/
    accordion.tsx             Gotowy komponent z shadcn/ui (zwykle się go nie edytuje).

lib/                          Logika i dane, bez wyglądu.
  site.ts                     Stałe: adres strony, Instagram, e-mail, ocena Google, siłownia.
  content.ts                  Teksty wspólne: opinie z Google i podstawowe FAQ.
  analytics.ts                Wysyłanie własnych zdarzeń do Umami.
  utils.ts                    Funkcja cn() do sklejania klas Tailwinda.

public/images/                Zdjęcia i logo (adres w kodzie zaczyna się od /images/…).
  images/wywiady/             Miniaturki nagrań rozmów (poziome 16:9).
public/videos/                Film VSL (vsl.mp4) i nagrania rozmów z podopiecznymi (MP4, 720p).
```

## Najczęstsze zmiany

| Chcę zmienić… | Gdzie |
|---|---|
| Tekst na stronie /online albo /jaworzno | `app/online/content.tsx`, `app/jaworzno/content.tsx`; nagłówki i krótkie akapity sekcji są w `page.tsx` obok |
| Kolejność sekcji | `page.tsx` danej strony (sekcje są ponumerowane w komentarzach) |
| Ceny | sekcja „Oferta” w `page.tsx` danej strony |
| Pokazać / ukryć cennik na /online | `SHOW_PRICING` w `app/online/content.tsx` (`true` = widoczny, `false` = ukryty; kod cennika zostaje) |
| Opinie z Google | `lib/content.ts` (`REVIEWS`), wybór i kolejność w `page.tsx` danej strony |
| Pytania FAQ | wspólne w `lib/content.ts` (`FAQ_BASE`), lista dla strony w jej `content.tsx` |
| Instagram, e-mail, ocena Google, adres siłowni | `lib/site.ts` |
| Dane właściciela w regulaminie i polityce (adres, NIP, REGON po założeniu firmy) | `LEGAL` w `lib/site.ts` |
| Kolory strony (tła, karty, bordowy) | `app/globals.css`, na górze: `--color-page`, `--color-surface-dark`, `--color-surface`, `--color-brand`, `--color-brand-light` |
| Podpis pod imieniem i przycisk Instagrama w górnym pasku | `components/site/SiteHeader.tsx` |
| Nagranie w karcie historii | pole `video` przy danej osobie w `stories` w `app/online/content.tsx` (plik do `public/videos/`, miniaturka do `public/images/wywiady/`). Bez `video` karta pokazuje tabelkę z liczbami (`rows`). Bez `when` i `headline` karta nie ma części „Efekt” |
| Historie podopiecznych, obawy, roadmapa | `app/online/content.tsx` (`stories`, `fears`, `roadmap`) |
| Film VSL (plik, zdjęcie przed kliknięciem) | `VSL` w `app/online/content.tsx`, plik w `public/videos/vsl.mp4` |
| Tytuł i opis w Google | `metadata` w `page.tsx` danej strony, domyślne w `app/layout.tsx` |

## Nowa podstrona

1. Utwórz folder w `app/`, np. `app/nowa/`, a w nim `page.tsx`. Strona będzie pod adresem `/nowa`.
2. Złóż ją z gotowych klocków: `SiteHeader`, `Section`, `SectionHeading`, `Prose`, `DmBlock`, `SiteFooter`.
3. Dopisz adres do `app/sitemap.ts`.

## Statystyki (Umami)

- Statystyki odwiedzin zbiera Umami: panel na [cloud.umami.is](https://cloud.umami.is). Nie używa cookies, więc strona nie ma banera zgody.
  Identyfikator strony jest w `lib/site.ts` (`UMAMI_WEBSITE_ID`).
- **Sekcje:** każda sekcja z propem `track` (np. `<Section track="Historie">`) wysyła zdarzenie, gdy ktoś do niej dojdzie,
  np. `online 02 Historie`. W panelu Umami → Events widać, ile osób doszło do której sekcji (lista działa jak lejek).
  Obsługuje to `components/site/SectionTracker.tsx`; nowa sekcja liczy się sama, wystarczy dać jej `track`.
- **Klik DM:** każde kliknięcie przycisku „Napisz do mnie” (pole `miejsce`, np. `online-hero`).
- **Film VSL:** włączenie filmu w hero.
- **Nagranie historii:** włączenie nagrania w karcie historii (pole `osoba`, np. `Maja`).
- Szczegóły zdarzenia (np. który przycisk DM): Umami → Events → kliknij nazwę zdarzenia → Properties.
