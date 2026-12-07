---
title: What's in my bag
---

<header class="post-header about-header">
  <p class="kicker"><a href="about.html">← Back to my things</a></p>
  <h1 class="about-hello">what's in my bag</h1>
  <p class="meta">The things that go everywhere with me</p>
</header>

<!-- THE HANDBAG. The AirPods card will link to Spotify: add data-href="YOUR SPOTIFY LINK" data-label="My Spotify ↗" to the AirPods button.
     --x/--y place each thing on a computer, --mx/--my on a phone (percent of the area), --w/--mw is its size, --r its tilt.
     Edit data-title / data-note to change what the card says. Add data-href="https://..." and data-label="..." to put a link button on a card. -->
<div class="splay" id="tabletop" style="--ar:16 / 10;--mar:3 / 4">
  <button class="obj" data-title="My bag" data-note="It goes everywhere with me." style="--x:36%;--y:15%;--w:28%;--r:-6deg;--mx:25%;--my:24%;--mw:50%"><img src="images/about/handbag.webp" alt="" width="734" height="900"><span class="tag">my bag</span></button>
  <button class="obj" data-title="Diptyque Olène" data-note="Always in my bag." style="--x:15%;--y:12%;--w:9%;--r:-12deg;--mx:5%;--my:3%;--mw:18%"><img src="images/about/perfume.webp" alt="" width="307" height="520"><span class="tag">Diptyque Olène</span></button>
  <button class="obj" data-title="AirPods" data-note="What I'm listening to: my Spotify is coming soon." style="--x:70%;--y:16%;--w:11%;--r:13deg;--mx:64%;--my:7%;--mw:25%"><img src="images/about/airpods-flat.webp" alt="" width="520" height="390"><span class="tag">what I'm listening to</span></button>
  <button class="obj" data-title="Noshinku bergamot sanitizer" data-note="Always in my bag." style="--x:22%;--y:58%;--w:7.5%;--r:9deg;--mx:30%;--my:76%;--mw:15%"><img src="images/about/sanitizer.webp" alt="" width="341" height="520"><span class="tag">Noshinku sanitizer</span></button>
  <button class="obj" data-title="Nonfiction Gaiac Flower hand cream" data-note="Always in my bag." style="--x:78%;--y:50%;--w:5%;--r:-24deg;--mx:74%;--my:63%;--mw:10%"><img src="images/about/hand-cream.webp" alt="" width="174" height="520"><span class="tag">Nonfiction hand cream</span></button>
  <button class="obj" data-title="Eadem" data-note="Always in my bag." style="--x:8%;--y:52%;--w:3.6%;--r:27deg;--mx:8%;--my:70%;--mw:7%"><img src="images/about/eadem.webp" alt="" width="118" height="520"><span class="tag">Eadem</span></button>
</div>

<dialog class="story-card" id="storyCard" aria-labelledby="storyCardTitle">
  <button class="story-x" type="button" aria-label="Close">✕</button>
  <div id="storyCardBody"></div>
</dialog>

<script src="assets/js/about.js" defer></script>
