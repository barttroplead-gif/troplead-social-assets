// Week 50 (7–11.12.2026). Run: NODE_PATH=$(npm root -g) node 2026-w50/graphics.js OUT_DIR
const L = require('../tools/render_lib.js');
const { page, win, foot, colRow, head, photo, shade, lightHead, tall, notes, numbered, cta } = L;

// Mon EN reel: fastest-growing export directions (GUS Jan–Sep 2026, published 25.11.2026)
const gr = [['Ukraine', 'PLN 47.0 bn', '+16.1%'], ['Central & Eastern Europe', 'PLN 59.2 bn', '+12.2%'], ['Total exports', 'PLN 1,248.1 bn', '+7.6%'], ['Developing countries', 'PLN 99.0 bn', '+6.5%'], ['Germany', 'PLN 329.7 bn', '+4.6%']];
const p1 = tall(page(`${photo(36652842, 'center 40%', 720)}${shade(720)}
 ${lightHead('Statistics Poland (GUS) · Jan–Sep 2026', 'Where Polish exports grow fastest.')}
 ${win('left:72px;top:520px;width:936px', 'export_growth_PL_2026.xlsx', `
  <table>${colRow(['A', 'B', 'C'])}
   <tr><th class="n">1</th><th>Direction</th><th>Value</th><th>y/y</th></tr>
   ${gr.map(([k, v, g], i) => `<tr style="${i < 2 ? 'background:#FBF3E4' : ''}"><td class="n">${i + 2}</td><td style="font-weight:600">${k}</td><td class="mono">${v}</td><td class="mono ok">${g}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Source: GUS, preliminary data, current prices, published 25.11.2026.</div>`)}
 ${foot('New markets, new buyers.')}`));

// Tue PL carousel: is the company still active?
const p2_1 = page(`${head('Zanim napiszesz do firmy', '4 sygnały, że firma naprawdę działa.')}
 ${numbered('left:72px;top:330px;width:936px', 'sygnaly.txt', ['Aktualna strona: rok w stopce, nowe produkty, działający formularz.', 'Wpis w rejestrze bez likwidacji i upadłości.', 'Świeże aktualności albo posty z ostatnich miesięcy.', 'Ogłoszenia o pracę, targi, nowe inwestycje.'])}
 ${foot('1 / 3 →')}`);
const chk = [['Strona: © 2026, nowe produkty', '✓'], ['Rejestr: aktywna, bez likwidacji', '✓'], ['Aktualności: listopad 2026', '✓'], ['Ogłoszenie: szukają handlowca', '✓']];
const p2_2 = page(`${head('Tak to sprawdzamy', 'Każda firma na liście przechodzi ten test.')}
 ${win('left:72px;top:330px;width:936px', 'kontrola_firmy.xlsx', `
  <table>${colRow(['A', 'B'])}
   <tr><th class="n">1</th><th>Sygnał</th><th style="width:140px">Wynik</th></tr>
   ${chk.map(([k, v], i) => `<tr><td class="n">${i + 2}</td><td>${k}</td><td class="ok">${v}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Przykład kontroli jednej firmy.</div>`)}
 ${foot('2 / 3 →')}`);
const p2_3 = cta('Nie chcesz sprawdzać sam?', 'Dostajesz tylko aktywne firmy.');

// Wed EN reel: Impressum
const imp = [['Company', '<span class="blur">Möbel Becker GmbH</span>'], ['Managing Director', '<span class="blur">Thomas Becker</span>'], ['Address', '<span class="blur">Hauptstraße 12, 50667 Köln</span>'], ['Email', '<span class="blur">info@moebel-becker.de</span>'], ['Register', 'Amtsgericht · HRB <span class="blur">12345</span>'], ['VAT ID', 'DE <span class="blur">123456789</span>']];
const p3 = tall(page(`${photo(7718881, 'center 50%', 680)}${shade(680)}
 ${lightHead('Selling to Germany', 'Every German website has an Impressum.')}
 ${win('left:72px;top:440px;width:936px', 'moebel-becker.de/impressum', `
  <table>${imp.map(([k, v], i) => `<tr><td class="n">${i + 1}</td><td style="width:280px;color:#6B7080;font-weight:500">${k}</td><td>${v}</td></tr>`).join('')}</table>
  <div class="note" style="padding:16px 22px">Example, details hidden. It is a legal requirement in Germany and Austria.</div>`)}
 ${foot('A free, official source.')}`));

// Thu PL carousel: calculate how many leads you need
const p4_1 = page(`${head('Policz sam', 'Ilu kontaktów potrzebujesz na jednego klienta?')}
 ${numbered('left:72px;top:330px;width:936px', 'rachunek.txt', ['Ilu nowych klientów chcesz w kwartale?', 'Na ile maili zwykle dostajesz jedną odpowiedź?', 'Z ilu rozmów wychodzi jeden klient?'])}
 ${foot('1 / 3 →')}`);
const calc = [['Cel: nowi klienci', '[A]'], ['Maili na 1 odpowiedź', '[B]'], ['Rozmów na 1 klienta', '[C]'], ['Potrzebne kontakty', 'A × B × C']];
const p4_2 = page(`${head('Szablon', 'Wpisz swoje liczby.')}
 ${win('left:72px;top:330px;width:936px', 'ile_leadow.xlsx', `
  <table>${colRow(['A', 'B'])}
   ${calc.map(([k, v], i) => `<tr style="${i === 3 ? 'background:#FBF3E4' : ''}"><td class="n">${i + 1}</td><td style="font-weight:600;width:420px">${k}</td><td class="mono">${v}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px;line-height:1.5">Użyj własnych wyników z poprzednich kampanii. Nie masz ich? Zacznij od małej listy i zmierz.<br>Szablon do uzupełnienia.</div>`)}
 ${foot('2 / 3 →')}`);
const p4_3 = cta('Wiesz już, ilu potrzebujesz?', 'Znajdziemy te kontakty.');

// Fri EN reel: brief before Christmas
const p5 = tall(page(`${photo(8640097, 'center 40%', 680)}${shade(680)}
 ${lightHead('Plan January now', 'Send your brief before Christmas.')}
 ${notes('left:72px;top:450px;width:936px', 'january_plan.txt', ['Tell us your industry, countries and the job title you sell to.', 'After a short call, you get one sample company with its decision-maker to check.', 'Start January with a ready list of matching companies.'])}
 ${foot('info@troplead.com')}`));

L.render({ p1en_t: p1, p2_1, p2_2, p2_3, p3en_t: p3, p4_1, p4_2, p4_3, p5en_t: p5 }, process.argv[2]);
