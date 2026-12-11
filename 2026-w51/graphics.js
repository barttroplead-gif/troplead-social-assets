// Week 51 (14–18.12.2026). Run: NODE_PATH=$(npm root -g) node 2026-w51/graphics.js OUT_DIR
const L = require('../tools/render_lib.js');
const { page, win, foot, colRow, head, photo, shade, lightHead, tall, notes, numbered, mailWin, cta } = L;

// Mon PL carousel: 4 free registers to check a Polish company
const p1_1 = page(`${head('Za darmo i oficjalnie', '4 rejestry, w których sprawdzisz polską firmę.')}
 ${numbered('left:72px;top:330px;width:936px', 'rejestry.txt', ['KRS: zarząd, sposób reprezentacji, likwidacja albo upadłość.', 'CEIDG: jednoosobowe firmy, właściciel, status (aktywna czy zawieszona).', 'Biała lista VAT: czy firma jest czynnym podatnikiem VAT.', 'REGON (BIR): kod PKD, adres i data rozpoczęcia działalności.'])}
 ${foot('1 / 3 →')}`);
const reg = [['Kto decyduje?', 'KRS: zarząd'], ['Czy firma działa?', 'KRS / CEIDG: status'], ['Czy jest VAT-owcem?', 'Biała lista VAT'], ['Czym się zajmuje?', 'REGON: PKD']];
const p1_2 = page(`${head('Ściąga', 'Jakie pytanie, który rejestr.')}
 ${win('left:72px;top:330px;width:936px', 'sciaga_rejestry.xlsx', `
  <table>${colRow(['A', 'B'])}
   <tr><th class="n">1</th><th>Pytanie</th><th>Gdzie sprawdzić</th></tr>
   ${reg.map(([k, v], i) => `<tr><td class="n">${i + 2}</td><td style="font-weight:600">${k}</td><td>${v}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Wszystkie cztery są bezpłatne i dostępne online.</div>`)}
 ${foot('2 / 3 →')}`);
const p1_3 = cta('Nie masz czasu sprawdzać?', 'Dostajesz firmy już sprawdzone.');

// Tue EN reel: UK Companies House
const ch = [['Company', '<span class="blur">Harrow Joinery Ltd</span>'], ['Status', '<span class="ok">Active</span>'], ['Officers', 'Director: <span class="blur">James Whitfield</span>'], ['Registered office', '<span class="blur">14 Mill Lane, Leeds LS1</span>'], ['Filing history', 'Accounts, confirmation statements']];
const p2 = tall(page(`${photo(5908723, 'center 45%', 680)}${shade(680)}
 ${lightHead('Selling to the UK', 'Companies House is free. Use it.')}
 ${win('left:72px;top:440px;width:936px', 'Companies House · company overview', `
  <table>${ch.map(([k, v], i) => `<tr><td class="n">${i + 1}</td><td style="width:280px;color:#6B7080;font-weight:500">${k}</td><td>${v}</td></tr>`).join('')}</table>
  <div class="note" style="padding:16px 22px">Example, details hidden. Official UK register, free to search.</div>`)}
 ${foot('Check before you write.')}`));

// Wed PL carousel: email subject line
const p3_1 = page(`${head('Temat maila', '4 zasady, żeby ktoś w ogóle otworzył wiadomość.')}
 ${numbered('left:72px;top:330px;width:936px', 'temat.txt', ['Krótko: 2–6 słów.', 'Z nazwą firmy odbiorcy.', 'Bez słów „oferta”, „współpraca”, „rozwiązanie”.', 'Bez wykrzykników i WIELKICH LITER.'])}
 ${foot('1 / 3 →')}`);
const subj = [['WSPÓŁPRACA – OFERTA!!!', 'Nowi klienci dla Kowalski Meble'], ['Innowacyjne rozwiązanie dla Twojej firmy', 'Pytanie o sprzedaż w Kowalski Meble'], ['Oferta współpracy B2B', 'Handlowiec w Kowalski Meble']];
const p3_2 = page(`${head('Przykład', 'Zamiast tego, napisz to.')}
 ${win('left:72px;top:330px;width:936px', 'tematy_maili.xlsx', `
  <table>${colRow(['A', 'B'])}
   <tr><th class="n">1</th><th>Zamiast</th><th>Lepiej</th></tr>
   ${subj.map(([a, b], i) => `<tr><td class="n">${i + 2}</td><td class="bad" style="white-space:normal;line-height:1.3;padding:10px 12px">${a}</td><td class="ok" style="white-space:normal;line-height:1.3;padding:10px 12px">${b}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Przykładowa firma. Temat ma pasować do prawdziwego powodu, dla którego piszesz.</div>`)}
 ${foot('2 / 3 →')}`);
const p3_3 = cta('Masz temat, brakuje adresatów?', 'Znajdziemy osoby decyzyjne.');

// Thu EN reel: France Annuaire des Entreprises
const fr = [['Company', '<span class="blur">Atelier Moreau SAS</span>'], ['SIREN', '<span class="blur">812 345 678</span>'], ['Status', '<span class="ok">En activité</span>'], ['Directors', 'Président: <span class="blur">Claire Moreau</span>'], ['Activity (NAF)', '<span class="blur">31.09B</span> · furniture']];
const p4 = tall(page(`${photo(12899130, 'center 45%', 680)}${shade(680)}
 ${lightHead('Selling to France', 'Find who runs the company, for free.')}
 ${win('left:72px;top:440px;width:936px', 'annuaire-entreprises.data.gouv.fr', `
  <table>${fr.map(([k, v], i) => `<tr><td class="n">${i + 1}</td><td style="width:280px;color:#6B7080;font-weight:500">${k}</td><td>${v}</td></tr>`).join('')}</table>
  <div class="note" style="padding:16px 22px">Example, details hidden. Official French government directory.</div>`)}
 ${foot('An official source.')}`));

// Fri PL carousel: before the Christmas break
const p5_1 = page(`${head('Przed przerwą świąteczną', '3 rzeczy, żeby w styczniu nie zaczynać od zera.')}
 ${numbered('left:72px;top:330px;width:936px', 'przed_swietami.txt', ['Autoodpowiedź z datą powrotu i osobą na zastępstwo.', 'Zapisz, kto odpisał i na czym stanęła każda rozmowa.', 'Zaplanuj przypomnienia na pierwsze tygodnie stycznia.'])}
 ${foot('1 / 3 →')}`);
const fu = [['Firma A', 'Odpisali, prosili o kontakt po świętach', 'Przypomnienie w styczniu'], ['Firma B', 'Brak odpowiedzi na 1. mail', 'Przypomnienie w styczniu'], ['Firma C', 'Rozmowa umówiona', 'Termin w kalendarzu']];
const p5_2 = page(`${head('Przykład', 'Prosta tabela wystarczy.')}
 ${win('left:72px;top:330px;width:936px', 'po_swietach.xlsx', `
  <table>${colRow(['A', 'B', 'C'])}
   <tr><th class="n">1</th><th>Firma</th><th>Na czym stanęło</th><th>Co dalej</th></tr>
   ${fu.map(([a, b, c], i) => `<tr><td class="n">${i + 2}</td><td style="font-weight:600">${a}</td><td style="white-space:normal;line-height:1.3;padding:10px 12px">${b}</td><td style="white-space:normal;line-height:1.3;padding:10px 12px">${c}</td></tr>`).join('')}
  </table>
  <div class="note" style="padding:16px 22px">Przykład, nazwy firm zmienione.</div>`)}
 ${foot('2 / 3 →')}`);
const p5_3 = cta('Chcesz zacząć styczeń z nową listą?', 'Porozmawiajmy jeszcze przed świętami.');

L.render({ p1_1, p1_2, p1_3, p2en_t: p2, p3_1, p3_2, p3_3, p4en_t: p4, p5_1, p5_2, p5_3 }, process.argv[2]);
