---
title: Soundtrack of My Life
---

<header class="post-header">
  <p class="kicker">Exploratory data analysis</p>
  <h1>Soundtrack of My Life: Unraveling My Spotify Saga Over The Last 9 Years</h1>
  <p class="meta">Varshi Srinivas · 5 min read</p>
</header>

<dl class="tldr">
  <dt>The question</dt><dd>Can eight years of my Spotify playlists show how my moods and life changed?</dd>
  <dt>What I did</dt><dd>Exported every song I added from April 2016 to August 2024 and analysed artists, genres, seasons, release years and Spotify's "valence" (musical positivity) in Python, plus t-SNE and K-means clustering.</dd>
  <dt>What I found</dt><dd>My music tracks my life: valence dips and spikes line up with big events, I add the most songs in hard times (2020, 2024), winter is my busiest season, and summer makes me nostalgic.</dd>
</dl>

<p class="note">Full code: <a href="https://github.com/v4rshi/varshisrinivas/blob/master/notebooks/seasons_eda.ipynb">Jupyter notebook</a>. Data from <a href="https://exportify.net/">Exportify</a>. It shows when I <em>added</em> songs, not how often I played them.</p>

## Why this project
These years cover college in Indiana, a pandemic, and married life in San Francisco. My playlists are basically emotional journals, so I wanted to see what they say about me, and whether I'm as predictable as I think.

---

## Findings and Visualizations
<p class="note">Tip: click any chart to enlarge it.</p>

### 1. Top artist of all time
I was fully expecting my top artist to be Charli XCX but it is actually... Future??? I did not see this in my Future.

<img src="images/spotify_project/top_20_artists.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

So when did I add all that Future? Mostly this year.

<img src="images/spotify_project/future_breakdown.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

Bingo: his 2024 albums *We Don’t Trust You* and *We Still Don’t Trust You* did it.

### 2. Seasonal artists
Spring is ["BRAT green"](https://www.cnn.com/2024/07/23/style/brat-summer-green-explained/index.html) with Charli XCX; winter is an eclectic mix of Disney, Britney Spears and BTS.

<img src="images/spotify_project/top_10_seasonal.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

### 3. How often I add songs
My adding became erratic after 2022 once I was working full time, with a spike in August 2024 during a stressful stretch.

<img src="images/spotify_project/monthly_adds_by_season.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

### 4. Songs added by season, over the years
I added the most songs in 2020 (the pandemic) and 2024 (job hunting): my two hardest years.

<img src="images/spotify_project/monthly_song_adds_by_season_linechart.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

### 5. Songs added per day, by season
Adjusting for season length, winter is my busiest season, probably thanks to long college breaks and bad weather.

<img src="images/spotify_project/normalized_graph_2.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

### 6. Seasonal music traits
My taste barely changes through the year: high energy and danceable.

<img src="images/spotify_project/other_trait_distribution.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

### 7. Comparing 2019–2020 with 2023–2024

- **2019 vs 2020:** before and during the pandemic
  <img src="images/spotify_project/attributes19.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>
  <img src="images/spotify_project/attributes20.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>
  
- **2023 vs 2024:** the year I got married, and the year I was job hunting in a tough market
  <img src="images/spotify_project/attributes23.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>
  <img src="images/spotify_project/attributes24.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

Despite the pandemic, 2020 was more upbeat (grad school acceptance!), while 2024 dipped on almost every trait except tempo.

---
### 8. Valence over time
My first try, with a monthly moving average, was too messy to read. (The gap is when I briefly used Apple Music. We don't talk about it.)
<img src="images/spotify_project/valence_messy.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

So I plotted average monthly valence instead, and marked big life events on it:
<img src="images/spotify_project/valence_life_event.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>
- **Drops** line up with a terrible birthday, a huge fight and losing a loved one.
- **Spikes** line up with reconciling with a friend and getting married.

My music really does mirror my mood, which is what led to the [sentiment analysis project](sentiment_analysis.html).

### 9. Top genres by season
Surprise: "modern rock" shows up in my winter playlists.

<iframe src="images/spotify_project/top_10_genres_by_season.html" loading="lazy"></iframe>

Which winters? Mostly early ones:

<iframe src="images/spotify_project/rock_winter.html" loading="lazy"></iframe>

By 2023 it appeared just once (talk about rock bottom). Across my top 20 genres:

<img src="images/spotify_project/top_genres_by_season_barplot.png" width="1000" class="zoom" alt="Zoomable Image"/>

Pop leads, then EDM and dance pop (especially in winter), while rap and hip hop peak in summer. My top 5 genres by season, year by year:
<iframe src="images/spotify_project/top5genre_chart.html" loading="lazy"></iframe>
Pop and rap are constants; summer 2017 was my most varied; since 2022 my mix has settled down.

### 10. Nostalgia vs. new music
How old were songs when I added them? (A [boxplot](https://www.simplypsychology.org/boxplots.html) shows the spread.)

<img src="images/spotify_project/currentn_v_nostalgic_boxplot.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

Most songs are under 10 years old, but **summer makes me nostalgic** and **autumn is for new releases**, with the occasional 60-year-old classic. Year by year:
<img src="images/spotify_project/boxplot_years.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

The nostalgic streak holds, except spring 2023 and part of winter 2024.

### 11. Genre Pareto analysis
Nearly half my songs come from just 30 of 1,412 genres: a strong pattern a recommender could use. (Chart shows the top 100.)

<img src="images/spotify_project/pareto_zoom.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

### 12. Clustering songs by sound
I grouped songs by audio features with [K-means](https://medium.com/@amit25173/k-means-clustering-for-dummies-a-beginners-guide-399fb8c427fd) (four clusters, chosen with the [elbow method](https://www.analyticsvidhya.com/blog/2021/01/in-depth-intuition-of-k-means-clustering-algorithm-in-machine-learning/)) and mapped them in 2D with [t-SNE](https://towardsdatascience.com/t-sne-clearly-explained-d84c537f53a).

<iframe src="images/spotify_project/tsne_clustering.html" loading="lazy"></iframe>

- **Cluster 0:** mid energy, very danceable, lots of talking (rap-leaning)
- **Cluster 1:** highest energy and positivity: upbeat dance pop, and my most popular songs
- **Cluster 2:** lowest energy, most acoustic and instrumental
- **Cluster 3:** high energy, longest and least mainstream tracks

The clusters overlap, as you'd expect when genres blend, and energy is what separates them most.

And by season:

<iframe src="images/spotify_project/cluster_distribution_by_season.html" loading="lazy"></iframe>

Upbeat dance pop (cluster 1) dominates all year and peaks in winter; the long, less mainstream tracks (cluster 3) are a winter and autumn thing.

### 13. Playlist length by season
Winter playlists are the looongest, especially in 2020.

<img src="images/spotify_project/total_duration_season.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

<img src="images/spotify_project/duration_over_years.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>

### 14. Song-title word clouds by season
A first look at the words behind the mood, before analysing full lyrics:

<div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px;">
    <img src="images/spotify_project/winter_wordcloud.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>
    <img src="images/spotify_project/spring_wordcloud.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>
    <img src="images/spotify_project/summer_wordcloud.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>
    <img src="images/spotify_project/autumn_wordcloud.png?raw=true" width="1000" class="zoom" alt="Zoomable Image"/>
</div>

Winter is "love", "home" and "Christmas"; spring is "new" and "feel"; summer is "party" and "life"; autumn is "heart" and "back".

---

## So what?
Music can be a surprisingly honest mood tracker, which opens doors for mood-aware playlists and wellbeing tools, as long as emotional data is handled with real care for privacy. Next, I analysed the lyrics themselves: see [Sentiment Analysis & Mood Ring](sentiment_analysis.html).

Thanks for reading! Feedback is always welcome at [v4rshi@v4rshi.anonaddy.me](mailto:v4rshi@v4rshi.anonaddy.me).
