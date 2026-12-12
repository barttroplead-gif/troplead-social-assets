// Week 51 (14–19.12.2026, pn–sob). Text-only week: no Pexels photos, no GUS numbers (made in a session without access to them).
// Run: NODE_PATH=$(npm root -g) node 2026-w51/graphics.js OUT_DIR
const L = require('../tools/render_lib.js');
const { page, win, foot, colRow, head, lightHead, tall, notes, numbered, cta } = L;

// Navy brand band instead of a photo (keeps the data-h hook so tall() extends it to the top edge).
const band = h => `<div data-h="${h}" style="position:absolute;left:0;right:0;top:0;height:${h}px;background:linear-gradient(160deg,#0E1E3D 0%,#1A3160 100%)"></div>
<div style="position:absolute;left:72px;top:${h - 6}px;width:120px;height:6px;background:#F2A93B;border-radius:3px"></div>`;

// Mon PL carousel: 5 questions before buying a contact list
const p1_1 = page(`${head('Zanim kupisz kontakty', '5 pytań do dostawcy listy firm.')}
 ${numbered('left:72px;top:330px;width:936px', 'pytania.txt', ['Skąd są dane i czy każde ma źródło z datą?', 'Czy przy firmie jest konkretna osoba decyzyjna?', 'Czy e-mail jest sprawdzony, a nie zgadnięty?', 'Czy ta sama lista trafia też do innych firm?', 'Co, jeśli kontakt okaże się nieaktualny?'])}
 ${foot('1 / 3 →')}`);
const good = [['Źródło i data przy każdym kontakcie', '✓'], ['Imię, nazwisko i stanowisko decydenta', '✓'], ['E-mail z publicznego źródła, nie zgadywany', '✓'], ['Lista tylko dla Ciebie', '✓'], ['Wymiana nieaktualnych kontaktów', '✓']];
const p1_2 = page(`${head('Dobra odpowiedź wygląda tak', 'Jeśli dostawca tego nie ma, uważaj.')}
 ${win('left:72px;top:330px;width:936px', 'kontrola_dostawcy.xlsx', `
  <table>${colRow(['A', 'B'])}
   <tr><th class="n">1</th><th>Co sprawdzasz</th><th style="width:140px">Wynik</th></tr>
   ${good.map(([k, v], i) => `<tr><td class="n">${i + 2}</td><td>${k}</td><td class="ok">${v}</td></tr>`).join('')}
  </table>`)}
 ${foot('2 / 3 →')}`);
const p1_3 = cta('Chcesz najpierw zobaczyć przykład?', 'Umówmy krótką rozmowę.');

// Tue EN reel: info@ vs decision-maker (music 5)
const cmp = [['Who reads it', 'Whoever checks the inbox', 'The person who decides'], ['What happens', 'Forwarded, or lost', 'Read and answered'], ['Your message', 'Generic', 'Fits their role']];
const p2 = tall(page(`${band(560)}
 ${lightHead('Cold email', 'info@ or the decision-maker?')}
 ${win('left:72px;top:440px;width:936px', 'compare.xlsx', `
  <table>${colRow(['A', 'B', 'C'])}
   <tr><th class="n">1</th><th></th><th>info@</th><th style="background:#FBF3E4">Decision-maker</th></tr>
   ${cmp.map(([k, a, b], i) => `<tr><td class="n">${i + 2}</td><td style="font-weight:600;color:#6B7080">${k}</td><td class="bad">${a}</td><td class="ok" style="background:#FFFBF3">${b}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">No published personal email? Use the best confirmed address, marked "attn: name, role".</div>`)}
 ${foot('Write to a person, not an inbox.')}`));

// Wed PL carousel: first email to a new company in 4 steps
const p3_1 = page(`${head('Pierwszy mail do nowej firmy', '4 kroki, które zwiększają szansę na odpowiedź.')}
 ${numbered('left:72px;top:330px;width:936px', 'mail.txt', ['Krótki temat: 2–6 słów z nazwą firmy.', 'Pierwsze zdanie o nich, nie o Tobie.', 'Jedna konkretna korzyść, bez cennika i załączników.', 'Jedno proste pytanie na koniec.'])}
 ${foot('1 / 3 →')}`);
const p3_2 = page(`${head('Przykład tematu', 'Krótko i o nich.')}
 ${win('left:72px;top:330px;width:936px', 'temat.xlsx', `
  <table>${colRow(['A', 'B'])}
   <tr><th class="n">1</th><th>Zamiast</th><th>Lepiej</th></tr>
   <tr><td class="n">2</td><td class="bad">Oferta współpracy!!!</td><td class="ok">Pytanie o sprzedaż w <span class="blur">Firma</span></td></tr>
   <tr><td class="n">3</td><td class="bad">Rozwiązanie dla Twojej firmy</td><td class="ok">Nowi klienci dla <span class="blur">Firma</span></td></tr>
  </table>
  <div class="note" style="padding:16px 22px">Przykład, nazwa firmy ukryta.</div>`)}
 ${foot('2 / 3 →')}`);
const p3_3 = cta('Masz już maila, brakuje adresatów?', 'Znajdziemy firmy pasujące do oferty.');

// Thu EN reel: free official sources of decision-makers (music 0)
const p4 = tall(page(`${band(560)}
 ${lightHead('Free and official', 'Where to find the decision-maker.')}
 ${notes('left:72px;top:440px;width:936px', 'sources.txt', ['Company register: board members and directors.', 'Impressum (DE/AT): managing director by law.', 'Trade fair exhibitor lists: contact person per stand.', 'Press releases: the contact at the bottom.'])}
 ${foot('Every contact with a source.')}`));

// Fri PL carousel: what one row of the list contains (offer)
const row = [['Firma', '<span class="blur">Meble Nowak sp. z o.o.</span>'], ['Dlaczego pasuje', 'Importuje meble, szuka dostawców z PL'], ['Osoba decyzyjna', '<span class="blur">Anna Kowalska</span>, kierownik zakupów'], ['E-mail', '<span class="blur">a.kowalska@firma.pl</span>'], ['Źródło', 'Strona firmy, data sprawdzenia']];
const p5_1 = page(`${head('Lista firm z kontaktami', 'Co jest w jednym wierszu?')}
 ${win('left:72px;top:330px;width:936px', 'lista_firm.xlsx', `
  <table>${row.map(([k, v], i) => `<tr><td class="n">${i + 1}</td><td style="width:280px;color:#6B7080;font-weight:500">${k}</td><td>${v}</td></tr>`).join('')}</table>
  <div class="note" style="padding:16px 22px">Przykład, dane ukryte.</div>`)}
 ${foot('1 / 3 →')}`);
const p5_2 = page(`${head('Jak pracujemy', 'Od rozmowy do gotowej listy.')}
 ${numbered('left:72px;top:330px;width:936px', 'proces.txt', ['Krótka rozmowa: branża, kraje, stanowisko.', 'Jedna przykładowa firma do sprawdzenia.', 'Pełna lista tylko dla Ciebie.', 'Nieaktualny kontakt wymieniamy.'])}
 ${foot('2 / 3 →')}`);
const p5_3 = cta('Chcesz najpierw zobaczyć przykład?', 'Umówmy krótką rozmowę.');

// Sat EN reel (light, no offer): 3 questions for Q1 planning (music 1)
const p6 = tall(page(`${band(560)}
 ${lightHead('Weekend question', '3 questions before you plan Q1 sales.')}
 ${numbered('left:72px;top:440px;width:936px', 'q1.txt', ['Which client type brought you the most this year?', 'Which market did you not try yet?', 'Who exactly decides about buying there?'])}
 ${foot('Have a good weekend.')}`));

L.render({ p1_1, p1_2, p1_3, p2en_t: p2, p3_1, p3_2, p3_3, p4en_t: p4, p5_1, p5_2, p5_3, p6en_t: p6 }, process.argv[2]);
