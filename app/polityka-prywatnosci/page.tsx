/**
 * Strona /polityka-prywatnosci (RODO). Treść dokumentu; wygląd daje wspólny komponent LegalPage.
 * Na podstawie szablonu „Polityka prywatności”, z sekcjami dopasowanymi do tego, z czego naprawdę korzysta strona
 * (bez sklepu, kont i newslettera). Dane właściciela uzupełnia się w LEGAL w lib/site.ts.
 * Po zmianie treści zaktualizuj datę w `updated`. Sekcja id="cookies" jest linkowana z innych miejsc.
 */
import type { Metadata } from "next";
import { LegalPage, legalOwner } from "@/components/site/LegalPage";
import { CONTACT_EMAIL, LEGAL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description: "Polityka prywatności strony dekomplikator.com: jakie dane są przetwarzane, w jakim celu i jakie masz prawa.",
  alternates: { canonical: "/polityka-prywatnosci" },
};

const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
const domain = SITE_URL.replace("https://", "");

export default function PolitykaPrywatnosciPage() {
  return (
    <LegalPage
      eyebrow="Polityka prywatności"
      title={
        <>
          Polityka prywatności
          <span className="block text-brand-light">i ochrona danych</span>
        </>
      }
      updated="10 grudnia 2026 r."
    >
      <p>
        W związku ze świadczeniem usług przetwarzam Twoje dane osobowe zgodnie z RODO, czyli Rozporządzeniem Parlamentu
        Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (ogólne rozporządzenie o ochronie danych). Poniżej
        znajdziesz wszystkie ważne informacje na ten temat.
      </p>

      <section>
        <h2>1. Kto jest administratorem Twoich danych?</h2>
        <p>Administratorem Twoich danych osobowych jest {legalOwner()}.</p>
      </section>

      <section>
        <h2>2. Jak możesz się ze mną skontaktować?</h2>
        <ul>
          <li>e-mailem: {email},</li>
          {LEGAL.address && <li>listownie: {LEGAL.address}.</li>}
        </ul>
      </section>

      <section>
        <h2>3. Na jakiej podstawie przetwarzam Twoje dane?</h2>
        <p>Podstawa prawna zależy od tego, w jaki sposób się ze mną kontaktujesz lub ze mną współpracujesz.</p>

        <h3>3.1. Gdy odwiedzasz stronę {domain}</h3>
        <p>
          Przetwarzam dane w celu zapewnienia prawidłowego działania strony, jej bezpieczeństwa oraz prowadzenia statystyk
          odwiedzin (np. ile osób weszło na stronę, do których sekcji doszło, ile razy kliknięto przycisk kontaktu). Serwer
          strony zapisuje techniczne logi (np. adres IP, typ przeglądarki, datę wizyty). Statystyki prowadzę w narzędziu Umami,
          które nie używa plików cookies i nie zapisuje Twojego adresu IP, a dane prezentuje wyłącznie w formie zbiorczej.
        </p>
        <p>
          Podstawą prawną jest mój prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO), polegający na zapewnieniu działania
          strony, jej bezpieczeństwa i prowadzeniu statystyk jej używania.
        </p>

        <h3>3.2. Gdy kontaktujesz się ze mną (Instagram, e-mail, WhatsApp, telefon)</h3>
        <p>
          Przetwarzam dane, które mi przekażesz, np. imię i nazwisko, nazwę profilu, adres e-mail, numer telefonu i treść
          wiadomości, w celu odpowiedzi i prowadzenia rozmowy. Podstawą prawną jest mój prawnie uzasadniony interes w
          prowadzeniu korespondencji (art. 6 ust. 1 lit. f RODO), a jeśli pytasz o współpracę – działania na Twoje żądanie przed
          zawarciem umowy (art. 6 ust. 1 lit. b RODO).
        </p>

        <h3>3.3. Gdy korzystasz z moich usług trenerskich</h3>
        <p>
          Jeżeli zostajesz moim podopiecznym (prowadzenie online lub treningi stacjonarne), przetwarzam Twoje dane w celu
          zawarcia i wykonania umowy (art. 6 ust. 1 lit. b RODO), w celu wypełnienia obowiązków prawnych, w szczególności
          rachunkowych i podatkowych (art. 6 ust. 1 lit. c RODO), oraz w celu ustalenia, dochodzenia lub obrony przed
          roszczeniami, co jest moim prawnie uzasadnionym interesem (art. 6 ust. 1 lit. f RODO).
        </p>

        <h3>3.4. Gdy przekazujesz mi dane o stanie zdrowia</h3>
        <p>
          W ramach współpracy (np. w ankiecie na start, raportach czy nagraniach) możesz przekazywać mi informacje o swoim
          zdrowiu, np. o urazach, chorobach, bólu czy alergiach pokarmowych. To szczególna kategoria danych, którą chronię ze
          szczególną starannością. Przetwarzam je wyłącznie na podstawie Twojej wyraźnej zgody (art. 9 ust. 2 lit. a RODO), w
          celu dopasowania treningu i wskazówek żywieniowych do Twojego stanu zdrowia.
        </p>
        <p>
          Podanie tych danych jest dobrowolne, ale bez nich nie będę w stanie w pełni dopasować usługi do Twojej sytuacji.
          Zgodę możesz wycofać w każdej chwili.
        </p>

        <h3>3.5. Gdy publikuję Twoją historię lub opinię</h3>
        <p>
          Historie podopiecznych, nagrania rozmów, zdjęcia i opinie publikuję na stronie i w mediach społecznościowych
          wyłącznie za zgodą osoby, której dotyczą (art. 6 ust. 1 lit. a RODO oraz art. 81 ustawy o prawie autorskim i prawach
          pokrewnych). Zgodę możesz wycofać w każdej chwili, a wtedy usunę dane materiały. Opinie z Google pochodzą z mojej
          wizytówki w Google i podpisuję je imieniem lub nazwą profilu autora.
        </p>

        <h3>3.6. Gdy odwiedzasz moje profile w mediach społecznościowych</h3>
        <p>
          Prowadzę profile na Instagramie i YouTube. Jeśli je obserwujesz, komentujesz lub reagujesz na posty i filmy,
          przetwarzam Twoje dane w celu prowadzenia profili, komunikacji i statystyk, co jest moim prawnie uzasadnionym
          interesem (art. 6 ust. 1 lit. f RODO). Platformy przetwarzają dane również na własnych zasadach, opisanych w ich
          politykach prywatności.
        </p>
      </section>

      <section>
        <h2>4. Komu mogą zostać udostępnione Twoje dane?</h2>
        <p>Korzystam z pomocy zewnętrznych firm, dlatego Twoje dane mogą zostać przekazane:</p>
        <ul>
          <li>Netlify, Inc. – hosting strony,</li>
          <li>Umami Software, Inc. – statystyki odwiedzin strony (bez cookies i bez zapisywania adresu IP),</li>
          <li>
            Meta Platforms Ireland Ltd. i Meta Platforms, Inc. – Instagram i WhatsApp, jeśli się przez nie kontaktujemy,
          </li>
          <li>
            Google Ireland Ltd. i Google LLC – poczta e-mail, dokumenty współpracy oraz YouTube (film na stronie wczytuje się
            dopiero po kliknięciu),
          </li>
          <li>bankowi i operatorowi BLIK – przy płatnościach,</li>
          <li>biuru rachunkowemu – jeśli korzystam z jego usług,</li>
          <li>organom publicznym – gdy wymagają tego przepisy prawa.</li>
        </ul>
        <p>
          Część z tych firm może przetwarzać dane poza Europejskim Obszarem Gospodarczym, w szczególności w USA. Podstawą
          przekazania jest decyzja Komisji Europejskiej w sprawie programu EU-US Data Privacy Framework albo standardowe klauzule
          umowne zatwierdzone przez Komisję Europejską.
        </p>
      </section>

      <section>
        <h2>5. Jak długo przechowuję Twoje dane?</h2>
        <p>Przechowuję dane tylko tak długo, jak jest to potrzebne, a potem je usuwam:</p>
        <ul>
          <li>
            dane z wizyty na stronie – logi serwera przez okres ustalony przez dostawcę hostingu, statystyki w formie zbiorczej
            do 6 miesięcy,
          </li>
          <li>
            dane z korespondencji – przez czas rozmowy i do 3 miesięcy po jej zakończeniu, jeśli nie dojdzie do współpracy,
          </li>
          <li>
            dane podopiecznych – przez czas współpracy i 3 lata po jej zakończeniu (okres przedawnienia roszczeń), a dane
            potrzebne do celów podatkowych i rachunkowych – przez 5 lat od końca roku, w którym upłynął termin płatności podatku,
          </li>
          <li>dane o zdrowiu – do końca współpracy albo do wycofania zgody, jeśli nastąpi wcześniej,</li>
          <li>historie, nagrania i opinie – do wycofania zgody,</li>
          <li>
            dane z mediów społecznościowych – przez czas interakcji z moim profilem i do roku po jej zakończeniu.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Jakie masz prawa?</h2>
        <p>W związku z przetwarzaniem Twoich danych przysługuje Ci prawo do:</p>
        <ul>
          <li>
            <strong>dostępu</strong> – możesz żądać potwierdzenia, czy przetwarzam Twoje dane, oraz informacji, jakie dane i w
            jakim celu przetwarzam,
          </li>
          <li>
            <strong>sprostowania</strong> – nieprawidłowych danych oraz uzupełnienia niekompletnych,
          </li>
          <li>
            <strong>usunięcia danych</strong> – gdy nie są już potrzebne, wycofasz zgodę, wniesiesz skuteczny sprzeciw, dane były
            przetwarzane niezgodnie z prawem albo muszą zostać usunięte z mocy prawa (nie dotyczy to danych potrzebnych do
            wypełnienia obowiązku prawnego lub obrony roszczeń),
          </li>
          <li>
            <strong>ograniczenia przetwarzania</strong> – np. na czas sprawdzenia prawidłowości danych albo rozpatrzenia
            sprzeciwu,
          </li>
          <li>
            <strong>przeniesienia danych</strong> – otrzymania ich w powszechnie używanym formacie, jeśli przetwarzam je na
            podstawie zgody lub umowy w sposób zautomatyzowany,
          </li>
          <li>
            <strong>sprzeciwu</strong> – wobec przetwarzania opartego na moim prawnie uzasadnionym interesie,
          </li>
          <li>
            <strong>cofnięcia zgody</strong> – w dowolnym momencie, bez wpływu na zgodność z prawem przetwarzania przed jej
            cofnięciem,
          </li>
          <li>
            <strong>wniesienia skargi</strong> do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).
          </li>
        </ul>
        <p>Aby skorzystać ze swoich praw, napisz do mnie na adres {email}.</p>
      </section>

      <section>
        <h2>7. O czym jeszcze warto wiedzieć?</h2>
        <p>
          Twoje dane nie są wykorzystywane do zautomatyzowanego podejmowania decyzji, w tym profilowania, o którym mowa w art. 22
          RODO.
        </p>
        <p>
          Podanie danych jest dobrowolne. Bez nich nie będę mógł jednak odpowiedzieć na wiadomość ani zawrzeć i wykonać umowy, a
          bez danych o zdrowiu – w pełni dopasować usługi do Twojego stanu zdrowia.
        </p>
      </section>

      <section id="cookies">
        <h2>8. Pliki cookies i statystyki</h2>
        <p>
          Pliki cookies to małe pliki zapisywane na Twoim urządzeniu przez stronę internetową. Moja strona nie używa plików
          cookies do celów analitycznych ani marketingowych, dlatego nie wyświetla banera z prośbą o zgodę.
        </p>
        <p>
          Statystyki odwiedzin prowadzę w narzędziu Umami, które działa bez plików cookies, nie zapisuje niczego na Twoim
          urządzeniu i nie śledzi Cię między stronami. Zbiera m.in. informację o odwiedzonych podstronach i sekcjach,
          kliknięciach w przyciski kontaktu, typie urządzenia i przeglądarki oraz przybliżonej lokalizacji (kraj, miasto), bez
          zapisywania adresu IP.
        </p>
        <p>
          Film na stronie z prowadzeniem online pochodzi z YouTube. Dopóki go nie klikniesz, widzisz tylko zdjęcie zapisane na
          mojej stronie i nic nie łączy się z YouTube. Po kliknięciu odtwarzacz wczytuje się z domeny youtube-nocookie.com, a
          Google może zapisać na Twoim urządzeniu własne pliki i przetwarza dane zgodnie ze swoją polityką prywatności. Podobnie
          link „Otwórz w Mapach Google” prowadzi do serwisu Google.
        </p>
        <p>
          Pliki cookies możesz w każdej chwili ograniczyć lub wyłączyć w ustawieniach swojej przeglądarki. Nie wpłynie to na
          działanie mojej strony.
        </p>
      </section>

      <section>
        <h2>9. Zmiany polityki</h2>
        <p>
          Polityka prywatności może być aktualizowana, np. przy dodaniu nowych narzędzi lub zmianie sposobu kontaktu. Aktualna
          wersja jest zawsze dostępna na tej stronie.
        </p>
      </section>
    </LegalPage>
  );
}
