// About page tabletop.
// Click an object to open its story in a card. Click a bag to tip out what's inside it;
// click the bag again to pack everything back in.
(function () {
  var table = document.getElementById('tabletop');
  var card = document.getElementById('storyCard');
  var body = document.getElementById('storyCardBody');
  if (!table) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Names for screen readers.
  table.querySelectorAll('.obj').forEach(function (obj) {
    var story = obj.dataset.story && document.getElementById('story-' + obj.dataset.story);
    var h = story && story.querySelector('h3');
    var name = obj.dataset.title || (h && h.textContent) || '';
    if (obj.classList.contains('bag')) name = (name || 'Bag') + ': open to see inside';
    if (name) obj.setAttribute('aria-label', name);
  });

  // Tuck each bag's contents into the middle of its bag (works at any screen size).
  function tuck() {
    table.querySelectorAll('.spill').forEach(function (it) {
      var bag = table.querySelector('[data-bag-toggle="' + it.dataset.bag + '"]');
      if (!bag) return;
      it.style.setProperty('--tx', '0px'); it.style.setProperty('--ty', '0px');
      var b = bag.getBoundingClientRect(), i = it.getBoundingClientRect();
      // getBoundingClientRect includes the current transform, so measure without it.
      var w = it.offsetWidth, h = it.offsetHeight;
      var ix = it.offsetLeft + w / 2, iy = it.offsetTop + h / 2;
      // the bag's opening: just below the top of the bag body
      var bx = bag.offsetLeft + bag.offsetWidth / 2, by = bag.offsetTop + bag.offsetHeight * 0.5;
      it.style.setProperty('--tx', (bx - ix) + 'px'); it.style.setProperty('--ty', (by - iy) + 'px');
    });
  }
  tuck();
  window.addEventListener('resize', tuck);
  window.addEventListener('load', tuck);

  // Write each object's label around it, following a rounded outline of the object.
  var NS = 'http://www.w3.org/2000/svg', uid = 0;
  function drawRing(obj) {
    var tag = obj.querySelector('.tag');
    if (!tag) return;
    var w = obj.offsetWidth, h = obj.offsetHeight;
    if (!w || !h) return;
    var pad = Math.max(8, Math.min(14, Math.min(w, h) * 0.12));
    var W = w + pad * 2, H = h + pad * 2, r = Math.min(W, H) * 0.32;
    var svg = obj.querySelector('.ring');
    if (!svg) {
      svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'ring'); svg.setAttribute('aria-hidden', 'true');
      var id = 'ring' + (++uid);
      svg.innerHTML = '<path id="' + id + '" fill="none"/><text><textPath href="#' + id + '"></textPath></text>';
      obj.appendChild(svg);
    }
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.style.left = -pad + 'px'; svg.style.top = -pad + 'px';
    // clockwise from the top-left corner, so the words along the top read normally
    svg.querySelector('path').setAttribute('d', 'M' + r + ',0 H' + (W - r) + ' A' + r + ',' + r + ' 0 0 1 ' + W + ',' + r +
      ' V' + (H - r) + ' A' + r + ',' + r + ' 0 0 1 ' + (W - r) + ',' + H + ' H' + r + ' A' + r + ',' + r + ' 0 0 1 0,' + (H - r) +
      ' V' + r + ' A' + r + ',' + r + ' 0 0 1 ' + r + ',0 Z');
    var tp = svg.querySelector('textPath'), label = tag.textContent.trim() + ' \u2022 ';
    tp.textContent = label;
    var one = svg.querySelector('text').getComputedTextLength() || label.length * 7;
    var per = 2 * (W + H) - (8 - 2 * Math.PI) * r;
    var n = Math.max(1, Math.round(per / one));
    tp.textContent = new Array(n + 1).join(label);
    // stretch the spacing so the words meet neatly where the loop closes
    if (n * one > per * 0.6) { tp.setAttribute('textLength', per - 2); tp.setAttribute('lengthAdjust', 'spacing'); }
    else { tp.removeAttribute('textLength'); }
  }
  function drawRings() { table.querySelectorAll('.obj').forEach(drawRing); }

  function setBag(bag, open) {
    var items = table.querySelectorAll('.spill[data-bag="' + bag.dataset.bagToggle + '"]');
    bag.setAttribute('aria-expanded', open ? 'true' : 'false');
    items.forEach(function (it, n) {
      it.style.setProperty('--d', reduce ? '0s' : (n * 0.06) + 's');
      it.classList.toggle('out', open);
      it.tabIndex = open ? 0 : -1;
      it.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
    var tag = bag.querySelector('.tag');
    if (tag) { tag.dataset.label = tag.dataset.label || tag.textContent; tag.textContent = open ? 'click to pack up' : tag.dataset.label; }
    drawRing(bag);
  }
  table.querySelectorAll('.bag').forEach(function (bag) { setBag(bag, false); });
  drawRings();
  window.addEventListener('resize', drawRings);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawRings);

  function openCard(obj) {
    if (!card || !card.showModal) return;
    var img = obj.querySelector('img'), html;
    if (obj.dataset.title) {
      html = '<h3>' + obj.dataset.title + '</h3><p>' + (obj.dataset.note || '') + '</p>';
      if (obj.dataset.href) html += '<p class="story-links"><a class="btn" href="' + obj.dataset.href + '" target="_blank" rel="noopener">' + (obj.dataset.label || 'Open') + '</a></p>';
    } else {
      var story = document.getElementById('story-' + obj.dataset.story);
      if (!story) return;
      html = story.innerHTML;
    }
    body.innerHTML = '<img class="story-hero" src="' + img.getAttribute('src') + '" alt="">' + html;
    var h = body.querySelector('h3');
    if (h) h.id = 'storyCardTitle';
    card.showModal();
  }

  table.addEventListener('click', function (e) {
    var obj = e.target.closest('.obj');
    if (!obj) return;
    if (obj.classList.contains('bag')) { setBag(obj, obj.getAttribute('aria-expanded') !== 'true'); return; }
    openCard(obj);
  });
  if (card) card.addEventListener('click', function (e) {
    if (e.target === card || e.target.closest('.story-x')) card.close();
  });

})();
