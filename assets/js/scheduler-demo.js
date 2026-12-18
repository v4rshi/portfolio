/* Toy production scheduler for the case study page.
   Made-up orders, three lines, three days. The browser searches for the schedule
   with the lowest score (simulated annealing) for whatever weights the sliders set.
   The real tool used a mixed-integer linear program in Pyomo; this is a stand-in. */
(function () {
  const root = document.getElementById('sched');
  if (!root) return;

  const LINES = 3, DAY = 960, DAYS = 3, H = DAY * DAYS;  // two 8-hour shifts a day
  const OFF_LINE_SLOWDOWN = 1.3;
  const PW = { 1: 3, 2: 1, 3: 0.3 };                     // rush, normal, low

  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // ---- made-up orders ----
  const r = rng(7), orders = [];
  for (let i = 0; i < 26; i++) {
    const u = r();
    orders.push({
      id: 'WO-' + (101 + i),
      dur: 120 + Math.round(r() * 16) * 30,               // 2 to 10 hours
      due: Math.round((500 + r() * (H + 200)) / 30) * 30,
      pri: u < 0.3 ? 1 : u < 0.75 ? 2 : 3,
      line: Math.floor(r() * LINES)
    });
  }
  const totalPW = orders.reduce((a, o) => a + PW[o.pri], 0);

  // ---- scoring ----
  function evaluate(state) {
    let busy = 0, late = 0, lateN = 0, pri = 0, rushDone = 0, placed = [];
    const out = new Set(state.backlog);
    for (let l = 0; l < LINES; l++) {
      let t = 0;
      for (const k of state.lines[l]) {
        const o = orders[k], d = o.line === l ? o.dur : Math.round(o.dur * OFF_LINE_SLOWDOWN);
        if (t + d > H) { out.add(k); continue; }
        const end = t + d;
        busy += o.dur;
        if (end > o.due) { late += Math.min(1, (end - o.due) / 600); lateN++; }
        pri += PW[o.pri] * (t / H) * 0.6;
        if (o.pri === 1) rushDone++;
        placed.push({ k, l, start: t, end, late: end > o.due, off: o.line !== l });
        t = end;
      }
    }
    for (const k of out) pri += PW[orders[k].pri];
    return {
      util: busy / (LINES * H), lateCost: late / orders.length * 3, priCost: pri / totalPW,
      lateN, rushDone, outN: out.size, placed, out: [...out]
    };
  }
  const score = (e, w) => w.busy * (1 - e.util) + w.due * e.lateCost + w.pri * e.priCost;

  // first come, first served on each order's usual line: roughly what a planner does by hand
  function fcfs() {
    const s = { lines: Array.from({ length: LINES }, () => []), backlog: [] };
    orders.forEach((o, k) => s.lines[o.line].push(k));
    return s;
  }

  function optimise(w) {
    const rand = rng(5);
    let cur = fcfs(), curS = score(evaluate(cur), w), best = cur, bestS = curS;
    const N = 30000;
    for (let it = 0; it < N; it++) {
      const T = 0.04 * Math.pow(0.002 / 0.04, it / N);
      const next = { lines: cur.lines.map(a => a.slice()), backlog: cur.backlog.slice() };
      const lists = [...next.lines, next.backlog];
      if (rand() < 0.6) {          // move one order somewhere else
        const from = lists.filter(a => a.length)[Math.floor(rand() * lists.filter(a => a.length).length)];
        const k = from.splice(Math.floor(rand() * from.length), 1)[0];
        const to = lists[Math.floor(rand() * lists.length)];
        to.splice(Math.floor(rand() * (to.length + 1)), 0, k);
      } else {                     // swap two orders
        const a = lists[Math.floor(rand() * LINES)], b = lists[Math.floor(rand() * LINES)];
        if (!a.length || !b.length) continue;
        const i = Math.floor(rand() * a.length), j = Math.floor(rand() * b.length);
        [a[i], b[j]] = [b[j], a[i]];
      }
      const s = score(evaluate(next), w);
      if (s < curS || rand() < Math.exp((curS - s) / T)) {
        cur = next; curS = s;
        if (s < bestS) { best = next; bestS = s; }
      }
    }
    return best;
  }

  // ---- drawing ----
  const PRI = { 1: 'Rush', 2: 'Normal', 3: 'Low' };
  function gantt(el, e) {
    let html = '<div class="sg-days">' + Array.from({ length: DAYS }, (_, d) => `<span>Day ${d + 1}</span>`).join('') + '</div>';
    for (let l = 0; l < LINES; l++) {
      html += `<div class="sg-row"><span class="sg-label">Line ${l + 1}</span><div class="sg-track">`;
      for (const p of e.placed.filter(p => p.l === l)) {
        const o = orders[p.k];
        html += `<span class="sg-bar p${o.pri}${p.late ? ' late' : ''}${p.off ? ' off' : ''}" style="left:${p.start / H * 100}%;width:${(p.end - p.start) / H * 100}%" title="${o.id} · ${PRI[o.pri]} · ${o.dur / 60} h${p.off ? ' · not its usual line, runs slower' : ''}${p.late ? ' · finishes after its due date' : ''}">${o.id.slice(3)}</span>`;
      }
      html += '</div></div>';
    }
    html += `<div class="sg-left"><span class="sg-label">Waiting</span><div>${e.out.map(k => `<span class="sg-chip p${orders[k].pri}" title="${orders[k].id} · ${PRI[orders[k].pri]}">${orders[k].id.slice(3)}</span>`).join('') || '<em>none</em>'}</div></div>`;
    el.innerHTML = html;
  }
  const rushN = orders.filter(o => o.pri === 1).length;
  function stats(el, e, base) {
    const cell = (v, label, better) => `<div><b class="${better === true ? 'good' : better === false ? 'bad' : ''}">${v}</b><span>${label}</span></div>`;
    el.innerHTML =
      cell(Math.round(e.util * 100) + '%', 'line time spent making boards', base && e.util > base.util + 0.005) +
      cell(e.lateN, 'orders finishing late', base && (e.lateN < base.lateN ? true : e.lateN > base.lateN ? false : undefined)) +
      cell(`${e.rushDone} of ${rushN}`, 'rush orders scheduled', base && (e.rushDone > base.rushDone ? true : e.rushDone < base.rushDone ? false : undefined)) +
      cell(e.outN, 'orders left waiting', base && (e.outN < base.outN ? true : e.outN > base.outN ? false : undefined));
  }

  const sliders = [...root.querySelectorAll('input[type=range]')];
  const base = evaluate(fcfs());
  gantt(root.querySelector('.sg-base'), base);
  stats(root.querySelector('.ss-base'), base);
  let timer;
  function run() {
    sliders.forEach(s => (root.querySelector(`output[for=${s.name}]`).textContent = s.value));
    const w = { busy: +root.querySelector('[name=busy]').value, due: +root.querySelector('[name=due]').value, pri: +root.querySelector('[name=pri]').value };
    if (w.busy + w.due + w.pri === 0) w.busy = w.due = w.pri = 1;
    const e = evaluate(optimise(w));
    gantt(root.querySelector('.sg-opt'), e);
    stats(root.querySelector('.ss-opt'), e, base);
  }
  sliders.forEach(s => s.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 120); }));
  root.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.preset.split(',');
    ['busy', 'due', 'pri'].forEach((n, i) => (root.querySelector(`[name=${n}]`).value = v[i]));
    run();
  }));
  run();
})();
