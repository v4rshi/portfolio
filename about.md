---
title: About me
---

<header class="post-header about-header">
  <p class="kicker">About me</p>
  <h1 class="about-hello"><a href="https://open.spotify.com/track/54NKQs61TmuhHAqnhrHXa7?si=9fcc554ebad14755" target="_blank" rel="noopener" title="Play on Spotify">hi, it's me back again</a></h1>
  <p class="meta">Data, product, food, fashion and all things creative</p>
</header>

<p class="table-hint">Click anything to get to know me.</p>

<!-- THE TILES. Each tile opens the story with the matching id below (data-story="work" opens id="story-work").
     Tile size: t-2x3 = 2 wide, 3 tall; t-2x2; t-2x1; t-1x2; no class = 1 x 1. --r is the little tilt.
     Tiles with data-bag stay hidden until you click their bag; edit data-title / data-note to change the card text. -->
<div class="tiles" id="tabletop">
  <button class="obj t-2x3" data-story="fashion" style="--r:-3deg"><img src="images/about/hoodie.webp" alt="" width="665" height="900"><span class="tag">fashion</span></button>
  <button class="obj t-2x2" data-story="work" style="--r:-4deg"><img src="images/about/macbook.webp" alt="" width="900" height="641"><span class="tag">what I do</span></button>
  <button class="obj t-2x2" data-story="kitchen" style="--r:6deg"><img src="images/about/le-creuset-flat.webp" alt="" width="900" height="697"><span class="tag">kitchen</span></button>
  <button class="obj" data-story="kaapi" style="--r:0deg"><img src="images/about/davara.webp" alt="" width="520" height="496"><span class="tag">kaapi klub</span></button>
  <button class="obj" data-story="photos" style="--r:-6deg"><img src="images/about/camera-flat.webp" alt="" width="520" height="283"><span class="tag">photos</span></button>
  <button class="obj t-2x1" data-story="art" style="--r:-2deg"><img src="images/about/folio-flat.webp" alt="" width="900" height="651"><span class="tag">art</span></button>
  <button class="obj t-1x2" data-story="writing" style="--r:5deg"><img src="images/about/journal.webp" alt="" width="613" height="900"><span class="tag">writing</span></button>
  <button class="obj t-2x2 bag" data-bag-toggle="handbag" data-story="handbag" style="--r:-5deg"><img src="images/about/handbag.webp" alt="" width="734" height="900"><span class="tag">what's in my bag</span></button>
  <button class="obj spill" data-bag="handbag" data-title="Diptyque Olène" data-note="Always in my bag." style="--r:8deg"><img src="images/about/perfume.webp" alt="" width="307" height="520"><span class="tag">perfume</span></button>
  <button class="obj spill" data-bag="handbag" data-title="AirPods" data-note="Always in my bag." style="--r:-8deg"><img src="images/about/airpods.webp" alt="" width="390" height="520"><span class="tag">AirPods</span></button>
  <button class="obj spill" data-bag="handbag" data-title="Noshinku bergamot sanitizer" data-note="Always in my bag." style="--r:6deg"><img src="images/about/sanitizer.webp" alt="" width="341" height="520"><span class="tag">sanitizer</span></button>
  <button class="obj spill" data-bag="handbag" data-title="Nonfiction Gaiac Flower hand cream" data-note="Always in my bag." style="--r:-35deg"><img src="images/about/hand-cream.webp" alt="" width="174" height="520"><span class="tag">hand cream</span></button>
  <button class="obj spill" data-bag="handbag" data-title="Eadem" data-note="Always in my bag." style="--r:30deg"><img src="images/about/eadem.webp" alt="" width="118" height="520"><span class="tag">Eadem</span></button>
  <button class="obj t-2x1" data-story="travel" style="--r:-4deg"><img src="images/about/boarding-pass-flat.webp" alt="" width="520" height="211"><span class="tag">travel</span></button>
  <button class="obj" data-story="listening" style="--r:-7deg"><img src="images/about/ipod.webp" alt="" width="220" height="520"><span class="tag">music</span></button>
  <button class="obj" data-story="reading" style="--r:8deg"><img src="images/about/library-card.webp" alt="" width="332" height="520"><span class="tag">reading</span></button>
  <button class="obj t-2x1 bag" data-bag-toggle="makeup" data-story="makeup" style="--r:3deg"><img src="images/about/makeup-bag-flat.webp" alt="" width="520" height="294"><span class="tag">makeup bag</span></button>
  <button class="obj spill" data-bag="makeup" data-title="Too Faced Born This Way concealer" data-note="In my makeup bag." style="--r:-12deg"><img src="images/about/concealer.webp" alt="" width="158" height="520"><span class="tag">concealer</span></button>
  <button class="obj spill" data-bag="makeup" data-title="e.l.f. lip oil" data-note="In my makeup bag." style="--r:14deg"><img src="images/about/lip-oil.webp" alt="" width="189" height="520"><span class="tag">lip oil</span></button>
</div>

<!-- THE STORIES. Hidden on the page; clicking an object on the table shows its section in a card.
     Edit the words here: replace any "Coming soon" line when you're ready. -->
<section class="short-version" id="short-version" hidden>

  <section class="story" id="story-intro">
    <h3>A little about me</h3>
    <p>I'm most interested in where data meets food, fashion and all things creative, and I like building things I'd actually use, like my <a href="https://v4rshi.github.io/travel_guide/" target="_blank" rel="noopener">travel guide</a>. Away from the laptop I'm <a href="https://www.instagram.com/cafemonkii/" target="_blank" rel="noopener">experimenting in the kitchen</a>, and I built <a href="https://www.instagram.com/no.filter.kaapi.klub" target="_blank" rel="noopener">No Filter Kaapi Klub</a>, a community around my love of coffee and my South Indian culture.</p>
  </section>

  <section class="story" id="story-work">
    <h3>What I do</h3>
    <p>I'm a data professional drawn to product, with most of my experience in retail analytics, from asset protection to marketing.</p>
    <p class="story-links"><a class="btn" href="./#projects">See my projects</a> <a class="btn" href="https://drive.google.com/file/d/1aEIsk6zhlVCYyd0n1k4lEcuNgkFKHmJc/view?usp=sharing" target="_blank" rel="noopener">Resume ↗</a> <a class="btn" href="https://github.com/v4rshi" target="_blank" rel="noopener">GitHub ↗</a> <a class="btn" href="https://www.linkedin.com/in/sriniv37/" target="_blank" rel="noopener">LinkedIn ↗</a></p>
  </section>

  <section class="story" id="story-listening">
    <h3>What I'm listening to</h3>
    <p>Yes, I actually owned this red iPod. I also turned my own Spotify listening into a data project: a mood ring that reads the feeling in the songs I play.</p>
    <p><em>Coming soon: a playlist about me.</em></p>
    <p class="story-links"><a class="btn" href="mood_ring.html">Try the mood ring</a> <a class="btn" href="sentiment_analysis.html">How I built it</a></p>
  </section>

  <section class="story" id="story-photos">
    <h3>Photos</h3>
    <p>My Camp Snap camera goes everywhere with me.</p>
    <p><em>Coming soon: photos I've taken with it.</em></p>
  </section>

  <section class="story" id="story-travel">
    <h3>Travel</h3>
    <p>Always ready for the next trip.</p>
    <p class="story-links"><a class="btn" href="https://v4rshi.github.io/travel_guide/" target="_blank" rel="noopener">My travel guide ↗</a></p>
  </section>

  <section class="story" id="story-reading">
    <h3>Reading</h3>
    <p>My San Francisco Public Library card.</p>
    <p><em>Coming soon: what I'm reading right now, and what I'd recommend.</em></p>
  </section>

  <section class="story" id="story-writing">
    <h3>Writing</h3>
    <p><em>Coming soon: what I write about, and where to read it.</em></p>
  </section>

  <section class="story" id="story-art">
    <h3>Art</h3>
    <p><em>Coming soon: what I make, and a few pieces to look at.</em></p>
  </section>

  <section class="story" id="story-fashion">
    <h3>Fashion</h3>
    <p><em>Coming soon: my style, and the pieces I wear on repeat.</em></p>
  </section>

  <section class="story" id="story-handbag">
    <h3>What's in my bag</h3>
    <p>The things that go everywhere with me.</p>
    <ul class="bag-items">
      <li><img src="images/about/perfume.webp" alt="" width="307" height="520" loading="lazy"><span><b>Diptyque Olène</b></span></li>
      <li><img src="images/about/eadem.webp" alt="" width="118" height="520" loading="lazy"><span><b>Eadem</b></span></li>
      <li><img src="images/about/hand-cream.webp" alt="" width="174" height="520" loading="lazy"><span><b>Nonfiction Gaiac Flower hand cream</b></span></li>
      <li><img src="images/about/sanitizer.webp" alt="" width="341" height="520" loading="lazy"><span><b>Noshinku bergamot sanitizer</b></span></li>
      <li><img src="images/about/airpods.webp" alt="" width="390" height="520" loading="lazy"><span><b>AirPods</b></span></li>
    </ul>
  </section>

  <section class="story" id="story-makeup">
    <h3>In my makeup bag</h3>
    <ul class="bag-items">
      <li><img src="images/about/concealer.webp" alt="" width="158" height="520" loading="lazy"><span><b>Too Faced Born This Way concealer</b></span></li>
      <li><img src="images/about/lip-oil.webp" alt="" width="189" height="520" loading="lazy"><span><b>e.l.f. lip oil</b></span></li>
    </ul>
  </section>

  <section class="story" id="story-kaapi">
    <h3>No Filter Kaapi Klub</h3>
    <p>I started No Filter Kaapi Klub, a community built around my love of coffee and my South Indian culture.</p>
    <p class="story-links"><a class="btn" href="kaapi_klub.html">Read the story</a> <a class="btn" href="https://www.instagram.com/no.filter.kaapi.klub" target="_blank" rel="noopener">Instagram ↗</a></p>
  </section>

  <section class="story" id="story-kitchen">
    <h3>Kitchen</h3>
    <p>Away from the laptop, I'm experimenting in the kitchen.</p>
    <p class="story-links"><a class="btn" href="https://www.instagram.com/cafemonkii/" target="_blank" rel="noopener">@cafemonkii ↗</a></p>
  </section>

  <section class="story" id="story-hi">
    <h3>Say hi</h3>
    <p>Find me on <a href="https://www.linkedin.com/in/sriniv37/" target="_blank" rel="noopener">LinkedIn</a> or <a href="https://github.com/v4rshi" target="_blank" rel="noopener">GitHub</a>, or <a href="mailto:battler_haft_0h@icloud.com">send me an email</a>.</p>
  </section>
</section>

<dialog class="story-card" id="storyCard" aria-labelledby="storyCardTitle">
  <button class="story-x" type="button" aria-label="Close">✕</button>
  <div id="storyCardBody"></div>
</dialog>

<script src="assets/js/about.js" defer></script>
