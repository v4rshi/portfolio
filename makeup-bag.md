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
<div class="splay" id="tabletop" style="--ar:16 / 10;--mar:3 / 4">
  <button class="obj" data-title="SKIN1004 Madagascar Centella Hyalu-Cica Water-Fit Sun Serum SPF 50" data-note="In my makeup bag." style="--x:14.9%;--y:27.8%;--w:9.5%;--r:-62deg;--mx:12.6%;--my:6.7%;--mw:15.7%"><img src="images/about/mk-skin1004-sunscreen.webp" alt="" width="217" height="520"><span class="tag">SKIN1004 sunscreen</span></button>
  <button class="obj" data-title="Beauty of Joseon Tinted Mineral Dayscreen SPF 30" data-note="In my makeup bag." style="--x:30.9%;--y:9.3%;--w:7.5%;--r:28deg;--mx:46.5%;--my:4.4%;--mw:12.3%"><img src="images/about/mk-boj-tinted-sunscreen.webp" alt="" width="176" height="520"><span class="tag">Beauty of Joseon tinted SPF</span></button>
  <button class="obj" data-title="Sephora Colorful 12H eyeliner" data-note="In my makeup bag." style="--x:30.0%;--y:54.0%;--w:1.5%;--r:-35deg;--mx:12.8%;--my:58.2%;--mw:2.4%"><img src="images/about/mk-sephora-eyeliner.webp" alt="" width="33" height="520"><span class="tag">Sephora eyeliner</span></button>
  <button class="obj" data-title="ONE/SIZE Ultimate Blurring Setting Powder (mini)" data-note="In my makeup bag." style="--x:31.7%;--y:53.0%;--w:9.7%;--r:0deg;--mx:38.2%;--my:86.6%;--mw:16.0%"><img src="images/about/mk-onesize-powder.webp" alt="" width="477" height="520"><span class="tag">ONE/SIZE powder</span></button>
  <button class="obj" data-title="e.l.f. Halo Glow Beauty Wand (blush)" data-note="In my makeup bag." style="--x:52.0%;--y:33.8%;--w:4.6%;--r:-100deg;--mx:74.6%;--my:9.7%;--mw:7.5%"><img src="images/about/mk-elf-halo-glow.webp" alt="" width="112" height="520"><span class="tag">e.l.f. blush wand</span></button>
  <button class="obj" data-title="Kosas bronzer" data-note="In my makeup bag." style="--x:45.3%;--y:11.6%;--w:9.5%;--r:0deg;--mx:12.7%;--my:86.3%;--mw:15.6%"><img src="images/about/mk-kosas-compact.webp" alt="" width="520" height="519"><span class="tag">Kosas</span></button>
  <button class="obj" data-title="Maybelline Lash Sensational Sky High mascara" data-note="In my makeup bag." style="--x:64.5%;--y:12.6%;--w:3.7%;--r:64deg;--mx:37.9%;--my:30.3%;--mw:6.2%"><img src="images/about/mk-sky-high.webp" alt="" width="82" height="520"><span class="tag">Sky High mascara</span></button>
  <button class="obj" data-title="CoverGirl Outlast Lipstain" data-note="In my makeup bag." style="--x:56.8%;--y:57.7%;--w:1.8%;--r:78deg;--mx:75.1%;--my:33.5%;--mw:2.9%"><img src="images/about/mk-outlast-lipstain.webp" alt="" width="42" height="520"><span class="tag">CoverGirl lip stain</span></button>
  <button class="obj" data-title="Benefit Precisely, My Brow Wax" data-note="In my makeup bag." style="--x:78.4%;--y:40.3%;--w:2.9%;--r:-18deg;--mx:45.9%;--my:58.6%;--mw:4.7%"><img src="images/about/mk-brow-wax.webp" alt="" width="79" height="520"><span class="tag">Benefit brow wax</span></button>
  <button class="obj" data-title="Maybelline SuperStay Vinyl Ink" data-note="In my makeup bag." style="--x:82.9%;--y:9.6%;--w:4.5%;--r:12deg;--mx:84.0%;--my:59.7%;--mw:7.4%"><img src="images/about/mk-vinyl-ink.webp" alt="" width="124" height="520"><span class="tag">Maybelline Vinyl Ink</span></button>
  <button class="obj" data-title="Topicals Slick Salve lip balm" data-note="In my makeup bag." style="--x:70.4%;--y:60.8%;--w:4.5%;--r:-48deg;--mx:68.0%;--my:79.8%;--mw:7.3%"><img src="images/about/mk-topicals-slick-salve.webp" alt="" width="142" height="520"><span class="tag">Topicals Slick Salve</span></button>
  <button class="obj" data-title="e.l.f. lip oil" data-note="In my makeup bag." style="--x:13.6%;--y:70.2%;--w:4.5%;--r:18deg;--mx:8.0%;--my:39.6%;--mw:7.3%"><img src="images/about/lip-oil.webp" alt="" width="189" height="520"><span class="tag">e.l.f. lip oil</span></button>
  <button class="obj" data-title="e.l.f. Glow Reviver lip oil" data-note="In my makeup bag." style="--x:89.6%;--y:62.5%;--w:4.5%;--r:-24deg;--mx:23.2%;--my:58.2%;--mw:7.3%"><img src="images/about/mk-lip-oil-red.webp" alt="" width="189" height="520"><span class="tag">e.l.f. lip oil</span></button>
</div>

<dialog class="story-card" id="storyCard" aria-labelledby="storyCardTitle">
  <button class="story-x" type="button" aria-label="Close">✕</button>
  <div id="storyCardBody"></div>
</dialog>

<script src="assets/js/about.js?v={{ site.time | date: '%s' }}" defer></script>
