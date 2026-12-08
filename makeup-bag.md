---
title: Makeup bag
---

<header class="post-header about-header">
  <p class="kicker"><a href="about.html">← Back to my things</a></p>
  <h1 class="about-hello">in my makeup bag</h1>
  <p class="meta">The little bag inside my bag<span class="drag-hint"> · drag things around</span></p>
</header>

<!-- THE MAKEUP BAG.
     --x/--y place each thing on a computer, --mx/--my on a phone (percent of the area), --w/--mw is its size, --r its tilt.
     Edit data-title / data-note to change what the card says. Add data-href="https://..." and data-label="..." to put a link button on a card. -->
<div class="splay" id="tabletop" style="--ar:2 / 1;--mar:1 / 1">
  <button class="obj" data-title="Too Faced Born This Way concealer" data-note="In my makeup bag." style="--x:36%;--y:14%;--w:8%;--r:-14deg;--mx:22%;--my:12%;--mw:18%"><img src="images/about/concealer.webp" alt="" width="158" height="520"><span class="tag">Too Faced concealer</span></button>
  <button class="obj" data-title="e.l.f. lip oil" data-note="In my makeup bag." style="--x:54%;--y:24%;--w:8.5%;--r:12deg;--mx:56%;--my:24%;--mw:19%"><img src="images/about/lip-oil.webp" alt="" width="189" height="520"><span class="tag">e.l.f. lip oil</span></button>
</div>

<dialog class="story-card" id="storyCard" aria-labelledby="storyCardTitle">
  <button class="story-x" type="button" aria-label="Close">✕</button>
  <div id="storyCardBody"></div>
</dialog>

<script src="assets/js/about.js?v={{ site.time | date: '%s' }}" defer></script>
