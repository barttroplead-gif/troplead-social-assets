// Week 53 (28.12.2026–2.01.2027, pn–sob). Style "mieszanka": Pexels photo + shade + light head + preview window.
// GUS data: styczeń–październik 2026, dane wstępne, publikacja 23.12.2026. 31.12 and 1.01: light posts, no offer.
// Run: PHOTO_CACHE=/tmp/troplead-photos NODE_PATH=$(npm root -g) node 2026-w53/graphics.js OUT_DIR
const L = require('../tools/render_lib.js');
const { page, win, foot, colRow, head, photo, shade, lightHead, tall, notes, numbered, cta } = L;

// Mon PL carousel: GUS Jan–Oct 2026, export by direction
const ex = [['Eksport ogółem', '1420,0', '+8,7%'], ['do krajów UE', '1060,6', '+8,0%'], ['do Niemiec', '374,9', '+5,8%'], ['do Europy Środkowo-Wschodniej', '67,6', '+12,9%'], ['w tym do Ukrainy', '53,8', '+17,5%']];
const p1_1 = page(`${photo(3063470, 'center 50%', 720)}${shade(720)}
 ${lightHead('Nowe dane GUS · styczeń–październik 2026', 'Polski eksport: 1420 mld zł w 10 miesięcy.')}
 ${win('left:72px;top:520px;width:936px', 'eksport_PL_I-X_2026.xlsx', `
  <table>${colRow(['A', 'B', 'C'])}
   <tr><th class="n">1</th><th></th><th>mld zł</th><th>r/r</th></tr>
   ${ex.map(([k, v, g], i) => `<tr style="${i >= 3 ? 'background:#FBF3E4' : ''}"><td class="n">${i + 2}</td><td style="font-weight:${i === 0 ? 600 : 400}">${k}</td><td class="mono">${v}</td><td class="mono ok">${g}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Źródło: GUS, dane wstępne, ceny bieżące, publikacja 23.12.2026.</div>`)}
 ${foot('1 / 3 →')}`);
const p1_2 = page(`${head('Co z tego wynika?', 'Niemcy wciąż numer 1, ale najszybciej rośnie wschód.')}
 ${notes('left:72px;top:330px;width:936px', 'wnioski.txt', ['Udział Niemiec w eksporcie: 26,4%, o 0,7 p.proc. mniej niż rok wcześniej.', 'Eksport do Ukrainy +17,5%, do Europy Środkowo-Wschodniej +12,9%.', 'Nowy rynek to nowi klienci, których trzeba najpierw znaleźć.'])}
 ${foot('2 / 3 →')}`);
const p1_3 = cta('Planujesz nowy rynek w 2027?', 'Znajdziemy firmy pasujące do oferty.');

// Tue EN reel: top 10 buyers of Polish goods (music 5)
const top = [['Germany', '26.4%'], ['Czechia', '6.2%'], ['France', '6.0%'], ['United Kingdom', '5.2%'], ['Netherlands', '4.9%'], ['Italy', '4.4%'], ['Ukraine', '3.8%'], ['United States', '3.4%'], ['Spain', '2.9%'], ['Slovakia', '2.8%']];
const p2 = tall(page(`${photo(12706241, 'center 50%', 640)}${shade(640)}
 ${lightHead('Statistics Poland (GUS) · Jan–Oct 2026', 'Top 10 buyers of Polish goods.')}
 ${win('left:72px;top:400px;width:936px', 'top10_markets_PL.xlsx', `
  <table>${colRow(['A', 'B'])}
   <tr><th class="n">1</th><th>Country</th><th style="width:240px">Share of exports</th></tr>
   ${top.map(([c, s], i) => `<tr><td class="n">${i + 2}</td><td style="font-weight:${i === 0 ? 600 : 400}">${c}</td><td class="mono">${s}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Source: GUS, preliminary data, published 23.12.2026.</div>`)}
 ${foot('Together: 66% of exports.')}`));

// Wed PL carousel: who decides about buying
const p3_1 = page(`${photo(8472576, 'center 45%', 700)}${shade(700)}
 ${lightHead('Zanim napiszesz', 'Kto w firmie decyduje o zakupie?')}
 ${numbered('left:72px;top:470px;width:936px', 'kto_decyduje.txt', ['W małej firmie zwykle decyduje właściciel.', 'W większej szukaj działu zakupów albo zaopatrzenia.', 'Osobę potwierdź w oficjalnym źródle: rejestr, strona firmy.'])}
 ${foot('1 / 3 →')}`);
const who = [['Mała firma', 'właściciel, prezes'], ['Hurtownia', 'kierownik zakupów'], ['Producent', 'dyrektor zakupów, zaopatrzenia'], ['Sieć sklepów', 'kierownik kategorii']];
const p3_2 = page(`${head('Przykłady', 'Kogo szukać w różnych firmach.')}
 ${win('left:72px;top:330px;width:936px', 'kto_decyduje.xlsx', `
  <table>${colRow(['A', 'B'])}
   <tr><th class="n">1</th><th style="width:320px">Typ firmy</th><th>Zwykle decyduje</th></tr>
   ${who.map(([a, b], i) => `<tr><td class="n">${i + 2}</td><td style="font-weight:600;color:#6B7080">${a}</td><td>${b}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Przykłady. W każdej firmie sprawdź to osobno.</div>`)}
 ${foot('2 / 3 →')}`);
const p3_3 = cta('Chcesz najpierw zobaczyć przykład?', 'Umówmy krótką rozmowę.');

// Thu 31.12 EN reel (light, no offer): close the year (music 0)
const p4 = tall(page(`${photo(461069, 'center 40%', 680)}${shade(680)}
 ${lightHead('31 December', 'Close 2026 in 10 minutes.')}
 ${numbered('left:72px;top:450px;width:936px', 'year_end.txt', ['Write down your 3 best clients of the year.', 'Note where each of them came from.', 'Pick one market to try in 2027.'])}
 ${foot('See you in 2027.')}`));

// Fri 1.01 PL carousel: New Year, no offer
const p5_1 = page(`${photo(10696567, 'center 40%', 900)}${shade(900)}
 ${lightHead('1 stycznia', 'Szczęśliwego Nowego Roku.')}
 ${foot('1 / 3 →')}`);
const p5_2 = page(`${head('Na dobry początek', 'Trzy małe postanowienia na 2027.')}
 ${notes('left:72px;top:330px;width:936px', 'postanowienia.txt', ['Co tydzień jedna nowa firma, do której warto napisać.', 'Krótsze maile z jednym pytaniem na końcu.', 'Więcej rozmów, mniej zgadywania.'])}
 ${foot('2 / 3 →')}`);
const p5_3 = page(`<div style="position:absolute;left:72px;right:72px;top:470px"><div class="kicker">Zespół TropLead</div><div class="title" style="font-size:72px">Zdrowia i dobrych rozmów w 2027.</div></div>
 ${foot('3 / 3')}`);

// Sat 2.01 EN reel (light, no offer): one habit for the new year (music 1)
const p6 = tall(page(`${photo(33000968, 'center 45%', 680)}${shade(680)}
 ${lightHead('First weekend of 2027', 'One small habit for the new year.')}
 ${numbered('left:72px;top:450px;width:936px', 'habit.txt', ['Every Monday, add 5 companies that fit your offer.', 'Note who decides about buying there.', 'Write to them the same week.'])}
 ${foot('Have a good weekend.')}`));

L.render({ p1_1, p1_2, p1_3, p2en_t: p2, p3_1, p3_2, p3_3, p4en_t: p4, p5_1, p5_2, p5_3, p6en_t: p6 }, process.argv[2]);
