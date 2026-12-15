// About page tiles.
// Click a tile to open its story in a card. Click a bag to tip out what's inside it
// as little tiles next to it; click the bag again to pack everything back in.
(function () {
  var grid = document.getElementById('tabletop');
  var card = document.getElementById('storyCard');
  var body = document.getElementById('storyCardBody');
  if (!grid) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Names for screen readers.
  grid.querySelectorAll('.obj').forEach(function (obj) {
    var story = obj.dataset.story && document.getElementById('story-' + obj.dataset.story);
    var h = story && story.querySelector('h3');
    var name = obj.dataset.title || (h && h.textContent) || '';
    if (obj.classList.contains('bag')) name = (name || 'Bag') + ': open to see inside';
    if (name) obj.setAttribute('aria-label', name);
  });

  function setBag(bag, open) {
    var items = grid.querySelectorAll('.spill[data-bag="' + bag.dataset.bagToggle + '"]');
    bag.setAttribute('aria-expanded', open ? 'true' : 'false');
    items.forEach(function (it, n) {
      it.style.setProperty('--d', reduce ? '0s' : (n * 0.06) + 's');
      it.classList.toggle('out', open);
    });
    var tag = bag.querySelector('.tag');
    if (tag) { tag.dataset.label = tag.dataset.label || tag.textContent; tag.textContent = open ? 'click to pack up' : tag.dataset.label; }
  }
  grid.querySelectorAll('.bag').forEach(function (bag) { setBag(bag, false); });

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

  grid.addEventListener('click', function (e) {
    var obj = e.target.closest('.obj');
    if (!obj || obj.tagName === 'A' || obj.classList.contains('soon')) return;
    if (obj.classList.contains('bag')) { setBag(obj, obj.getAttribute('aria-expanded') !== 'true'); return; }
    openCard(obj);
  });
  // On a computer, things in the ring (and on the bag pages) can be picked up and moved around. A drag doesn't count as a click.
  var desk = window.matchMedia('(min-width: 901px) and (pointer: fine)');
  var held = null, sx = 0, sy = 0, sl = 0, st = 0, moved = false, justDragged = false, top = 10;
  function setupDrag() {
    var on = desk.matches && (grid.classList.contains('ring') || grid.classList.contains('splay'));
    grid.classList.toggle('can-drag', on);
    document.documentElement.classList.toggle('drag-on', on);
    if (!on) grid.querySelectorAll('.obj').forEach(function (o) { o.style.left = ''; o.style.top = ''; o.style.zIndex = ''; });
  }
  setupDrag();
  if (desk.addEventListener) desk.addEventListener('change', setupDrag);
  grid.addEventListener('pointerdown', function (e) {
    if (!grid.classList.contains('can-drag') || e.button !== 0) return;
    var obj = e.target.closest('.obj'); if (!obj) return;
    held = obj; moved = false; sx = e.clientX; sy = e.clientY;
    sl = parseFloat(getComputedStyle(obj).left); st = parseFloat(getComputedStyle(obj).top);
  });
  window.addEventListener('pointermove', function (e) {
    if (!held) return;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
    if (!moved) { moved = true; held.classList.add('dragging'); held.style.zIndex = ++top; try { held.setPointerCapture(e.pointerId); } catch (err) {} }
    var W = grid.clientWidth, H = grid.clientHeight;
    var x = Math.max(2, Math.min(98, (sl + dx) / W * 100)), y = Math.max(2, Math.min(98, (st + dy) / H * 100));
    held.style.left = x + '%'; held.style.top = y + '%';
  });
  window.addEventListener('pointerup', function () {
    if (!held) return;
    held.classList.remove('dragging');
    if (moved) { justDragged = true; setTimeout(function () { justDragged = false; }, 0); }
    held = null;
  });
  // swallow the click that follows a drag (so moving the iPod doesn't open the playlist)
  grid.addEventListener('click', function (e) { if (justDragged) { e.preventDefault(); e.stopPropagation(); } }, true);
  grid.addEventListener('dragstart', function (e) { if (grid.classList.contains('can-drag')) e.preventDefault(); });

  if (card) card.addEventListener('click', function (e) {
    if (e.target === card || e.target.closest('.story-x')) card.close();
  });
})();

// "Show more" reveals the coming-soon things; click again to hide them.
(function () {
  var btn = document.querySelector('.soon-toggle'), tiles = document.querySelector('.tiles');
  if (!btn || !tiles) return;
  btn.addEventListener('click', function () {
    var open = tiles.classList.toggle('show-soon');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Show less ↑' : 'Show more ↓';
  });
})();
