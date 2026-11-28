// Week 49 (30.11–4.12.2026). Run: NODE_PATH=$(npm root -g) node 2026-w49/graphics.js OUT_DIR
const L = require('../tools/render_lib.js');
const { page, win, foot, colRow, head, photo, shade, lightHead, tall, notes, numbered, mailWin, cta } = L;

// Mon PL carousel: GUS Jan–Sep 2026 (publication 25.11.2026)
const ex = [['Eksport ogółem', '1248,1', '+7,6%'], ['do Niemiec', '329,7', '+4,6%'], ['do Europy Środkowo-Wschodniej', '59,2', '+12,2%'], ['w tym do Ukrainy', '47,0', '+16,1%']];
const p1_1 = page(`${photo(36652842, 'center 40%', 720)}${shade(720)}
 ${lightHead('Nowe dane GUS · styczeń–wrzesień 2026', 'Polski eksport: 1248 mld zł w 9 miesięcy.')}
 ${win('left:72px;top:520px;width:936px', 'eksport_PL_I-IX_2026.xlsx', `
  <table>${colRow(['A', 'B', 'C'])}
   <tr><th class="n">1</th><th></th><th>mld zł</th><th>r/r</th></tr>
   ${ex.map(([k, v, g], i) => `<tr style="${i === 0 ? 'background:#FBF3E4' : ''}"><td class="n">${i + 2}</td><td style="font-weight:${i === 0 ? 600 : 400}">${k}</td><td class="mono">${v}</td><td class="mono ok">${g}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Źródło: GUS, dane wstępne, ceny bieżące, publikacja 25.11.2026.</div>`)}
 ${foot('1 / 3 →')}`);
const p1_2 = page(`${head('Co z tego wynika?', 'Niemcy wciąż numer 1, ale ich udział spada.')}
 ${notes('left:72px;top:330px;width:936px', 'wnioski.txt', ['Udział Niemiec w eksporcie: 26,4%, o 0,8 p.proc. mniej niż rok wcześniej.', 'Najszybciej rośnie eksport na wschód: Europa Środkowo-Wschodnia +12,2%, Ukraina +16,1%.', 'Nowe rynki to nowi klienci, których trzeba najpierw znaleźć.'])}
 ${foot('2 / 3 →')}`);
const p1_3 = cta('Szukasz klientów na nowych rynkach?', 'Znajdziemy ich dla Ciebie.');

// Tue EN reel: why we check by hand
const p2 = tall(page(`${photo(21367059, 'center 35%', 680)}${shade(680)}
 ${lightHead('How we work', 'Why every lead is checked by a person.')}
 ${notes('left:72px;top:450px;width:936px', 'checklist_lead_0587.txt', ['Does the company really sell what you need?', 'Is this person still working there, in this role?', 'Is the email personal, current and deliverable?', 'Where did we find it? The source is saved.'])}
 ${foot('Not a scraped list.')}`));

// Wed PL carousel: December = list for January
const p3_1 = page(`${photo(8640097, 'center 40%', 700)}${shade(700)}
 ${lightHead('Planowanie sprzedaży', 'Grudzień to dobry moment na listę na styczeń.')}
 ${notes('left:72px;top:470px;width:936px', 'plan_styczen.txt', ['W styczniu wiele firm zaczyna nowe plany zakupowe.', 'Kto ma gotową listę kontaktów, rusza od pierwszego dnia.', 'Kto zaczyna szukać w styczniu, traci kilka tygodni.'])}
 ${foot('1 / 3 →')}`);
const tl = [['do 11.12', 'Wysyłasz nam opis idealnego klienta'], ['kilka dni później', 'Dostajesz darmową próbkę i ją sprawdzasz'], ['przed świętami', 'Ustalamy zakres pełnej listy'], ['początek stycznia', 'Lista gotowa, ruszasz z mailami']];
const p3_2 = page(`${head('Harmonogram', 'Tak może wyglądać grudzień.')}
 ${win('left:72px;top:330px;width:936px', 'harmonogram.xlsx', `
  <table>${colRow(['A', 'B'])}
   ${tl.map(([d, t], i) => `<tr><td class="n">${i + 1}</td><td class="mono" style="width:260px">${d}</td><td>${t}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Przykładowy harmonogram.</div>`)}
 ${foot('2 / 3 →')}`);
const p3_3 = cta('Zacznij styczeń z listą', 'Darmowa próbka jeszcze w grudniu.');

// Thu EN reel: Germany share (GUS)
const de = [['Germany', '26.4%', '−0.8 pp'], ['Export to Germany', 'PLN 329.7 bn', '+4.6%'], ['Total exports', 'PLN 1,248.1 bn', '+7.6%']];
const p4 = tall(page(`${photo(13008066, 'center 50%', 740)}${shade(740)}
 ${lightHead('Statistics Poland (GUS) · Jan–Sep 2026', 'Germany buys 26.4% of Polish exports.')}
 ${win('left:72px;top:560px;width:936px', 'exports_PL_Jan-Sep_2026.xlsx', `
  <table>${colRow(['A', 'B', 'C'])}
   <tr><th class="n">1</th><th></th><th>Value / share</th><th>y/y</th></tr>
   ${de.map(([k, v, g], i) => `<tr style="${i === 0 ? 'background:#FBF3E4' : ''}"><td class="n">${i + 2}</td><td style="font-weight:600">${k}</td><td class="mono">${v}</td><td class="mono">${g}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Source: GUS, preliminary data, current prices, published 25.11.2026.</div>`)}
 ${foot('Still no. 1, but the share is falling.')}`));

// Fri PL carousel: 3 numbers of an email campaign
const p5_1 = page(`${head('Kampania mailowa', '3 liczby, które warto sprawdzać.')}
 ${numbered('left:72px;top:330px;width:936px', 'kampania.txt', ['Ile maili w ogóle dotarło (dostarczalność).', 'Ile osób odpisało.', 'Ile rozmów udało się umówić.'])}
 ${foot('1 / 3 →')}`);
const camp = [['Wysłane', '100'], ['Dostarczone', '—'], ['Odpowiedzi', '—'], ['Umówione rozmowy', '—']];
const p5_2 = page(`${head('Jak to liczyć', 'Wystarczy prosty arkusz.')}
 ${win('left:72px;top:330px;width:936px', 'kampania_grudzien.xlsx', `
  <table>${colRow(['A', 'B'])}
   ${camp.map(([k, v], i) => `<tr><td class="n">${i + 1}</td><td style="font-weight:600;width:360px">${k}</td><td class="mono">${v}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px;line-height:1.5">Jeśli maile nie docierają, problemem są adresy. Jeśli docierają, ale nikt nie odpisuje, problemem jest treść albo osoba.<br>Szablon do uzupełnienia.</div>`)}
 ${foot('2 / 3 →')}`);
const p5_3 = cta('Problem z adresami?', 'Sprawdzone kontakty, darmowa próbka.');

L.render({ p1_1, p1_2, p1_3, p2en_t: p2, p3_1, p3_2, p3_3, p4en_t: p4, p5_1, p5_2, p5_3 }, process.argv[2]);
