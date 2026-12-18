---
layout: default
---

<section class="hero">
  <!-- My polaroid beside the greeting (computers only; hidden on phones). It links to About.
       --r is its tilt. -->
  <div class="hero-things" aria-hidden="true">
    <a href="about.html" tabindex="-1" style="--r:-5deg"><img src="images/about/varshi-instax.webp" alt="" width="571" height="900">
      <svg class="doodles" viewBox="0 0 220 300" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <g class="d d1" stroke="#9ACD32" stroke-width="3"><path d="M204 286v-18M195 277h18M198 270l12 14M210 270l-12 14"/></g>
        <g class="d d2" stroke="#7B85C7" stroke-width="3"><path d="M196 52l4-12M206 60l11-6M204 72l12 3"/></g>
        <g class="d d3" stroke="#E2725B" stroke-width="2.6"><path d="M203 216c-5-9-17-4-11 5l11 9 11-9c6-9-6-14-11-5z"/></g>
        <g class="d d4" stroke="#7B85C7" stroke-width="3"><path d="M24 252l-4 12M14 244l-11 6M16 232l-12-3"/></g>
        <g class="d d6" stroke="#E0A800" stroke-width="2" fill="#FFD84D"><g transform="translate(80 13) scale(1.45) translate(-80 -13)"><path d="M80.0 4.0L82.4 9.8L88.6 10.2L83.8 14.2L85.3 20.3L80.0 17.0L74.7 20.3L76.2 14.2L71.4 10.2L77.6 9.8Z"/></g></g>
        <g class="d d7" stroke="#7B85C7" stroke-width="1.8" fill="#E4E7F7"><g transform="translate(14 83) scale(1.5) translate(-14 -83)"><path d="M14 80c-6-8-14-6-12 0s8 4 12 0zM14 80c6-8 14-6 12 0s-8 4-12 0zM14 83c-5 2-9 8-5 9s5-3 5-9zM14 83c5 2 9 8 5 9s-5-3-5-9z"/><path d="M14 76v14M14 76l-3-5M14 76l3-5" fill="none"/></g></g>
        <g class="d d8" stroke="#E0A800" stroke-width="1.6" fill="#FFD84D"><path d="M18.0 111.0L19.8 115.5L24.7 115.8L20.9 119.0L22.1 123.7L18.0 121.1L13.9 123.7L15.1 119.0L11.3 115.8L16.2 115.5Z"/></g>
        <g class="d d9" stroke="#E0A800" stroke-width="1.6" fill="#FFD84D"><path d="M206.0 182.0L207.6 185.9L211.7 186.1L208.5 188.8L209.5 192.9L206.0 190.6L202.5 192.9L203.5 188.8L200.3 186.1L204.4 185.9Z"/></g>
        <g class="always" stroke="#1E2027" stroke-width="2.2"><path d="M10 30c12 0 22 6 28 16"/><path d="M38 46l-1-10M38 46l-9-4"/></g>
      </svg>
      <span class="doodle-text">click me!</span></a>
  </div>
  <div>
    <div class="greet-row">
      <h1 class="greet type" data-type="hi! i'm varshi :)" aria-label="hi! i'm varshi :)"><span class="ghost" aria-hidden="true">hi! i'm varshi :)</span><span class="live" aria-hidden="true"><span class="typed">hi! i'm varshi :)</span><span class="caret"></span></span></h1>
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
  <a class="project" href="production_scheduler.html">
    <video src="images/scheduler_thumb.mp4" poster="images/scheduler_thumb_poster.jpg" autoplay muted loop playsinline aria-label="Who Goes First?"></video>
    <div class="body">
      <h3>Who Goes First?</h3>
      <p>An optimization model that schedules a circuit-board factory, plus a toy scheduler you can play with.</p>
      <div class="tags"><span class="tag">Python</span><span class="tag">Pyomo</span><span class="tag">Optimization</span><span class="tag">Data pipelines</span></div>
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
