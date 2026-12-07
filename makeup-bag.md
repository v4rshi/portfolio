---
title: Makeup bag
---

<header class="post-header about-header">
  <p class="kicker"><a href="about.html">← Back to my things</a></p>
  <h1 class="about-hello">in my makeup bag</h1>
  <p class="meta">The little bag inside my bag</p>
</header>

<!-- THE MAKEUP BAG.
     --x/--y place each thing on a computer, --mx/--my on a phone (percent of the area), --w/--mw is its size, --r its tilt.
     Edit data-title / data-note to change what the card says. Add data-href="https://..." and data-label="..." to put a link button on a card. -->
<div class="splay" id="tabletop" style="--ar:2 / 1;--mar:1 / 1">
  <button class="obj" data-title="My makeup bag" data-note="The little bag inside my bag." style="--x:32%;--y:28%;--w:36%;--r:-4deg;--mx:15%;--my:32%;--mw:70%"><img src="images/about/makeup-bag-flat.webp" alt="" width="520" height="294"><span class="tag">makeup bag</span></button>
  <button class="obj" data-title="Too Faced Born This Way concealer" data-note="In my makeup bag." style="--x:19%;--y:20%;--w:4.5%;--r:-18deg;--mx:7%;--my:5%;--mw:9%"><img src="images/about/concealer.webp" alt="" width="158" height="520"><span class="tag">Too Faced concealer</span></button>
  <button class="obj" data-title="e.l.f. lip oil" data-note="In my makeup bag." style="--x:75%;--y:36%;--w:5%;--r:16deg;--mx:82%;--my:60%;--mw:10%"><img src="images/about/lip-oil.webp" alt="" width="189" height="520"><span class="tag">e.l.f. lip oil</span></button>
</div>

<dialog class="story-card" id="storyCard" aria-labelledby="storyCardTitle">
  <button class="story-x" type="button" aria-label="Close">✕</button>
  <div id="storyCardBody"></div>
</dialog>

<script src="assets/js/about.js" defer></script>
