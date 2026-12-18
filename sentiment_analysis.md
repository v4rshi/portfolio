---
title: Sentiment Analysis & Mood Ring
---

<header class="post-header">
  <p class="kicker">NLP · Recommender systems</p>
  <h1>Sentiment Analysis on Spotify Data and Recommendation System</h1>
  <p class="meta">Varshi Srinivas · 6 min read</p>
</header>

<dl class="tldr">
  <dt>The question</dt><dd>Can the emotion in my song lyrics power a mood-based recommender?</dd>
  <dt>What I did</dt><dd>Pulled lyrics for my Spotify history with the Genius API, cleaned them, labelled 28 emotions with a RoBERTa model from Hugging Face, then built a recommender that matches your mood and favours newer songs, plus an iPod you can actually use.</dd>
  <dt>What I found</dt><dd>It works end to end, but "Neutral" dominates because scraped lyrics are noisy. The biggest gains would come from cleaner lyrics and a lyric-specific model, not a fancier recommender.</dd>
</dl>

<div class="feature">
  <a class="cover" href="mood_ring.html" aria-label="Try the Mood Ring iPod"></a>
  <div class="feature-text">
    <p class="feature-kicker">Built from scratch · Try it</p>
    <h2>I built a working iPod for my recommender</h2>
    <p>V's Musical Mood Ring turns this project's recommendations into an iPod you can actually use. Spin the click wheel to pick a mood, press the centre button to see its songs, and play previews. I designed and coded the whole thing myself in plain HTML, CSS and JavaScript.</p>
    <div class="tags"><span class="tag">HTML</span><span class="tag">CSS</span><span class="tag">JavaScript</span><span class="tag">UX design</span></div>
    <a class="btn primary" href="mood_ring.html">Try the iPod →</a>
  </div>
  <img src="images/spotify_project/mood_ring_ipod.jpg" alt="The Mood Ring iPod showing a list of moods">
</div>


<p class="note">Code: <a href="https://github.com/v4rshi/varshisrinivas/blob/master/notebooks/lyrics_extraction.ipynb">lyrics extraction &amp; cleaning</a> · <a href="https://github.com/v4rshi/varshisrinivas/blob/master/notebooks/sentiment_analysis.ipynb">sentiment analysis</a> · <a href="https://github.com/v4rshi/varshisrinivas/blob/master/notebooks/recommender.ipynb">recommender</a>. Data: my Spotify history, April 2016 to August 2024.</p>

## How it works

<div style="text-align: center;">
    <img src="images/spotify_project/flowchart.png?raw=true" width="300" class="zoom" alt="Pipeline flowchart"/>
</div>

1. **Collect:** my playlist history from Spotify (via [Exportify](https://exportify.net/) and the [Spotify API](https://spotipy.readthedocs.io/en/2.24.0/)) and lyrics from the [Genius API](https://docs.genius.com/).
2. **Clean:** remove duplicate songs and strip the junk out of the lyrics.
3. **Analyse:** label each song's main emotion with a RoBERTa model.
4. **Recommend:** filter by mood and rank by recency and popularity.
5. **Use it:** pick a mood on the iPod and get songs.

## Getting and cleaning the lyrics
Matching songs to lyrics was the messiest part: the Genius API has rate limits (so I batched requests), some songs had no match or weren't in English, and some "lyrics" weren't lyrics at all. I cleaned them with regular expressions, for example turning `"[Verse 1] I'm walking on sunshine! (Yeah, yeah)"` into `"I'm walking on sunshine"`.

<div style="display: flex; justify-content: center;">
    <div style="margin-right: 10px; text-align: center;">
        <img src="images/spotify_project/lyrics_before.png?raw=true" width="300" class="zoom" alt="Lyrics before cleaning"/>
        <p>Before cleaning</p>
    </div>
    <div style="text-align: center;">
        <img src="images/spotify_project/lyrics_after.png?raw=true" width="300" class="zoom" alt="Lyrics after cleaning"/>
        <p>After cleaning</p>
    </div>
</div>

And two kinds of "lyrics" that had to be caught and thrown out:

<div style="display: flex; justify-content: center;">
    <div style="margin-right: 10px; text-align: center;">
        <img src="images/spotify_project/nonsense_1.png?raw=true" width="300" class="zoom" alt="Only track and artist names, no lyrics"/>
        <p>Just track and artist names</p>
    </div>
    <div style="text-align: center;">
        <img src="images/spotify_project/nonsense_2.png?raw=true" width="300" class="zoom" alt="A numbered list of tracks, no lyrics"/>
        <p>A numbered tracklist</p>
    </div>
</div>

```python
def clean_lyrics(lyrics):
    # Remove anything within square brackets (like [Chorus], [Verse])
    lyrics = re.sub(r'\[.*?\]', '', lyrics)
    # Remove phrases indicating contributors to the lyrics (case insensitive)
    lyrics = re.sub(r'\b\d+\s+contributor(?:s)?\b', '', lyrics, flags=re.IGNORECASE)
    # Remove the word 'translation'
    lyrics = re.sub(r'\btranslation\b', '', lyrics, flags=re.IGNORECASE)
    # Remove any non-ASCII characters (such as emojis or special symbols)
    lyrics = re.sub(r'[^\x00-\x7F]+', '', lyrics)
    # Remove empty lines from the lyrics
    lyrics = '\n'.join([line for line in lyrics.split('\n') if line.strip()])
    return lyrics.strip()  # Return the cleaned lyrics, stripped of extra spaces
```

## Reading the emotion in lyrics
I used [roberta-base-go_emotions](https://huggingface.co/SamLowe/roberta-base-go_emotions), which picks out 28 emotions (love, anger, fear, gratitude and more) instead of just positive, negative or neutral. It can only read 512 tokens at a time, and many songs are longer, so I used a **sliding window**:

- split the lyrics into overlapping 512-token chunks, each starting halfway through the last, so no line loses its context
- score each chunk with the model
- average the scores, and take the top emotion and its confidence

<div style="text-align: center;">
    <img src="images/spotify_project/sliding_window.png?raw=true" width="300" class="zoom" alt="How the sliding window overlaps"/>
</div>

```python
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification
import pandas as pd
from torch.nn.functional import softmax

# Load the tokenizer and model for emotion classification
tokenizer = AutoTokenizer.from_pretrained('SamLowe/roberta-base-go_emotions')
model = AutoModelForSequenceClassification.from_pretrained('SamLowe/roberta-base-go_emotions')
model.to('cuda' if torch.cuda.is_available() else 'cpu')

def sliding_window_sentiment_analysis(text, window_size=512, stride=256):
    # Tokenize and prepare input tensors
    inputs = tokenizer(text, return_tensors='pt', truncation=False)
    input_ids = inputs['input_ids'].squeeze()

    # Calculate number of sliding windows
    num_windows = max(1, (input_ids.size(0) - window_size) // stride + 1)
    all_logits = []

    # Process each sliding window
    for i in range(num_windows):
        window_input_ids = input_ids[i*stride:i*stride + window_size].unsqueeze(0)
        attention_mask = torch.ones_like(window_input_ids).to(model.device)

        with torch.no_grad():
            outputs = model(window_input_ids, attention_mask=attention_mask)
        all_logits.append(outputs.logits)

    # Average the logits and compute probabilities
    aggregated_logits = torch.mean(torch.stack(all_logits), dim=0)
    probs = softmax(aggregated_logits, dim=1)

    # Get predicted class and confidence score
    predicted_class = torch.argmax(probs).item()
    confidence = probs[0][predicted_class].item()

    return model.config.id2label[predicted_class], confidence

# Example usage
lyrics_list = df['Lyrics_Clean'].astype(str).tolist()
results = [{'label': sliding_window_sentiment_analysis(lyrics)[0], 
            'score': sliding_window_sentiment_analysis(lyrics)[1]} for lyrics in lyrics_list]

# Convert results to a DataFrame
lyrics_sentiment = pd.DataFrame(results)
print(lyrics_sentiment)

# Add sentiment results to the original DataFrame
df['Sentiment_Label'] = lyrics_sentiment['label']
df['Sentiment_Score'] = lyrics_sentiment['score']
```

### Results

<iframe src="images/spotify_project/sentiment_bar_chart.html" loading="lazy"></iframe>

"Neutral" dominates, which matches what I saw while cleaning: when Genius returned bad or partial lyrics, the model had little emotion to find. What I'd try next:

- **Better data:** tighter lyric matching and cleaning that doesn't strip emotional cues.
- **A better-fitting model:** fine-tune on labelled song lyrics, which are full of metaphor and irony that general models miss.
- **Smarter scoring:** take the strongest emotion across windows instead of averaging (averaging smooths out intense moments), raise the bar for non-neutral labels, or allow several emotions per song.

## The recommender
You pick a mood; it returns songs from my history with that emotion, ranked by a mix of popularity and how recently the song came out, so results stay fresh without dropping older favourites. It also normalises audio features like energy and danceability so they're comparable, and pulls title, artist, cover art and a preview from the Spotify API. (Inspired by [this post](https://medium.com/@obielinda/building-a-spotify-recommendation-system-d4b67018eac2).)

```python
# Calculate weighted popularity based on release date
def calculate_weighted_popularity(release_date):
    release_date = datetime.strptime(release_date, '%Y-%m-%d')
    time_span = datetime.now() - release_date
    weight = 1 / (time_span.days + 1)  # Newer songs get a higher score
    return weight
```

Newer songs score higher (`1 / (days since release + 1)`), but older ones still make the list.

## Making it usable: the Mood Ring iPod

I wanted people to be able to *use* the recommender, not just read about it, so I designed and built a front end for it from scratch. The current version is a working iPod.

- **Click wheel:** drag around the wheel to scroll, just like a real iPod. Under the hood it tracks the angle of your finger or cursor around the wheel's centre and moves one item for every 24° of rotation.
- **Every input works:** the wheel's Menu, ⏮, ⏭ and ⏯ buttons, the centre button, trackpad scrolling, arrow keys and Enter, and tapping a mood directly on the screen.
- **Two screens:** a scrollable mood list, and a "now playing" view with album art, song, artist, track count, a preview progress bar and a link to Spotify.
- **Handles missing data:** Spotify no longer provides previews for many songs, so when one isn't available the screen says so and points to Spotify instead of failing silently.
- **No frameworks:** plain HTML, CSS and JavaScript reading the recommender's output (`recommendations.json`), hosted on GitHub Pages and working on phone and desktop.

<p class="cta"><a class="btn primary" href="mood_ring.html">Try the Mood Ring iPod →</a></p>

#### Version 1: the carousel

My first version was a dropdown with a carousel of song cards. It worked, but it felt busy and generic, which is what pushed me to redesign it as an iPod.

<video class="demo" src="images/mood_ring_final.mp4" poster="images/mood_ring_final_poster.jpg" autoplay muted loop playsinline controls aria-label="The first version of the Mood Ring: a dropdown and carousel of song cards"></video>

---

## What I'd do next and what I learned
- **Next:** improve the lyrics data and model (above), tune the ranking, and keep refining the iPod.
- **Responsibly:** emotional listening data is personal, so privacy matters, and a mood recommender shouldn't trap people in one mood.
- **Learned:** NLP basics, PyTorch and Hugging Face models, and that the front end and UX matter as much as the model. I learned far more by building this than I would have from a course.

Spotify has since launched [AI playlists](https://newsroom.spotify.com/2024-04-07/spotify-premium-users-can-now-turn-any-idea-into-a-personalized-playlist-with-ai-playlist-in-beta/) from a prompt, which was exciting to see after building a tiny version of the idea myself.
