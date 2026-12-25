# Instagram @trop_lead – instrukcja dla świeżej sesji

Wszystko, czego potrzebuje nowa sesja, żeby publikować i planować posty bez historii poprzednich rozmów.
Zasady wspólne dla wszystkich sesji TropLead są w Mózgu: arkusz „TropLead – Baza (serce)”
(ID `1Vdqla2AyfxBkw0Ayu7oXwjZpbGD9zb9A9AEytcA_pbA`), zakładka „Ściąga” (wiersz „Instagram”, „Darmowa próbka”,
„Słowo lead”, „Nic zmyślonego”). Ściąga ma pierwszeństwo przed tym plikiem.

## Publikacja jednego posta

```bash
git clone https://github.com/barttroplead-gif/troplead-social-assets /home/user/troplead-social-assets  # jeśli brak
cd /home/user/troplead-social-assets && git pull
python3 publish.py 2026-wNN pX
```

- `publish.py` czyta `2026-wNN/posts.json`. Post z polem `reel` idzie jako Rolka (MP4), z kilkoma obrazami bez `reel` jako karuzela, z jednym obrazem jako zdjęcie.
- Token Meta wstrzykuje proxy środowiska (sekret dla graph.facebook.com). Konto IG: `17841428078997838`.
- Obrazy i MP4 muszą być wypchnięte do GitHuba przed publikacją (Instagram pobiera je z raw.githubusercontent.com).
- **Błąd HTTP 500 z media_publish:** post często i tak wychodzi. Przed ponowną próbą sprawdź ostatnie posty:
  `python3 -c "import publish;print(publish.call('GET',publish.IG_USER+'/media',fields='timestamp,permalink',limit=3))"`
- API nie usuwa postów, nie daje statystyk zasięgu, nie dodaje muzyki do karuzel (P-379).

## Zasady treści (P-382, P-378, Ściąga)

- Pn–sob o 8:00 (07:00 UTC zimą), od 14.12.2026 (decyzja Barta 12.12). Numeracja w posts.json: p1 = poniedziałek … p6 = sobota (sobota lżejsza, bez oferty). Format na zmianę: rolka / karuzela. Język na zmianę: PL / EN (cały post w jednym języku).
- Rolki: natywnie 1080×1920 (`tall()` w `tools/render_lib.js`), za każdym razem **inna muzyka**: `python3 tools/reel.py OUT.mp4 --music N IMG` (presety 0–5, rotuj, zapisz `music` w posts.json).
- Karuzele: 3 slajdy 1080×1350, bez muzyki.
- Styl „mieszanka”: zdjęcie z Pexels (po ID, obejrzyj podgląd, bez cudzych marek) + realistyczny podgląd produktu (arkusz, mail, tabela); dane kontaktowe rozmyte i podpisane jako przykład. Zero „typowych obrazków AI” (plakaty z hasłami, rysunkowe postacie, ozdobne ikony).
- Jedyny kontakt info@troplead.com. CTA: przykład dopiero po krótkiej rozmowie („Chcesz najpierw zobaczyć przykład? Umówmy krótką rozmowę: info@troplead.com” / „Want to see an example first? Let's have a short call: info@troplead.com”). Język klienta: „firmy pasujące do oferty”, „osoba decyzyjna”, „nowi klienci” zamiast „lead”.
- Liczby tylko z GUS (ssgk.stat.gov.pl/Handel_zagraniczny.html) ze źródłem i datą publikacji. Posty z danymi GUS działały najlepiej.
- Od 12.12.2026 ten sam post idzie też na stronę FB „Trop Lead“ (ID 1489834747545478) przez `python3 publish_fb.py 2026-wNN pX` (sprawdzenie: `--last`). Na FB tylko strona Trop Lead: nie komentujemy, nie lajkujemy, nie udostępniamy cudzych postów ani w grupach. troplead.com nie ruszamy.

## Tworzenie tygodnia

1. Skopiuj `2026-w50/graphics.js` do `2026-wNN/graphics.js` i zmień treści (helpery z `tools/render_lib.js`).
2. `PHOTO_CACHE=/tmp/troplead-photos NODE_PATH=$(npm root -g) node 2026-wNN/graphics.js OUT_DIR` → PNG; zapisz jako JPG w `2026-wNN/`.
3. Rolki przez `tools/reel.py`, opisy w `2026-wNN/posts.json` (pola: date, images, reel, music, lang, format, caption).
4. `git add -A && git commit && git push` (jeśli push odmówi, dołącz repo narzędziem add_repo z dostępem push).

## Stan rotacji (aktualizuj po każdym tygodniu)

- Ostatni zaplanowany post: 2.01.2027 rolka EN (2026-w53 p6, muzyka 1, sobota).
- 2026-w52 przygotowany 21.12 ręcznie (piątkowe zadanie 18.12 nie ruszyło: limit użycia); p1 opublikowany 21.12 po 8:00. 24–26.12 posty świąteczne bez oferty.
- 2026-w53 (28.12–2.01; tydzień ISO 53, folder 2026-w53 także dla 1–2.01.2027) przygotowany 25.12 przez piątkowe zadanie. p1 i p2: dane GUS I–X 2026 (publikacja 23.12.2026); 31.12 i 1.01 lżejsze, bez oferty.
- Następny tydzień (4–9.01.2027, folder 2027-w01) zaczyna się od **karuzeli PL**, potem rolka EN itd. (p1–p6, pn–sob). Uwaga: 6.01 święto (Trzech Króli) – lżejszy post.
- Muzyka ostatnio: w52 2, 3, 4; w53 5, 0, 1 → następna rolka: **2**, potem 3, 4, …
- Zdjęcia Pexels już użyte (można powtarzać, ale z umiarem): 36652842 (port), 13008066 (kolejka ciężarówek), 21367059 (dłonie przy laptopie),
  7718881 (laptop z góry), 8640097 (notatki), 5908723 (biurko), 5971258 (pisanie na laptopie), 279645 (tapicer), 12899130 (laptop),
  5520286 (rozmowa dwóch osób przy stole), 10041247 (rozmowa przy stole w biurze), 7255775 (pisanie na laptopie, bok), 5386483 (notatki przy laptopie),
  12899117 (spotkanie przy stole z laptopami), 5124870 (planer na biurku), 36733323 (spotkanie w jasnym biurze), 4963359 (uścisk dłoni, ulica), 9490632 (uścisk dłoni, granat),
  6400366 (świąteczny stroik przy laptopie), 6400304 (biuro przy choince), 6405887 (biurko z napisem Happy New Year),
  3063470 (kontenery w porcie z góry), 12706241 (puste regały magazynu), 8472576 (pisanie na laptopie, jasne biurko), 461069 (notatki w pustym zeszycie),
  10696567 (zimne ognie i kieliszki), 33000968 (kubek przy laptopie).
  Odrzucone: 7644144 (białe tło żaluzji, nieczytelny nagłówek), 16325212 (widoczne logo ciężarówek), 22730367 (logo MSC), 35138560 (targi, czytelne nazwy stoisk), 36522033 (targi, logo CRRC),
  8518647 (logo na kubku), 7688118 (napis „strategy”), 33350398 (logo na długopisie), 6862851 (czytelne notatki w kalendarzu),
  1267329 (logo wózka widłowego), 8937364 (logo na laptopie), 19419469 (czytelny ekran).

## Zadania planujące (od 6.12.2026)

- Plan tygodnia: zadanie Barta „Insta Tańsza Wersja” (trig_01QPXEaB9iJCG63an5FpFByT), pt 13:45 Warszawa, nowa sesja, z konektorem Google Sheets (Mózg).
- Stare zadanie bez Mózgu (trig_01QyR7aGHsg2gWTE9AUioRC7, 13:43) wyłączone, nie usuwać.
