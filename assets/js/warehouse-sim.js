/* Toy warehouse simulation for the case study page.
   Two identical warehouses get the exact same stream of line requests and truck
   deliveries. The only difference is where each product is stored.
   All numbers are made up. */
(function () {
  const root = document.getElementById('wsim');
  if (!root) return;

  // ---- layout (metres) ----
  const COLS = 14, ROWS = 7, BAY = 6;          // 98 bays, 6 m apart
  const W = COLS * BAY, H = ROWS * BAY + 8;    // 72 m x 38 m
  const AISLE_Y = ROWS * BAY + 3;              // main aisle along the bottom
  const DOCK = { x: 6, y: H }, LINE = { x: W - 6, y: H };
  const SPEED = 2.2;                           // m/s, loaded forklift
  const PICK_T = 25, DROP_T = 15;              // seconds handling
  const SKUS = 98, PALLETS_PER_TRUCK = 10;

  // ---- seeded random ----
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const expo = (r, mean) => -Math.log(1 - r()) * mean;

  // Pareto-ish demand: a few products make most of the moves
  const weight = Array.from({ length: SKUS }, (_, i) => 1 / Math.pow(i + 1, 1.15));
  const wsum = weight.reduce((a, b) => a + b, 0);
  const cum = []; weight.reduce((a, w, i) => (cum[i] = a + w / wsum), 0);
  const drawSku = r => { const u = r(); let i = 0; while (i < SKUS - 1 && cum[i] < u) i++; return i; };

  const bays = [];
  for (let c = 0; c < COLS; c++) for (let rw = 0; rw < ROWS; rw++) bays.push({ x: c * BAY + BAY / 2, y: rw * BAY + BAY / 2 });
  const doorDist = b => Math.abs(b.x - DOCK.x) + Math.abs(b.x - LINE.x) + 2 * (AISLE_Y - b.y);

  function slotting(kind) {
    const idx = bays.map((_, i) => i);
    if (kind === 'smart') idx.sort((a, b) => doorDist(bays[a]) - doorDist(bays[b]));
    else { const r = rng(7); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } }
    return idx.map(i => bays[i]); // sku -> bay
  }

  // ---- path along aisles: down to the main aisle, across, up ----
  function path(a, b) {
    const pts = [a];
    if (a.y !== AISLE_Y) pts.push({ x: a.x, y: AISLE_Y });
    pts.push({ x: b.x, y: AISLE_Y });
    pts.push(b);
    return pts;
  }
  const plen = p => p.slice(1).reduce((s, q, i) => s + Math.abs(q.x - p[i].x) + Math.abs(q.y - p[i].y), 0);
  function along(p, d) {
    for (let i = 1; i < p.length; i++) {
      const L = Math.abs(p[i].x - p[i - 1].x) + Math.abs(p[i].y - p[i - 1].y);
      if (d <= L) { const f = L ? d / L : 0; return { x: p[i - 1].x + (p[i].x - p[i - 1].x) * f, y: p[i - 1].y + (p[i].y - p[i - 1].y) * f }; }
      d -= L;
    }
    return p[p.length - 1];
  }

  // ---- one warehouse ----
  function Warehouse(kind) {
    this.kind = kind; this.where = slotting(kind);
  }
  Warehouse.prototype.reset = function (nDrivers) {
    this.t = 0; this.picks = []; this.puts = [];
    this.drivers = Array.from({ length: nDrivers }, (_, i) => ({ pos: { x: LINE.x - i * 2, y: H }, job: null, busy: 0 }));
    this.done = 0; this.waitSum = 0; this.meters = 0; this.moves = 0;
  };
  Warehouse.prototype.assign = function (d) {
    const job = this.picks.length ? this.picks.shift() : this.puts.shift();
    if (!job) return;
    const src = job.type === 'pick' ? this.where[job.sku] : DOCK;
    const dst = job.type === 'pick' ? LINE : this.where[job.sku];
    const legs = [
      { p: path(d.pos, src), hold: PICK_T, loaded: false },
      { p: path(src, dst), hold: DROP_T, loaded: true }
    ];
    legs.forEach(l => (l.len = plen(l.p)));
    d.job = Object.assign(job, { legs, leg: 0, d: 0, hold: 0 });
  };
  Warehouse.prototype.step = function (dt) {
    this.t += dt;
    for (const d of this.drivers) {
      if (!d.job) { this.assign(d); if (!d.job) continue; }
      d.busy += dt;
      const j = d.job, leg = j.legs[j.leg];
      if (j.d < leg.len) {
        const move = Math.min(SPEED * dt, leg.len - j.d);
        j.d += move; this.meters += move;
        d.pos = along(leg.p, j.d);
      } else {
        j.hold += dt;
        if (j.hold >= leg.hold) {
          j.leg++; j.d = 0; j.hold = 0;
          if (j.leg === j.legs.length) {
            this.moves++;
            if (j.type === 'pick') { this.done++; this.waitSum += this.t - j.at; }
            d.job = null;
          }
        }
      }
    }
  };

  // ---- shared event stream ----
  function Stream(perHour) {
    this.r = rng(42); this.perHour = perHour; this.nextPick = 0; this.nextTruck = 0;
  }
  Stream.prototype.until = function (t, out) {
    while (this.nextPick <= t) { out.push({ type: 'pick', sku: drawSku(this.r), at: this.nextPick }); this.nextPick += expo(this.r, 3600 / this.perHour); }
    while (this.nextTruck <= t) {
      for (let k = 0; k < PALLETS_PER_TRUCK; k++) out.push({ type: 'put', sku: drawSku(this.r), at: this.nextTruck });
      this.nextTruck += expo(this.r, 3600 * PALLETS_PER_TRUCK / this.perHour);
    }
  };

  // ---- UI ----
  const els = {
    drivers: root.querySelector('[name=drivers]'), demand: root.querySelector('[name=demand]'),
    speed: root.querySelector('[name=speed]'), play: root.querySelector('.wsim-play'), reset: root.querySelector('.wsim-reset'),
    clock: root.querySelector('.wsim-clock')
  };
  const houses = [new Warehouse('random'), new Warehouse('smart')];
  const panes = [...root.querySelectorAll('.wsim-pane')].map((p, i) => ({
    cv: p.querySelector('canvas'), stats: p.querySelector('.wsim-stats'), wh: houses[i]
  }));
  let stream, running = true, last = 0;

  function reset() {
    stream = new Stream(+els.demand.value);
    houses.forEach(h => h.reset(+els.drivers.value));
    root.querySelectorAll('output').forEach(o => { const i = root.querySelector('[name=' + o.htmlFor + ']'); o.textContent = i.value + (o.dataset.unit || ''); });
    draw();
  }

  function fmtMin(s) { return s < 60 ? Math.round(s) + ' s' : (s / 60).toFixed(1) + ' min'; }
  function draw() {
    for (const pn of panes) {
      const cv = pn.cv, dpr = window.devicePixelRatio || 1, cw = cv.clientWidth, ch = cw * (H + 6) / (W + 4);
      if (cv.width !== Math.round(cw * dpr)) { cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); cv.style.height = ch + 'px'; }
      const g = cv.getContext('2d'), s = cw / (W + 4);
      g.setTransform(dpr * s, 0, 0, dpr * s, 2 * dpr * s, 1 * dpr * s);
      g.clearRect(-2, -1, W + 4, H + 6);
      // bays coloured by how often their product moves
      pn.wh.where.forEach((b, sku) => {
        const heat = Math.pow(Math.max(0, 1 - sku / 35), 1.3);
        g.fillStyle = `rgba(123,133,199,${0.1 + 0.85 * heat})`;
        g.beginPath(); g.roundRect(b.x - BAY / 2 + 0.6, b.y - BAY / 2 + 0.6, BAY - 1.2, BAY - 1.2, 0.8); g.fill();
      });
      // main aisle + doors
      g.fillStyle = '#f3f3f6'; g.fillRect(0, AISLE_Y - 2, W, 4);
      g.fillStyle = '#1E2027'; g.font = '600 2.4px Epilogue, system-ui, sans-serif';
      g.textAlign = 'left'; g.fillText('TRUCK DOCK', 0, H + 3.6); g.textAlign = 'right'; g.fillText('PRODUCTION LINE', W, H + 3.6);
      g.fillStyle = '#9ACD32'; g.fillRect(0, H - 1.2, 12, 1.2); g.fillRect(W - 12, H - 1.2, 12, 1.2);
      // drivers
      for (const d of pn.wh.drivers) {
        const loaded = d.job && d.job.legs[d.job.leg] && d.job.legs[d.job.leg].loaded;
        g.beginPath(); g.arc(d.pos.x, d.pos.y, 1.3, 0, 7);
        g.fillStyle = loaded ? '#E2725B' : '#fff'; g.fill();
        g.lineWidth = 0.45; g.strokeStyle = '#E2725B'; g.stroke();
      }
      // stats
      const wh = pn.wh, waiting = wh.puts.length;
      const avg = wh.done ? wh.waitSum / wh.done : 0;
      const util = wh.t ? wh.drivers.reduce((a, d) => a + d.busy, 0) / (wh.t * wh.drivers.length) : 0;
      const hrs = wh.t / 3600 || 1;
      pn.stats.innerHTML =
        `<div><b>${wh.done ? fmtMin(avg) : '–'}</b><span>avg wait at the line</span></div>` +
        `<div><b class="${waiting > 12 ? 'bad' : ''}">${waiting}</b><span>pallets stuck at the dock</span></div>` +
        `<div><b>${wh.moves ? Math.round(wh.meters / wh.moves) : '–'} m</b><span>driven per move</span></div>` +
        `<div><b>${Math.round(util * 100)}%</b><span>drivers busy</span></div>`;
      pn.hrs = hrs;
    }
    const t = houses[0].t, hh = Math.floor(t / 3600), mm = Math.floor(t % 3600 / 60);
    els.clock.textContent = `Shift clock ${hh}h ${String(mm).padStart(2, '0')}m`;
  }

  function frame(now) {
    const realDt = Math.min(0.1, (now - last) / 1000 || 0); last = now;
    if (running) {
      let simDt = realDt * +els.speed.value;
      const target = houses[0].t + simDt;
      const fresh = []; stream.until(target, fresh);
      fresh.sort((a, b) => a.at - b.at);
      // advance in small steps, releasing events as their time comes
      let k = 0;
      while (simDt > 0) {
        const h = Math.min(0.5, simDt); simDt -= h;
        const tNow = houses[0].t + h;
        while (k < fresh.length && fresh[k].at <= tNow) {
          const ev = fresh[k++];
          for (const wh of houses) (ev.type === 'pick' ? wh.picks : wh.puts).push(Object.assign({}, ev));
        }
        houses.forEach(wh => wh.step(h));
      }
      for (; k < fresh.length; k++) { const ev = fresh[k]; for (const wh of houses) (ev.type === 'pick' ? wh.picks : wh.puts).push(Object.assign({}, ev)); }
      if (houses[0].t > 8 * 3600) running = false, els.play.textContent = 'Play';
    }
    draw();
    requestAnimationFrame(frame);
  }

  els.play.addEventListener('click', () => { running = !running; els.play.textContent = running ? 'Pause' : 'Play'; if (running && houses[0].t > 8 * 3600) reset(); });
  els.reset.addEventListener('click', reset);
  [els.drivers, els.demand].forEach(i => i.addEventListener('input', reset));
  els.speed.addEventListener('input', () => { const o = root.querySelector('output[for=speed]'); o.textContent = els.speed.value + o.dataset.unit; });
  window.addEventListener('resize', draw);

  // only start moving when it's on screen
  running = false;
  new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { running = true; els.play.textContent = 'Pause'; ob.disconnect(); } }, { threshold: 0.3 }).observe(root);
  reset();
  requestAnimationFrame(frame);
})();
