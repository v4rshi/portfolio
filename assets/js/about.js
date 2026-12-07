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
  }
  table.querySelectorAll('.bag').forEach(function (bag) { setBag(bag, false); });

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

  var link = document.getElementById('shortLink');
  if (link) link.addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('short-version').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });
})();
