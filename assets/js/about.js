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
    if (!obj || obj.tagName === 'A') return;
    if (obj.classList.contains('bag')) { setBag(obj, obj.getAttribute('aria-expanded') !== 'true'); return; }
    openCard(obj);
  });
  if (card) card.addEventListener('click', function (e) {
    if (e.target === card || e.target.closest('.story-x')) card.close();
  });
})();
