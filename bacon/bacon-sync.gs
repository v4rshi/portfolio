// Bacon sync: lets the Bacon app save to this Google Sheet.
// 1. Change the password below to something only you know.
// 2. Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
// 3. Paste the web app URL and the same password into Bacon's Home tab.

const TOKEN = 'CHANGE-ME-to-a-password-only-you-know';

const HEADERS = {
  Settings: ['setting', 'value'],
  Wishlist: ['id', 'name', 'price', 'link', 'shop', 'added'],
  Days: ['date', 'amount_saved'],
  Treats: ['date', 'id', 'name', 'price', 'link', 'shop'],
  Balance: ['date', 'balance'],
};

function doGet(e) {
  if (!e || !e.parameter || e.parameter.token !== TOKEN) return out_({ error: 'unauthorized' });
  return out_(readState_());
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return out_({ error: 'bad request' }); }
  if (!body || body.token !== TOKEN) return out_({ error: 'unauthorized' });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const current = readState_();
    if ((current.updated || 0) > (body.state.updated || 0)) return out_({ error: 'stale', state: current });
    writeState_(body.state);
  } finally {
    lock.releaseLock();
  }
  return out_({ ok: true, updated: body.state.updated });
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, HEADERS[name].length).setValues([HEADERS[name]]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function rows_(name) {
  const values = sheet_(name).getDataRange().getValues();
  return values.slice(1).filter(r => r.join('') !== '');
}

function write_(name, rows) {
  const sh = sheet_(name), h = HEADERS[name];
  sh.getRange(2, 1, Math.max(sh.getMaxRows() - 1, 1), h.length).clearContent();
  if (rows.length) sh.getRange(2, 1, rows.length, h.length).setValues(rows);
}

// Stops text like "=SUM(...)" from being treated as a formula.
function text_(v) {
  const s = v == null ? '' : String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function day_(v) {
  return v instanceof Date ? Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd') : String(v);
}

function readState_() {
  const s = {};
  rows_('Settings').forEach(r => { s[r[0]] = r[1]; });
  const items = rows_('Wishlist').map(r => ({
    id: String(r[0]), name: String(r[1]), price: Number(r[2]), link: String(r[3]), host: String(r[4]), added: day_(r[5]),
  }));
  const log = {};
  rows_('Days').forEach(r => { log[day_(r[0])] = Number(r[1]); });
  const treats = rows_('Treats').map(r => ({
    date: day_(r[0]), name: String(r[2]), price: Number(r[3]),
    item: { id: String(r[1]), name: String(r[2]), price: Number(r[3]), link: String(r[4]), host: String(r[5]) },
  }));
  return {
    daily: Number(s.daily) || 30, days: Number(s.days) || 30, start: s.start ? day_(s.start) : '',
    updated: Number(s.updated) || 0, items, log, treats,
    big: { name: String(s.big_name || ''), target: Number(s.big_target) || 0, reward: String(s.big_reward || ''), history: rows_('Balance').map(r => ({ date: day_(r[0]), amount: Number(r[1]) })) },
  };
}

function writeState_(st) {
  const b = st.big || {};
  write_('Settings', [['daily', st.daily], ['days', st.days], ['start', st.start], ['updated', st.updated], ['big_name', text_(b.name)], ['big_target', b.target || 0], ['big_reward', text_(b.reward)]]);
  write_('Balance', (b.history || []).map(h => [h.date, h.amount]));
  write_('Wishlist', (st.items || []).map(i => [text_(i.id), text_(i.name), i.price, text_(i.link), text_(i.host), i.added || '']));
  write_('Days', Object.keys(st.log || {}).sort().map(d => [d, st.log[d]]));
  write_('Treats', (st.treats || []).map(t => [t.date, text_(t.item && t.item.id), text_(t.name), t.price,
    text_(t.item && t.item.link), text_(t.item && t.item.host)]));
}
