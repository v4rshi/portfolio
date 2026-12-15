---
layout: default
---

<section class="hero">
  <!-- My polaroid beside the greeting (computers only; hidden on phones). It links to About.
       --r is its tilt. -->
  <div class="hero-things" aria-hidden="true">
    <a href="about.html" tabindex="-1" style="--r:-5deg"><img src="images/about/varshi-instax.webp" alt="" width="571" height="900">
      <svg class="doodles" viewBox="0 0 220 300" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <g class="d d1" stroke="#9ACD32" stroke-width="3"><path d="M22 34v-18M13 25h18M16 18l12 14M28 18l-12 14"/></g>
        <g class="d d2" stroke="#7B85C7" stroke-width="3"><path d="M196 52l4-12M206 60l11-6M204 72l12 3"/></g>
        <g class="d d3" stroke="#E2725B" stroke-width="2.6"><path d="M203 216c-5-9-17-4-11 5l11 9 11-9c6-9-6-14-11-5z"/></g>
        <g class="d d4" stroke="#7B85C7" stroke-width="3"><path d="M24 252l-4 12M14 244l-11 6M16 232l-12-3"/></g>
        <g class="d d5" stroke="#1E2027" stroke-width="2.4"><path d="M214 292c-2-18-16-30-40-34"/><path d="M174 258l9-7M174 258l8 7"/></g>
      </svg>
      <span class="doodle-text">click me!</span></a>
  </div>
  <div>
    <div class="greet-row">
      <h1 class="greet type" data-type="hi! i'm varshi :)"><a href="about.html" aria-label="hi! i'm varshi :) About me"><span class="ghost" aria-hidden="true">hi! i'm varshi :)</span><span class="live" aria-hidden="true"><span class="typed">hi! i'm varshi :)</span><span class="caret"></span></span></a></h1>
      <a class="clickme" href="about.html" tabindex="-1" aria-hidden="true"><svg class="arrow" viewBox="0 0 64 44" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M60 10c-14-7-31-4-44 9-3 3-6 7-8 12"/><path d="M5 34l2-13M5 34l12-5"/></svg><img src="images/click_me.png" alt="" width="96" height="92"></a>
    </div>
    <p class="looking"><span>Open to data and product analytics roles</span><span class="sub">Based in SF · open to SF, NYC, Texas or remote</span></p>
    <div class="links">
      <a class="btn primary" href="resume.html">Resume</a>
      <a class="btn" href="https://www.linkedin.com/in/sriniv37/" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a class="btn" href="mailto:v4rshi@v4rshi.anonaddy.me">Email</a>
    </div>
  </div>
</section>

<p class="section-label" id="projects">Data analytics projects</p>

<div class="projects">
  <a class="project" href="seasons_eda.html">
    <video src="images/spotify_project/seasons_eda.mp4" poster="images/spotify_project/seasons_eda_poster.jpg" autoplay muted loop playsinline aria-label="Soundtrack of My Life"></video>
    <div class="body">
      <h3>Soundtrack of My Life</h3>
      <p>Nine years of Spotify playlist data, and what my seasons, genres and valence say about the life events behind them.</p>
      <div class="tags"><span class="tag">Python</span><span class="tag">EDA</span><span class="tag">t-SNE · K-Means</span><span class="tag">Plotly</span></div>
    </div>
  </a>

  <a class="project" href="sentiment_analysis.html">
    <video src="images/spotify_project/sentiment_analysis.mp4" poster="images/spotify_project/sentiment_analysis_poster.jpg" autoplay muted loop playsinline aria-label="Sentiment analysis on Spotify data"></video>
    <div class="body">
      <h3>Sentiment Analysis &amp; Mood Ring</h3>
      <p>LLM sentiment analysis on song lyrics, and a mood-based recommender you can try in the browser.</p>
      <div class="tags"><span class="tag">NLP</span><span class="tag">PyTorch</span><span class="tag">Recommender</span><span class="tag">HTML/CSS</span></div>
    </div>
  </a>
</div>

<p class="section-label" id="work">Client work</p>

<div class="projects">
  <a class="project" href="warehouse_simulation.html">
    <video src="images/warehouse/thumb.mp4" poster="images/warehouse/thumb_poster.jpg" autoplay muted loop playsinline aria-label="Fewer Miles, Same Warehouse"></video>
    <div class="body">
      <h3>Fewer Miles, Same Warehouse</h3>
      <p>Simulating how materials move through a factory warehouse, plus a toy simulation you can play with.</p>
      <div class="tags"><span class="tag">Python</span><span class="tag">SQL</span><span class="tag">Simulation</span><span class="tag">Stakeholder management</span></div>
    </div>
  </a>
</div>

<p class="section-label">Other things I'm up to</p>

<div class="projects">
  <a class="project" href="https://v4rshi.github.io/travel_guide/">
    <div class="thumb"><img src="images/travel_guide.gif" alt="Curated Worldwide" onerror="this.remove()"></div>
    <div class="body">
      <h3>Curated Worldwide</h3>
      <p>A living guide to the places and experiences I genuinely love, inspired by city guides written by people who care. It grows slowly, and it's for you to use.</p>
      <div class="tags"><span class="tag">Travel</span><span class="tag">Interactive map</span></div>
    </div>
  </a>

  <div class="project">
    <a class="cover" href="kaapi_klub.html" aria-label="Read about No Filter Kaapi Klub"></a>
    <div class="thumb"><video src="images/kaapi_klub.mp4" poster="images/kaapi_klub_poster.jpg" autoplay muted loop playsinline aria-label="No Filter Kaapi Klub"></video></div>
    <div class="body">
      <h3>No Filter Kaapi Klub</h3>
      <p>A home café I started in 2024, celebrating South Indian filter coffee (kaapi) and culture.</p>
      <div class="press">
        <span>As featured in</span>
        <a href="https://www.foodandwine.com/south-indian-filter-coffee-12022180" target="_blank" rel="noopener">Food &amp; Wine ↗</a>
        <a href="https://sf.eater.com/dining-out/209767/filter-coffeekaapi-indian-san-francisco-drinks" target="_blank" rel="noopener">Eater SF ↗</a>
      </div>
    </div>
  </div>
</div>
