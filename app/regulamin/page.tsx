/**
 * Strona /regulamin. Treść dokumentu; wygląd daje wspólny komponent LegalPage.
 * Na podstawie szablonu „Regulamin serwisu” dopasowanego do tego, jak naprawdę działa współpraca:
 * strona jest informacyjna, umowę ustalamy w wiadomości / rozmowie, płatność przelewem lub BLIK-iem.
 * Dane właściciela (adres, NIP, REGON) uzupełnia się w LEGAL w lib/site.ts.
 * Po zmianie treści zaktualizuj datę w `updated` i w punkcie „Postanowienia końcowe”.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, legalOwner } from "@/components/site/LegalPage";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_PROFILE_URL, LEGAL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Regulamin",
  description: "Regulamin serwisu dekomplikator.com i zasady współpracy trenerskiej.",
  alternates: { canonical: "/regulamin" },
};

/** Data wejścia w życie tej wersji regulaminu. */
const EFFECTIVE_DATE = "10 grudnia 2026 r.";

const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
const domain = SITE_URL.replace("https://", "");

export default function RegulaminPage() {
  return (
    <LegalPage eyebrow="Regulamin" title="Regulamin serwisu" updated={EFFECTIVE_DATE}>
      <p>
        Serwis, działający pod adresem internetowym {domain}, jest prowadzony przez: {legalOwner()}.
      </p>

      <section>
        <h2>1. Postanowienia ogólne</h2>
        <p>1.1. Terminy użyte w Regulaminie oznaczają:</p>
        <ul>
          <li>
            <strong>Konsument</strong> – osoba fizyczna dokonująca czynności prawnej niezwiązanej bezpośrednio z jej działalnością
            gospodarczą lub zawodową, posiadająca dodatkowe uprawnienia wynikające m.in. z ustawy z dnia 30 maja 2014 r. o prawach
            konsumenta.
          </li>
          <li>
            <strong>Przedsiębiorca Indywidualny</strong> – osoba fizyczna zawierająca umowę związaną bezpośrednio z prowadzoną przez
            nią działalnością gospodarczą, jeśli z treści tej umowy wynika, że nie posiada ona dla niej charakteru zawodowego.
          </li>
          <li>
            <strong>Regulamin</strong> – niniejszy Regulamin Serwisu.
          </li>
          <li>
            <strong>Serwis</strong> – strona internetowa dostępna pod adresem {domain}.
          </li>
          <li>
            <strong>Usługi trenerskie</strong> – świadczone przeze mnie usługi: prowadzenie treningowe online (plan treningowy,
            wskazówki żywieniowe, analiza techniki, raporty i kontakt) oraz treningi personalne stacjonarne w Jaworznie.
          </li>
          <li>
            <strong>Treści</strong> – wszelkie materiały udostępniane w Serwisie lub w ramach Usług trenerskich, w tym teksty,
            grafiki, infografiki, nagrania, plany treningowe i materiały żywieniowe.
          </li>
          <li>
            <strong>Umowa</strong> – umowa o świadczenie Usług trenerskich zawarta między nami na zasadach opisanych w pkt 3.
          </li>
          <li>
            <strong>Usługodawca / Ja</strong> – {legalOwner()}.
          </li>
          <li>
            <strong>Użytkownik / Ty</strong> – osoba korzystająca z Serwisu lub z Usług trenerskich.
          </li>
        </ul>
        <p>
          1.2. Regulamin określa zasady korzystania z Serwisu, w tym świadczenia usług drogą elektroniczną w rozumieniu ustawy z dnia
          18 lipca 2002 r. o świadczeniu usług drogą elektroniczną, oraz zasady zawierania i wykonywania Umów o Usługi trenerskie.
        </p>
        <p>
          1.3. Serwis służy do zapoznawania się z informacjami o mnie i o Usługach trenerskich, w tym z historiami i opiniami
          podopiecznych. Korzystanie z Serwisu jest bezpłatne i nie wymaga zakładania konta. Umowa o świadczenie usług drogą
          elektroniczną w tym zakresie zostaje zawarta w chwili wejścia na stronę i rozwiązuje się z chwilą jej opuszczenia.
        </p>
        <p>
          1.4. Umowy zawierane są zgodnie z prawem polskim i niniejszym Regulaminem, chyba że przepisy bezwzględnie obowiązującego
          prawa stanowią inaczej.
        </p>
        <p>
          1.5. Niektóre postanowienia Regulaminu przyznają dodatkowe uprawnienia Konsumentom i Przedsiębiorcom Indywidualnym. Nie
          oznacza to, że uprawnienia te przysługują również pozostałym Użytkownikom.
        </p>
        <p>
          1.6. Możesz kontaktować się ze mną mailowo: {email}
          {LEGAL.address ? `, listownie: ${LEGAL.address}` : ""} albo przez Instagram{" "}
          <a href={INSTAGRAM_PROFILE_URL} target="_blank" rel="noopener noreferrer">
            @{INSTAGRAM_HANDLE}
          </a>
          .
        </p>
        <p>
          1.7. Terminy liczę zgodnie z art. 111 Kodeksu cywilnego: termin oznaczony w dniach kończy się z upływem ostatniego dnia,
          a jeżeli jego początkiem jest pewne zdarzenie, nie liczy się dnia, w którym to zdarzenie nastąpiło.
        </p>
        <p>
          1.8. Informacje o Usługach trenerskich zamieszczone w Serwisie, w tym ceny, nie stanowią oferty w rozumieniu Kodeksu
          cywilnego, a jedynie zaproszenie do rozpoczęcia rozmów (art. 71 Kodeksu cywilnego).
        </p>
      </section>

      <section>
        <h2>2. Wymagania techniczne</h2>
        <p>
          2.1. Do korzystania z Serwisu potrzebujesz urządzenia z dostępem do Internetu i aktualną przeglądarką internetową
          (np. Chrome, Firefox, Safari, Edge) z włączoną obsługą JavaScript.
        </p>
        <p>
          2.2. Korzystanie z usług świadczonych drogą elektroniczną może wiązać się z zagrożeniami, takimi jak złośliwe
          oprogramowanie czy próby wyłudzenia danych. Zalecam aktualizowanie systemu i przeglądarki, korzystanie z programu
          antywirusowego oraz sprawdzanie, czy jesteś na właściwej stronie (adres {domain} i szyfrowane połączenie).
        </p>
        <p>
          2.3. Dokładam starań, aby Serwis działał bez przerw. Mogę jednak czasowo wstrzymać jego działanie w celu prac
          technicznych. Nie odpowiadam za awarie i błędy techniczne powstałe nie z mojej winy.
        </p>
        <p>
          2.4. Zabronione jest dostarczanie do Serwisu treści o charakterze bezprawnym oraz korzystanie z niego w sposób
          naruszający prawo, dobre obyczaje lub prawa osób trzecich.
        </p>
      </section>

      <section>
        <h2>3. Zawarcie Umowy o Usługi trenerskie</h2>
        <p>
          3.1. Aby rozpocząć współpracę, piszesz do mnie wiadomość na Instagramie albo e-mailem. Przed zawarciem Umowy możemy
          odbyć bezpłatną i niezobowiązującą rozmowę (głosową lub wideo).
        </p>
        <p>
          3.2. Zakres usługi, cenę, czas trwania współpracy (np. miesiąc albo 3 miesiące), termin rozpoczęcia i sposób płatności
          ustalamy indywidualnie przed rozpoczęciem współpracy. Podsumowanie tych ustaleń wraz z linkiem do Regulaminu przesyłam
          Ci wiadomością na Instagramie lub e-mailem.
        </p>
        <p>
          3.3. Umowa zostaje zawarta w chwili, gdy potwierdzisz ustalenia z pkt 3.2 (np. odpowiadając na wiadomość) albo
          dokonasz płatności, w zależności od tego, co nastąpi wcześniej. Umowa jest zawierana na odległość.
        </p>
        <p>
          3.4. Umowę zawieram na czas określony, ustalony zgodnie z pkt 3.2. Przedłużenie współpracy wymaga ponownego ustalenia
          warunków i płatności za kolejny okres. Umowa nie odnawia się automatycznie.
        </p>
        <p>
          3.5. Do wykonania Umowy mogę potrzebować informacji o Twoim trybie życia, doświadczeniu treningowym, celach i stanie
          zdrowia (np. w ankiecie na start). Podanie tych informacji jest dobrowolne, ale bez nich nie dopasuję usługi do Twojej
          sytuacji. Zasady przetwarzania tych danych opisuje <Link href="/polityka-prywatnosci">Polityka prywatności</Link>.
        </p>
      </section>

      <section>
        <h2>4. Ceny i promocje</h2>
        <p>4.1. Ceny podane w Serwisie lub w rozmowie są cenami końcowymi w złotych polskich.</p>
        <p>
          4.2. Mogę zmieniać ceny, wprowadzać nowe usługi oraz przeprowadzać i odwoływać promocje. Zmiany nie dotyczą Umów
          zawartych przed ich wprowadzeniem.
        </p>
        <p>
          4.3. Przy każdej obniżce ceny w ramach promocji podaję również najniższą cenę danej usługi z 30 dni przed wprowadzeniem
          obniżki.
        </p>
        <p>4.4. Promocje nie łączą się, chyba że warunki danej promocji stanowią inaczej.</p>
      </section>

      <section>
        <h2>5. Płatności</h2>
        <p>5.1. Płatności za Usługi trenerskie dokonujesz z góry, za cały uzgodniony okres, chyba że ustalimy inaczej.</p>
        <p>5.2. Możesz zapłacić:</p>
        <ul>
          <li>przelewem na mój rachunek bankowy, którego numer podam Ci po zawarciu Umowy,</li>
          <li>przelewem na telefon za pośrednictwem usługi BLIK.</li>
        </ul>
        <p>5.3. Na Twoją prośbę wystawiam rachunek za usługę i przesyłam go na podany adres e-mail.</p>
      </section>

      <section>
        <h2>6. Realizacja Usług trenerskich</h2>
        <p>
          6.1. Rozpoczynam świadczenie usługi w uzgodnionym terminie, po zaksięgowaniu płatności. Plany treningowe, materiały i
          inne Treści przekazuję w formie elektronicznej, np. wiadomością, e-mailem, w udostępnionym dokumencie lub aplikacji.
        </p>
        <p>
          6.2. Kontakt w trakcie współpracy odbywa się w kanałach i terminach ustalonych na start (np. WhatsApp, odpowiedź w
          ciągu 24 godzin w dni robocze, cotygodniowe raporty).
        </p>
        <p>
          6.3. Treningi stacjonarne odbywają się w ustalonym miejscu i terminie. Zasady odwoływania i przekładania treningów
          ustalamy przed rozpoczęciem współpracy.
        </p>
      </section>

      <section>
        <h2>7. Zdrowie i bezpieczeństwo</h2>
        <p>
          7.1. Usługi trenerskie i Treści dotyczą treningu i zdrowego trybu życia. Nie stanowią porady lekarskiej w rozumieniu
          ustawy z dnia 5 grudnia 1996 r. o zawodach lekarza i lekarza dentysty ani nie zastępują konsultacji z lekarzem,
          fizjoterapeutą lub dietetykiem klinicznym.
        </p>
        <p>
          7.2. Dokładam starań, aby Treści były zgodne z aktualną, popartą badaniami wiedzą o treningu i aktywności fizycznej, i
          przygotowuję je tak, aby nie prowadziły do pogorszenia zdrowia ani kontuzji.
        </p>
        <p>
          7.3. Jeżeli masz chorobę, uraz, jesteś w ciąży lub po porodzie albo masz inne przeciwwskazania do wysiłku, przed
          rozpoczęciem treningów skonsultuj się z lekarzem lub fizjoterapeutą i przekaż mi jego zalecenia.
        </p>
        <p>
          7.4. Ćwiczenia fizyczne mogą powodować np. czasowe bóle mięśni, zmęczenie czy zmianę samopoczucia. Aby ograniczyć
          ryzyko, zalecam:
        </p>
        <ul>
          <li>stosowanie się do zaleceń z planu, bez samodzielnego modyfikowania ich i wybiórczego stosowania,</li>
          <li>zapoznanie się z techniką ćwiczeń przed ich wykonaniem i rozgrzewkę przed treningiem,</li>
          <li>
            nieprzekraczanie obciążenia, które powoduje osłabienie, ból, zawroty głowy lub nadmierne obciążenie stawów,
          </li>
          <li>
            natychmiastowe przerwanie treningu i kontakt z personelem medycznym, jeśli Twoje samopoczucie gwałtownie się
            pogorszy (np. zawroty głowy, utrata przytomności, przedłużający się ból, skoki ciśnienia).
          </li>
        </ul>
        <p>
          7.5. Nie odpowiadam za kontuzje, pogorszenie stanu zdrowia lub brak oczekiwanych efektów, jeśli nie zastosujesz się do
          zaleceń, zastosujesz je błędnie lub częściowo albo samodzielnie je zmodyfikujesz.
        </p>
        <p>
          7.6. Historie i opinie podopiecznych w Serwisie są publikowane za ich zgodą i pokazują indywidualne efekty. Nie
          stanowią gwarancji takich samych rezultatów.
        </p>
      </section>

      <section>
        <h2>8. Reklamacje</h2>
        <p>
          8.1. Reklamację dotyczącą Serwisu lub Usług trenerskich możesz złożyć e-mailem na adres {email}
          {LEGAL.address ? ` lub listownie na adres: ${LEGAL.address}` : ""}. W reklamacji podaj:
        </p>
        <ul>
          <li>imię i nazwisko,</li>
          <li>dane do kontaktu, w tym adres e-mail,</li>
          <li>opis problemu,</li>
          <li>czego oczekujesz.</li>
        </ul>
        <p>8.2. Przed rozpatrzeniem reklamacji mogę poprosić Cię o dodatkowe informacje.</p>
        <p>
          8.3. Odpowiadam na reklamację w ciągu 14 dni od jej otrzymania, a jeśli poprosiłem o dodatkowe informacje – w ciągu 14
          dni od ich otrzymania. Odpowiedź wysyłam na adres e-mail podany w reklamacji, a gdy go nie podano – na wskazany adres
          korespondencyjny.
        </p>
      </section>

      <section>
        <h2>9. Prawo odstąpienia od Umowy</h2>
        <p>
          9.1. Jeżeli jesteś Konsumentem lub Przedsiębiorcą Indywidualnym, możesz odstąpić od Umowy zawartej na odległość w
          terminie 14 dni od dnia jej zawarcia, bez podania przyczyny i bez ponoszenia kosztów, z zastrzeżeniem pkt 9.4–9.6.
        </p>
        <p>
          9.2. Aby odstąpić od Umowy, wyślij mi oświadczenie o odstąpieniu, np. e-mailem na adres {email}. Możesz skorzystać ze
          wzoru formularza zamieszczonego na końcu Regulaminu, ale nie jest to obowiązkowe. Do zachowania terminu wystarczy
          wysłanie oświadczenia przed jego upływem.
        </p>
        <p>
          9.3. W przypadku odstąpienia Umowę uważa się za niezawartą. Zwracam płatność niezwłocznie, nie później niż w ciągu 14
          dni od otrzymania oświadczenia, tym samym sposobem, jakiego użyłeś(-aś) do zapłaty, chyba że wyraźnie zgodzisz się na
          inny sposób niewiążący się dla Ciebie z kosztami.
        </p>
        <p>
          9.4. Jeżeli wyraźnie zażądasz rozpoczęcia świadczenia usługi przed upływem terminu na odstąpienie, a następnie od Umowy
          odstąpisz, zapłacisz za usługi wykonane do chwili odstąpienia, proporcjonalnie do zakresu Umowy.
        </p>
        <p>
          9.5. Prawo odstąpienia nie przysługuje w odniesieniu do usługi wykonanej w pełni, jeżeli rozpocząłem ją za Twoją wyraźną
          i uprzednią zgodą, a Ty przed rozpoczęciem świadczenia zostałeś(-aś) poinformowany(-a), że po jej wykonaniu utracisz
          prawo odstąpienia, i przyjąłeś(-ęłaś) to do wiadomości.
        </p>
        <p>
          9.6. Prawo odstąpienia nie przysługuje również w odniesieniu do treści cyfrowych niedostarczanych na nośniku
          materialnym (np. gotowego planu treningowego w pliku), jeżeli rozpocząłem ich dostarczanie za Twoją wyraźną i uprzednią
          zgodą, po poinformowaniu Cię o utracie prawa odstąpienia, i przekazałem Ci potwierdzenie na trwałym nośniku (np.
          e-mailem).
        </p>
      </section>

      <section>
        <h2>10. Zgodność Treści z Umową</h2>
        <p>
          10.1. Odpowiadam wobec Konsumentów i Przedsiębiorców Indywidualnych za zgodność Treści cyfrowych (np. planów i
          materiałów) z Umową, na zasadach ustawy o prawach konsumenta. Wobec pozostałych Użytkowników odpowiadam na zasadach
          Kodeksu cywilnego, z zastrzeżeniem pkt 12.3.
        </p>
        <p>
          10.2. Jeśli Treść jest niezgodna z Umową (np. jej opis, zakres lub przydatność do uzgodnionego celu nie odpowiada
          ustaleniom), możesz żądać doprowadzenia jej do zgodności z Umową. Zrobię to w rozsądnym czasie i na własny koszt.
        </p>
        <p>
          10.3. Jeśli doprowadzenie do zgodności jest niemożliwe albo wymagałoby nadmiernych kosztów, możesz złożyć oświadczenie
          o obniżeniu ceny albo – jeżeli brak zgodności nie jest nieistotny – o odstąpieniu od Umowy.
        </p>
        <p>
          10.4. Jeśli nie dostarczę Ci Treści zgodnie z Umową, możesz wezwać mnie do ich dostarczenia, a gdy nie zrobię tego
          niezwłocznie lub w dodatkowym uzgodnionym terminie – odstąpić od Umowy.
        </p>
      </section>

      <section>
        <h2>11. Prawa autorskie</h2>
        <p>
          11.1. Serwis i jego elementy (teksty, grafiki, zdjęcia, nagrania, układ strony) oraz Treści przekazywane w ramach Usług
          trenerskich, w tym plany treningowe i infografiki, są utworami chronionymi ustawą z dnia 4 lutego 1994 r. o prawie
          autorskim i prawach pokrewnych. Prawa do nich przysługują mnie albo innym uprawnionym osobom.
        </p>
        <p>
          11.2. Otrzymane Treści możesz wykorzystywać wyłącznie na własny, osobisty użytek. Kopiowanie, rozpowszechnianie,
          odsprzedawanie lub udostępnianie ich innym osobom wymaga mojej zgody, chyba że przepisy prawa stanowią inaczej.
        </p>
      </section>

      <section>
        <h2>12. Spory i odpowiedzialność</h2>
        <p>12.1. Spory rozstrzygają właściwe polskie sądy powszechne.</p>
        <p>
          12.2. Jeśli jesteś Konsumentem, możesz skorzystać z pozasądowych sposobów rozpatrywania reklamacji i dochodzenia
          roszczeń, np. zwrócić się o pomoc do powiatowego (miejskiego) rzecznika konsumentów lub organizacji konsumenckiej
          (Federacja Konsumentów, Stowarzyszenie Konsumentów Polskich), albo wystąpić do wojewódzkiego inspektora Inspekcji
          Handlowej o mediację. Informacje znajdziesz na stronie{" "}
          <a href="https://uokik.gov.pl" target="_blank" rel="noopener noreferrer">
            uokik.gov.pl
          </a>
          .
        </p>
        <p>
          12.3. Moja odpowiedzialność wobec Użytkowników niebędących Konsumentami ani Przedsiębiorcami Indywidualnymi jest
          wyłączona w najszerszym zakresie dopuszczalnym przez prawo. Nie dotyczy to szkód wyrządzonych umyślnie.
        </p>
      </section>

      <section>
        <h2>13. Ochrona prywatności</h2>
        <p>
          13.1. Dane osobowe przetwarzam zgodnie z przepisami prawa i <Link href="/polityka-prywatnosci">Polityką prywatności</Link>.
        </p>
        <p>
          13.2. Serwis nie korzysta z plików cookies do celów analitycznych ani marketingowych. Szczegóły opisuje Polityka
          prywatności.
        </p>
      </section>

      <section>
        <h2>14. Postanowienia końcowe</h2>
        <p>
          14.1. Mogę zmienić Regulamin z ważnych przyczyn, takich jak zmiana przepisów prawa, zmiana sposobu świadczenia usług
          lub zakresu działalności. Zmiana wchodzi w życie w terminie nie krótszym niż 14 dni od opublikowania nowej wersji w
          Serwisie. Umowy zawarte przed zmianą są wykonywane na dotychczasowych zasadach.
        </p>
        <p>
          14.2. W sprawach nieuregulowanych Regulaminem stosuje się przepisy Kodeksu cywilnego, ustawy o prawach konsumenta i
          innych właściwych ustaw.
        </p>
        <p>
          14.3. Jeżeli którekolwiek postanowienie Regulaminu zostanie uznane za nieważne prawomocnym orzeczeniem sądu, pozostałe
          postanowienia pozostają w mocy.
        </p>
        <p>14.4. Regulamin obowiązuje od dnia {EFFECTIVE_DATE}</p>
      </section>

      <section id="odstapienie">
        <h2>Załącznik: wzór formularza odstąpienia od Umowy</h2>
        <p>(formularz należy wypełnić i odesłać tylko w przypadku chęci odstąpienia od Umowy)</p>
        <p>
          Adresat: {legalOwner()}, e-mail: {CONTACT_EMAIL}
        </p>
        <p>Niniejszym informuję o moim odstąpieniu od umowy o świadczenie następującej usługi: ……………………</p>
        <p>Data zawarcia umowy: ……………………</p>
        <p>Imię i nazwisko: ……………………</p>
        <p>Adres e-mail: ……………………</p>
        <p>Data i podpis (tylko jeżeli formularz jest przesyłany w wersji papierowej): ……………………</p>
      </section>
    </LegalPage>
  );
}
