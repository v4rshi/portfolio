/**
 * Bacon: Google Sheets sync and link reader.
 *
 * Paste this whole file into the "Bacon data" sheet's Apps Script editor
 * (Extensions > Apps Script), set your own passcode below, then deploy it
 * as a web app (Execute as: Me, Who has access: Anyone).
 *
 * The Bacon page sends your passcode with every request. Without it, the
 * script refuses to read or write anything.
 */
const PASSCODE = 'change-me'; // Pick your own: letters and numbers, at least 8 characters.

function doGet(e) {
  const p = e.parameter || {};
  if (p.key !== PASSCODE) return out({ ok: false, error: 'Wrong passcode' });
  if (p.action === 'load') return out({ ok: true, state: loadState() });
  if (p.action === 'scrape') return out({ ok: true, item: scrape(p.url || '') });
  return out({ ok: true, hello: 'bacon' });
}

function doPost(e) {
  let body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'Bad request' }); }
  if (body.key !== PASSCODE) return out({ ok: false, error: 'Wrong passcode' });
  if (body.action === 'save' && body.state) {
    saveState(body.state);
    return out({ ok: true, saved: new Date().toISOString() });
  }
  return out({ ok: false, error: 'Unknown action' });
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function sheet(name, header) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); if (header) { sh.appendRow(header); sh.setFrozenRows(1); sh.getRange(1, 1, 1, header.length).setFontWeight('bold'); } }
  return sh;
}

function loadState() {
  const raw = sheet('State').getRange('A1').getValue();
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (err) { return null; }
}

function saveState(state) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet('State').getRange('A1').setValue(JSON.stringify(state));
    // Readable copies, rebuilt on every save.
    const w = sheet('Wishlist', ['Name', 'Price', 'Shop', 'Link', 'Added', 'Status']);
    w.getRange(2, 1, Math.max(1, w.getMaxRows() - 1), 6).clearContent();
    const rows = (state.items || []).map(i => [i.name || '', i.price || 0, i.host || '', i.link || '', i.added || '', 'Wanted'])
      .concat((state.treats || []).map(t => [t.name || '', t.price || 0, (t.item && t.item.host) || '', (t.item && t.item.link) || '', t.date || '', 'Treated']));
    if (rows.length) w.getRange(2, 1, rows.length, 6).setValues(rows);
    w.getRange(2, 2, Math.max(1, rows.length), 1).setNumberFormat('$#,##0.00');
    const d = sheet('Days', ['Date', 'Result', 'Added to pig']);
    d.getRange(2, 1, Math.max(1, d.getMaxRows() - 1), 3).clearContent();
    const days = Object.keys(state.log || {}).sort().map(k => [k, state.log[k] > 0 ? 'No-spend day' : 'Spent', state.log[k] || 0]);
    if (days.length) d.getRange(2, 1, days.length, 3).setValues(days);
  } finally {
    lock.releaseLock();
  }
}

/** Reads a product page and returns its name, price and photo where the shop exposes them. */
function scrape(url) {
  if (!/^https:\/\//.test(url)) return {};
  let html = '';
  try {
    const res = UrlFetchApp.fetch(url, {
      muteHttpExceptions: true, followRedirects: true,
      headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15', 'Accept-Language': 'en-US,en;q=0.9' }
    });
    if (res.getResponseCode() >= 400) return {};
    html = res.getContentText().slice(0, 600000);
  } catch (err) { return {}; }
  const meta = name => {
    const re = new RegExp('<meta[^>]+(?:property|name|itemprop)=["\']' + name + '["\'][^>]*>', 'i');
    const tag = html.match(re);
    if (!tag) return '';
    const c = tag[0].match(/content=["']([^"']*)["']/i);
    return c ? decode(c[1]) : '';
  };
  let title = meta('og:title') || meta('twitter:title');
  if (!title) { const t = html.match(/<title[^>]*>([^<]*)<\/title>/i); title = t ? decode(t[1]) : ''; }
  let image = meta('og:image') || meta('twitter:image');
  let price = meta('product:price:amount') || meta('og:price:amount') || meta('price');
  let currency = meta('product:price:currency') || meta('og:price:currency');
  if (!price) {
    const blocks = html.match(/<script[^>]+application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi) || [];
    for (const b of blocks) {
      const m = b.match(/"price"\s*:\s*"?([0-9]+(?:[.,][0-9]{1,2})?)"?/);
      if (m) { price = m[1].replace(',', '.'); const c = b.match(/"priceCurrency"\s*:\s*"([A-Z]{3})"/); if (c) currency = c[1]; break; }
      if (!title) { const n = b.match(/"name"\s*:\s*"([^"]+)"/); if (n) title = decode(n[1]); }
    }
  }
  if (image && image.indexOf('//') === 0) image = 'https:' + image;
  return { title: title.trim().slice(0, 140), price: price ? Number(price) : null, currency: currency || '', image: /^https:\/\//.test(image) ? image : '' };
}

function decode(s) {
  return String(s).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (m, n) => String.fromCharCode(n));
}
