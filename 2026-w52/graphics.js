// Week 52 (21–26.12.2026, pn–sob). Prepared 21.12 after the Friday plan task stopped (usage limit).
// Style "mieszanka": Pexels photo + shade + light head + preview window. 24–26.12: holiday posts, no offer.
// Run: PHOTO_CACHE=/tmp/troplead-photos NODE_PATH=$(npm root -g) node 2026-w52/graphics.js OUT_DIR
const L = require('../tools/render_lib.js');
const { page, win, foot, colRow, head, photo, shade, lightHead, tall, notes, numbered, cta } = L;

// Mon PL carousel: 3 things to prepare now for January prospecting
const p1_1 = page(`${photo(36733323, 'center 40%', 700)}${shade(700)}
 ${lightHead('Plan na styczeń', 'Nowi klienci w Q1: przygotuj to przed świętami.')}
 ${numbered('left:72px;top:470px;width:936px', 'plan_q1.txt', ['Wybierz jeden rynek i jeden typ klienta.', 'Ustal, kto w tych firmach decyduje o zakupie.', 'Napisz krótki pierwszy mail, gotowy na 4 stycznia.'])}
 ${foot('1 / 3 →')}`);
const plan = [['Rynek', 'Niemcy', 'jeden na start'], ['Typ klienta', 'hurtownie, importerzy', 'konkretnie'], ['Osoba decyzyjna', 'kierownik zakupów', 'stanowisko'], ['Pierwszy mail', 'gotowy', '4.01']];
const p1_2 = page(`${head('Jedna kartka wystarczy', 'Przykładowy plan, który zajmuje 15 minut.')}
 ${win('left:72px;top:330px;width:936px', 'plan_q1.xlsx', `
  <table>${colRow(['A', 'B', 'C'])}
   <tr><th class="n">1</th><th>Co</th><th>Przykład</th><th style="width:220px">Uwaga</th></tr>
   ${plan.map(([a, b, c], i) => `<tr><td class="n">${i + 2}</td><td style="font-weight:600;color:#6B7080">${a}</td><td>${b}</td><td class="ok">${c}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Przykład. Wpisz swoje dane.</div>`)}
 ${foot('2 / 3 →')}`);
const p1_3 = cta('Brakuje listy firm na styczeń?', 'Znajdziemy firmy pasujące do oferty.');

// Tue EN reel: 3 signs a company fits your offer (music 2)
const p2 = tall(page(`${photo(4963359, 'center 45%', 680)}${shade(680)}
 ${lightHead('Before you write', '3 signs a company fits your offer.')}
 ${notes('left:72px;top:450px;width:936px', 'fit_check.txt', ['They already buy or sell products like yours.', 'They are active: new products, new hires, new markets.', 'You can name the person who decides about buying.'])}
 ${foot('Fewer emails, better replies.')}`));

// Wed PL carousel: follow-up after the first email
const p3_1 = page(`${photo(9490632, 'center 45%', 700)}${shade(700)}
 ${lightHead('Brak odpowiedzi na maila?', 'Przypomnienie to nie natręctwo.')}
 ${numbered('left:72px;top:470px;width:936px', 'przypomnienia.txt', ['Pisz w tym samym wątku, żeby było widać kontekst.', 'Każde przypomnienie dodaje coś nowego.', 'Dwa przypomnienia wystarczą, potem odpuść.'])}
 ${foot('1 / 3 →')}`);
const fu = [['1. mail', 'dzień 0', 'Kim jesteś i co możesz dać tej firmie'], ['Przypomnienie 1', 'po ok. tygodniu', 'Jedna konkretna korzyść'], ['Przypomnienie 2', 'po ok. 2 tygodniach', 'Prośba o wskazanie właściwej osoby']];
const p3_2 = page(`${head('Przykładowy rytm', 'Krótko, w jednym wątku.')}
 ${win('left:72px;top:330px;width:936px', 'rytm_maili.xlsx', `
  <table>${colRow(['A', 'B', 'C'])}
   <tr><th class="n">1</th><th>Mail</th><th style="width:250px">Kiedy</th><th>Co nowego</th></tr>
   ${fu.map(([a, b, c], i) => `<tr><td class="n">${i + 2}</td><td style="font-weight:600">${a}</td><td style="color:#6B7080">${b}</td><td>${c}</td></tr>`).join('')}
  </table>`)}
 ${foot('2 / 3 →')}`);
const p3_3 = cta('Chcesz najpierw zobaczyć przykład?', 'Umówmy krótką rozmowę.');

// Thu 24.12 EN reel: Christmas Eve greetings, no offer (music 3)
const p4 = tall(page(`${photo(6400366, 'center 50%', 900)}${shade(900)}
 ${lightHead('24 December', 'Merry Christmas from TropLead.')}
 ${notes('left:72px;top:640px;width:936px', 'christmas.txt', ['Thank you to everyone we worked with this year.', 'Time to rest, the inbox can wait.', 'See you after the holidays.'])}
 ${foot('Merry Christmas.')}`));

// Fri 25.12 PL carousel: Christmas, neutral, no offer
const p5_1 = page(`${photo(6400304, 'center 45%', 900)}${shade(900)}
 ${lightHead('25 grudnia', 'Wesołych Świąt.')}
 ${foot('1 / 3 →')}`);
const p5_2 = page(`${head('Na święta', 'Trzy rzeczy, które mogą poczekać.')}
 ${notes('left:72px;top:330px;width:936px', 'moze_poczekac.txt', ['Skrzynka mailowa.', 'Plan sprzedaży na nowy rok.', 'Lista zadań na styczeń.'])}
 ${foot('2 / 3 →')}`);
const p5_3 = page(`<div style="position:absolute;left:72px;right:72px;top:470px"><div class="kicker">Zespół TropLead</div><div class="title" style="font-size:72px">Spokojnych, zdrowych Świąt.</div></div>
 ${foot('3 / 3')}`);

// Sat 26.12 EN reel (light, no offer): one question between Christmas and New Year (music 4)
const p6 = tall(page(`${photo(6405887, 'center 45%', 680)}${shade(680)}
 ${lightHead('Between the holidays', 'One question for a quiet day.')}
 ${numbered('left:72px;top:450px;width:936px', 'question.txt', ['Which ten companies would you most like as clients next year?', 'Write their names down.', 'In January, find who decides about buying there.'])}
 ${foot('Have a good weekend.')}`));

L.render({ p1_1, p1_2, p1_3, p2en_t: p2, p3_1, p3_2, p3_3, p4en_t: p4, p5_1, p5_2, p5_3, p6en_t: p6 }, process.argv[2]);
