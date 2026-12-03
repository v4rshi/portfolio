// Bacon sync: lets the Bacon app save to this Google Sheet.
// 1. Change the password below to something only you know.
// 2. Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
// 3. Paste the web app URL and the same password into Bacon's Home tab.

const TOKEN = 'CHANGE-ME-to-a-password-only-you-know';

const HEADERS = {
  Settings: ['setting', 'value'],
  Wishlist: ['id', 'name', 'price', 'link', 'shop', 'added'],
  Days: ['date', 'kind', 'amount_saved', 'unplanned_spent'],
  Treats: ['date', 'id', 'name', 'price', 'link', 'shop'],
  Balance: ['date', 'balance', 'ts'],
  Moves: ['date', 'amount', 'goal_start', 'ts'],
  Urges: ['date', 'time', 'name', 'price', 'outcome', 'ts'],
  Returns: ['id', 'name', 'price', 'return_by', 'status', 'added', 'sent', 'refunded', 'goal_start'],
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
  sh.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold');
  sh.getRange(2, 1, Math.max(sh.getMaxRows() - 1, 1), Math.max(h.length, sh.getMaxColumns())).clearContent();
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
  rows_('Days').forEach(r => {
    if (typeof r[1] === 'number') log[day_(r[0])] = { k: r[1] > 0 ? 'no' : 'spent', a: r[1] };
    else log[day_(r[0])] = { k: String(r[1] || 'no'), a: Number(r[2]) || 0, x: Number(r[3]) || 0 };
  });
  const moves = rows_('Moves').map(r => ({ date: day_(r[0]), amount: Number(r[1]), g: day_(r[2]), ts: Number(r[3]) || 0 }));
  const treats = rows_('Treats').map(r => ({
    date: day_(r[0]), name: String(r[2]), price: Number(r[3]),
    item: { id: String(r[1]), name: String(r[2]), price: Number(r[3]), link: String(r[4]), host: String(r[5]) },
  }));
  return {
    daily: Number(s.daily) || 30, days: Number(s.days) || 30, start: s.start ? day_(s.start) : '',
    share: s.share === '' || s.share == null ? 20 : Number(s.share), remind: String(s.remind || '20:30').replace(/^'/, ''),
    kept: { total: Number(s.kept_total) || 0, count: Number(s.kept_count) || 0 },
    updated: Number(s.updated) || 0, items, log, treats, moves,
    wage: Number(s.wage) || 0,
    instead: s.instead ? String(s.instead).split(' | ').filter(String) : undefined,
    urges: rows_('Urges').map(r => ({ ts: Number(r[5]) || 0, name: String(r[2]), price: Number(r[3]) || 0, out: String(r[4]) })),
    returns: rows_('Returns').map(r => ({
      id: String(r[0]), name: String(r[1]), price: Number(r[2]) || 0, by: day_(r[3]), st: String(r[4] || 'open'),
      added: r[5] ? day_(r[5]) : '', sent: r[6] ? day_(r[6]) : '', back: r[7] ? day_(r[7]) : '', g: r[8] ? day_(r[8]) : '',
    })),
    big: { name: String(s.big_name || ''), target: Number(s.big_target) || 0, reward: String(s.big_reward || ''), history: rows_('Balance').map(r => ({ date: day_(r[0]), amount: Number(r[1]), ts: Number(r[2]) || 0 })) },
  };
}

function writeState_(st) {
  const b = st.big || {};
  write_('Settings', [['daily', st.daily], ['days', st.days], ['start', st.start], ['updated', st.updated], ['big_name', text_(b.name)], ['big_target', b.target || 0], ['big_reward', text_(b.reward)],
    ['share', st.share], ['remind', "'" + (st.remind || '20:30')], ['kept_total', (st.kept || {}).total || 0], ['kept_count', (st.kept || {}).count || 0],
    ['wage', st.wage || 0], ['instead', text_((st.instead || []).join(' | '))]]);
  const tz = Session.getScriptTimeZone();
  write_('Urges', (st.urges || []).map(u => { const d = new Date(u.ts);
    return [Utilities.formatDate(d, tz, 'yyyy-MM-dd'), "'" + Utilities.formatDate(d, tz, 'HH:mm'), text_(u.name), u.price || 0, u.out || '', u.ts]; }));
  write_('Returns', (st.returns || []).map(r => [text_(r.id), text_(r.name), r.price, r.by || '', r.st || 'open', r.added || '', r.sent || '', r.back || '', r.g || '']));
  write_('Balance', (b.history || []).map(h => [h.date, h.amount, h.ts || '']));
  write_('Moves', (st.moves || []).map(m => [m.date, m.amount, m.g || '', m.ts || '']));
  write_('Wishlist', (st.items || []).map(i => [text_(i.id), text_(i.name), i.price, text_(i.link), text_(i.host), i.added || '']));
  write_('Days', Object.keys(st.log || {}).sort().map(d => { const v = st.log[d] || {}; return [d, v.k || '', v.a || 0, v.x || '']; }));
  write_('Treats', (st.treats || []).map(t => [t.date, text_(t.item && t.item.id), text_(t.name), t.price,
    text_(t.item && t.item.link), text_(t.item && t.item.host)]));
}
