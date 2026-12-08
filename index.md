---
layout: default
---

<section class="hero">
  <!-- A few things from my About page, scattered around the greeting. Each one links to About.
       --l/--t/--rt place it (from the left, top or right), --w is its width, --r its tilt. -->
  <div class="hero-things" aria-hidden="true">
    <a href="about.html" tabindex="-1" style="--l:5%;--t:8%;--w:140px;--r:-7deg"><img src="images/about/macbook.webp" alt="" width="900" height="641"></a>
    <a href="about.html" tabindex="-1" style="--l:21%;--t:40%;--w:76px;--r:6deg"><img src="images/about/davara.webp" alt="" width="520" height="496"></a>
    <a href="about.html" tabindex="-1" style="--l:7%;--t:62%;--w:104px;--r:9deg"><img src="images/about/camera-flat.webp" alt="" width="520" height="283"></a>
    <a href="about.html" tabindex="-1" style="--rt:5%;--t:6%;--w:124px;--r:7deg"><img src="images/about/le-creuset-flat.webp" alt="" width="900" height="697"></a>
    <a href="about.html" tabindex="-1" style="--rt:21%;--t:36%;--w:64px;--r:-7deg"><img src="images/about/varshi-instax.webp" alt="" width="571" height="900"></a>
    <a href="about.html" tabindex="-1" style="--rt:8%;--t:58%;--w:40px;--r:11deg"><img src="images/about/ipod.webp" alt="" width="220" height="520"></a>
  </div>
  <div>
    <div class="greet-row">
      <h1 class="greet type" data-type="hi! i'm varshi :)"><a href="about.html" aria-label="hi! i'm varshi :) About me"><span class="ghost" aria-hidden="true">hi! i'm varshi :)</span><span class="live" aria-hidden="true"><span class="typed">hi! i'm varshi :)</span><span class="caret"></span></span></a></h1>
      <a class="clickme" href="about.html" tabindex="-1" aria-hidden="true"><svg class="arrow" viewBox="0 0 64 44" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M60 10c-14-7-31-4-44 9-3 3-6 7-8 12"/><path d="M5 34l2-13M5 34l12-5"/></svg><img src="images/click_me.png" alt="" width="96" height="92"></a>
    </div>
    <p class="looking"><strong>Looking for:</strong> product-focused data and analytics roles.</p>
    <div class="links">
      <a class="btn primary" href="https://drive.google.com/file/d/1aEIsk6zhlVCYyd0n1k4lEcuNgkFKHmJc/view?usp=sharing" target="_blank" rel="noopener">Resume ↗</a>
      <a class="btn" href="https://www.linkedin.com/in/sriniv37/" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a class="btn" href="mailto:battler_haft_0h@icloud.com">Email</a>
    </div>
  </div>
</section>

<p class="section-label" id="projects">Data analytics projects</p>

<div class="projects">
  <a class="project" href="seasons_eda.html">
    <img src="images/spotify_project/seasons_eda.gif" alt="Soundtrack of Seasons">
    <div class="body">
      <h3>Soundtrack of My Life</h3>
      <p>Nine years of Spotify playlist data, and what my seasons, genres and valence say about the life events behind them.</p>
      <div class="tags"><span class="tag">Python</span><span class="tag">EDA</span><span class="tag">t-SNE · K-Means</span><span class="tag">Plotly</span></div>
    </div>
  </a>

  <a class="project" href="sentiment_analysis.html">
    <img src="images/spotify_project/sentiment_analysis.gif" alt="Sentiment analysis on Spotify data">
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
    <div class="thumb"><img src="images/travel_guide.jpg" alt="Travel guide" onerror="this.remove()"></div>
    <div class="body">
      <h3>Travel Guide</h3>
      <p>My map of favourite eats, coffee, shops and things to do in the cities I've explored.</p>
      <div class="tags"><span class="tag">Travel</span><span class="tag">Interactive map</span></div>
    </div>
  </a>

  <div class="project">
    <a class="cover" href="kaapi_klub.html" aria-label="Read about No Filter Kaapi Klub"></a>
    <div class="thumb"><img src="images/kaapi_klub_logo.jpg" alt="No Filter Kaapi Klub logo" onerror="this.remove()"></div>
    <div class="body">
      <h3>No Filter Kaapi Klub</h3>
      <p>A home café I started in 2025, celebrating South Indian filter coffee (kaapi) and culture.</p>
      <div class="press">
        <span>As featured in</span>
        <a href="https://www.foodandwine.com/south-indian-filter-coffee-12022180" target="_blank" rel="noopener">Food &amp; Wine ↗</a>
        <a href="https://sf.eater.com/dining-out/209767/filter-coffeekaapi-indian-san-francisco-drinks" target="_blank" rel="noopener">Eater SF ↗</a>
      </div>
    </div>
  </div>
</div>
