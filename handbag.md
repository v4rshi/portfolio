---
title: What's in my bag
---

<header class="post-header about-header">
  <p class="kicker"><a href="about.html">← Back to my things</a></p>
  <h1 class="about-hello">what's in my bag</h1>
  <p class="meta">The things that go everywhere with me</p>
</header>

<!-- THE HANDBAG. AirPods → Spotify: when your link is ready, add  data-href="YOUR SPOTIFY LINK" data-label="My Spotify ↗"  to the AirPods button
     (or swap its button for  <a class="obj" href="YOUR SPOTIFY LINK" target="_blank" rel="noopener">  to go straight there).
     --x/--y place each thing on a computer, --mx/--my on a phone (percent of the area), --w/--mw is its size, --r its tilt.
     Edit data-title / data-note to change what the card says. Add data-href="https://..." and data-label="..." to put a link button on a card. -->
<div class="splay" id="tabletop" style="--ar:2 / 1;--mar:1 / 1">
  <button class="obj" data-title="Diptyque Olène" data-note="Always in my bag." style="--x:22%;--y:16%;--w:10%;--r:-12deg;--mx:8%;--my:6%;--mw:22%"><img src="images/about/perfume.webp" alt="" width="307" height="520"><span class="tag">Diptyque Olène</span></button>
  <button class="obj" data-title="Nonfiction Gaiac Flower hand cream" data-note="Always in my bag." style="--x:42%;--y:30%;--w:6%;--r:16deg;--mx:44%;--my:32%;--mw:13%"><img src="images/about/hand-cream.webp" alt="" width="174" height="520"><span class="tag">Nonfiction hand cream</span></button>
  <button class="obj" data-title="Noshinku bergamot sanitizer" data-note="Always in my bag." style="--x:58%;--y:14%;--w:9%;--r:-7deg;--mx:66%;--my:8%;--mw:20%"><img src="images/about/sanitizer.webp" alt="" width="341" height="520"><span class="tag">Noshinku sanitizer</span></button>
  <button class="obj" data-title="Eadem" data-note="Always in my bag." style="--x:80%;--y:20%;--w:4%;--r:-84deg;--mx:24%;--my:64%;--mw:8%"><img src="images/about/eadem.webp" alt="" width="118" height="520"><span class="tag">Eadem</span></button>
  <button class="obj" data-title="AirPods" data-note="What I'm listening to. My Spotify is coming soon." style="--x:54%;--y:58%;--w:9%;--r:11deg;--mx:64%;--my:62%;--mw:22%"><img src="images/about/airpods-flat.webp" alt="" width="520" height="390"><span class="tag">AirPods</span></button>
</div>

<dialog class="story-card" id="storyCard" aria-labelledby="storyCardTitle">
  <button class="story-x" type="button" aria-label="Close">✕</button>
  <div id="storyCardBody"></div>
</dialog>

<script src="assets/js/about.js" defer></script>
