---
layout: default
---

<section class="hero">
  <!-- My polaroid beside the greeting (computers only; hidden on phones). It links to About.
       --r is its tilt. -->
  <div class="hero-things" aria-hidden="true">
    <a href="about.html" tabindex="-1" style="--r:-5deg"><img src="images/about/varshi-instax.webp" alt="" width="571" height="900"></a>
  </div>
  <div>
    <div class="greet-row">
      <h1 class="greet type" data-type="hi! i'm varshi :)"><a href="about.html" aria-label="hi! i'm varshi :) About me"><span class="ghost" aria-hidden="true">hi! i'm varshi :)</span><span class="live" aria-hidden="true"><span class="typed">hi! i'm varshi :)</span><span class="caret"></span></span></a></h1>
      <a class="clickme" href="about.html" tabindex="-1" aria-hidden="true"><svg class="arrow" viewBox="0 0 64 44" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M60 10c-14-7-31-4-44 9-3 3-6 7-8 12"/><path d="M5 34l2-13M5 34l12-5"/></svg><img src="images/click_me.png" alt="" width="96" height="92"></a>
    </div>
    <p class="looking"><strong>Looking for:</strong> product-focused data and analytics roles.</p>
    <div class="links">
      <a class="btn primary" href="resume.html">Resume</a>
      <a class="btn" href="https://www.linkedin.com/in/sriniv37/" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a class="btn" href="mailto:v4rshi@v4rshi.anonaddy.me">Email</a>
    </div>
  </div>
</section>

<p class="section-label" id="work">Client work</p>

<div class="projects">
  <a class="project wide" href="warehouse_simulation.html">
    <img src="images/warehouse/thumb.webp" alt="Two toy warehouses: one with busy products scattered, one with them stored near the doors" width="851" height="315">
    <div class="body">
      <h3>Fewer Miles, Same Warehouse</h3>
      <p>How I helped a Fortune 500 manufacturer find a $2.2M a year inefficiency by simulating how materials move through its warehouse. Includes a toy simulation you can play with.</p>
      <div class="tags"><span class="tag">Python</span><span class="tag">SQL</span><span class="tag">Simulation</span><span class="tag">Stakeholder management</span></div>
    </div>
  </a>
</div>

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
