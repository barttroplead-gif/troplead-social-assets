// Shared renderer for TropLead Instagram graphics ("mixed" style: Pexels photo + product-preview windows).
// A week file (e.g. 2026-w49/graphics.js) builds pages with these helpers and calls render().
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const PHOTO_CACHE = process.env.PHOTO_CACHE || path.join(require('os').tmpdir(), 'troplead-photos');

const ICON = `<svg width="34" height="34" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#F2A93B"/>
<circle cx="25" cy="76" r="5.5" fill="#0F1E3D" opacity=".5"/><circle cx="39" cy="61" r="6.5" fill="#0F1E3D" opacity=".75"/>
<circle cx="54" cy="47" r="7.5" fill="#0F1E3D"/><circle cx="72" cy="29" r="14" fill="#0F1E3D"/><circle cx="72" cy="29" r="8.5" fill="#F2A93B"/><circle cx="72" cy="29" r="4.5" fill="#0F1E3D"/></svg>`;

const CSS = `
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
html.tall,html.tall body{height:1920px}
body{font-family:Inter,sans-serif;background:#ECEAE5;color:#1F2430;position:relative}
.head{position:absolute;left:72px;right:72px;top:72px}
.kicker{font-size:22px;font-weight:600;color:#8A6A2E;letter-spacing:.2px;margin-bottom:14px}
.title{font-size:54px;font-weight:700;line-height:1.12;letter-spacing:-1.2px;color:#141821}
.foot{position:absolute;left:72px;right:72px;bottom:56px;display:flex;justify-content:space-between;align-items:center;font-size:22px;color:#5B6070}
.brand{display:flex;align-items:center;gap:12px;font-weight:600;color:#141821;font-size:24px}
.win{position:absolute;background:#fff;border-radius:14px;box-shadow:0 1px 0 rgba(0,0,0,.04),0 18px 50px -12px rgba(20,24,33,.28);overflow:hidden;border:1px solid #DAD7D0}
.bar{height:46px;background:#F6F5F2;border-bottom:1px solid #E4E1DA;display:flex;align-items:center;padding:0 18px;gap:9px;font-size:17px;color:#6B7080}
.dot{width:13px;height:13px;border-radius:50%;background:#DDD9D1}
.bar .name{margin-left:14px;font-weight:500;color:#3D4250}
table{border-collapse:collapse;width:100%;font-size:19px}
td,th{border:1px solid #E6E3DC;padding:0 12px;height:46px;text-align:left;white-space:nowrap;overflow:hidden}
th{background:#F7F6F3;font-weight:600;color:#3D4250;font-size:17px}
td.n,th.n{width:44px;text-align:center;color:#9A9EA8;background:#F7F6F3;font-size:15px;font-weight:500;padding:0}
.col th{height:30px;font-size:14px;color:#9A9EA8;font-weight:500;text-align:center}
.blur{filter:blur(5px)}
.ok{color:#1E8E4E;font-weight:600}
.bad{color:#B4442E}
.mono{font-family:'JetBrains Mono',monospace}
.note{font-size:18px;color:#6B7080}
</style>`;

const page = inner => `<!doctype html><html><head><meta charset="utf-8">${CSS}</head><body>${inner}</body></html>`;
const win = (style, name, inner) => `<div class="win" style="${style}"><div class="bar"><i class="dot"></i><i class="dot"></i><i class="dot"></i><span class="name">${name}</span></div>${inner}</div>`;
const foot = right => `<div class="foot"><div class="brand">${ICON}TropLead</div><div>${right}</div></div>`;
const colRow = cols => `<tr class="col"><th class="n"></th>${cols.map(c => `<th>${c}</th>`).join('')}</tr>`;
const head = (kicker, title) => `<div class="head"><div class="kicker">${kicker}</div><div class="title">${title}</div></div>`;

function photoFile(id) {
  fs.mkdirSync(PHOTO_CACHE, { recursive: true });
  const file = path.join(PHOTO_CACHE, `px_${id}.jpg`);
  if (!fs.existsSync(file)) {
    execFileSync('curl', ['-sSf', '--max-time', '60', '-o', file,
      `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`]);
  }
  return file;
}
// Pexels photo across the top `h` px, faded into the page background.
const photo = (id, pos, h) => `<div data-h="${h}" style="position:absolute;left:0;right:0;top:0;height:${h}px;background:url('data:image/jpeg;base64,${fs.readFileSync(photoFile(id)).toString('base64')}') ${pos}/cover"></div>`;
const shade = h => `<div data-h="${h}" style="position:absolute;left:0;right:0;top:0;height:${h}px;background:linear-gradient(180deg,rgba(10,14,22,.55) 0%,rgba(10,14,22,.05) 45%,rgba(236,234,229,0) 80%,#ECEAE5 100%)"></div>`;
const lightHead = (k, t) => `<div class="head"><div class="kicker" style="color:#F2C27A">${k}</div><div class="title" style="color:#fff;text-shadow:0 2px 18px rgba(0,0,0,.35)">${t}</div></div>`;

// 9:16 Reel frame: same 4:5 layout pushed below Instagram's top bar, photo extended to the top edge.
const OFF = 240;
const tall = html => html
  .replace('<html>', '<html class="tall">')
  .replace('<body>', `<body><div style="position:absolute;left:0;right:0;top:${OFF}px;height:1350px">`)
  .replace('</body>', '</div></body>')
  .replace(/data-h="(\d+)" style="position:absolute;left:0;right:0;top:0;height:\d+px;/g,
    (m, h) => `style="position:absolute;left:0;right:0;top:-${OFF}px;height:${+h + OFF}px;`);

const notes = (style, name, items) => win(style, name, `<div style="padding:12px 30px 18px">${items.map(t => `<div style="display:flex;gap:16px;padding:18px 0;border-bottom:1px solid #EEECE7;font-size:25px;line-height:1.35"><span class="ok">✓</span><span>${t}</span></div>`).join('')}</div>`);
const numbered = (style, name, items, cls = '') => win(style, name, `<div style="padding:12px 30px 18px">${items.map((t, i) => `<div style="display:flex;gap:16px;padding:18px 0;border-bottom:1px solid #EEECE7;font-size:25px;line-height:1.35"><span class="${cls}" style="font-weight:600;${cls ? '' : 'color:#8A6A2E'}">${i + 1}.</span><span>${t}</span></div>`).join('')}</div>`);
const mailWin = (style, name, rows, bodyHtml) => win(style, name, `
  <div style="padding:8px 26px 0">${rows.map(([k, v]) => `<div style="display:flex;gap:14px;border-bottom:1px solid #EEECE7;padding:14px 0;font-size:21px"><span style="width:90px;color:#8A8F9B">${k}</span><span>${v}</span></div>`).join('')}</div>
  <div style="padding:22px 26px;font-size:21px;line-height:1.6;color:#2B303B">${bodyHtml}</div>`);
const cta = (k, t) => page(`<div style="position:absolute;left:72px;right:72px;top:420px"><div class="kicker">${k}</div><div class="title" style="font-size:72px">${t}</div>
  <div class="mono" style="margin-top:56px;font-size:40px;color:#141821;background:#fff;border:1px solid #DAD7D0;border-radius:12px;display:inline-block;padding:22px 30px">info@troplead.com</div></div>`);

// Render {name: html} to OUT/name.png (1080x1350, or 1080x1920 for tall pages).
async function render(posts, out) {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [name, html] of Object.entries(posts)) {
    await pg.setViewportSize({ width: 1080, height: html.includes('class="tall"') ? 1920 : 1350 });
    await pg.setContent(html, { waitUntil: 'networkidle' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(out, `${name}.png`) });
    console.log(name);
  }
  await browser.close();
}

module.exports = { page, win, foot, colRow, head, photo, shade, lightHead, tall, notes, numbered, mailWin, cta, render };
