# Jogeumssik (조금씩) — a little Korean every day

**[Start practicing](https://seanicho.github.io/korean-practice-app/)**

Practice standard (Seoul) Korean through 26 everyday scenes, with explanations in English. Made for adult beginners.

1. Listen to a short Korean dialogue and check the meaning. Play line by line, slow it down, repeat three times, and show or hide the English and the romanization.
2. Open “Grammar & usage notes” under any line for speech levels (반말 · 해요체 · 합니다체), similar phrases, replies and more examples.
3. Write your own version and compare it with a sample answer.
4. Say it out loud, and optionally record yourself (up to 60 seconds) to compare.
5. Star phrases to collect them in your phrasebook, then recall them from the English.

Romanization follows the official Revised Romanization of Korean, word by word, with the main sound changes applied (for example 감사합니다 → *gamsahamnida*). It is a bridge while you learn Hangul, so you can turn it off at any time.

## Bible reading

Read 2–4 verses a day aloud, learn one grammar point, and practice two phrases each for daily life and for church life, then write a sentence or two. Every word of each verse has a note, and verbs show their dictionary form and common forms.

Published Korean Bible translations need the publisher's permission to reprint, so the Korean text is this app's **own plain modern study translation**, written in polite 해요체 so it matches everyday speech. The English is also the app's own. Each mini-lesson links to the full chapter in a published translation (새번역) on an external site.

## Audio and your data

Dialogues, samples and Bible readings play MP3s generated ahead of time with [Supertonic](https://github.com/supertone-inc/supertonic), an open text-to-speech model (code MIT, model weights under the OpenRAIL-M license). You can choose between three voices in Settings. No account or online speech service is needed to play them. This is AI-generated speech, not a native speaker recording, and it has not been checked line by line by a native speaker.

Sentences you write yourself are read with your **device's Korean voice** (ko-KR), if your device has one.

Progress, writing and saved phrases stay in your browser's local storage. Export a JSON backup in Settings before switching devices or clearing browser data. Recordings never leave your device and disappear when you reload.

## Development

A static HTML, CSS and JavaScript app with no build step. See [ARCHITECTURE.md](ARCHITECTURE.md) (Korean) for the code structure and how to add lessons.

### Run locally

With Docker Desktop running:

```sh
docker compose up --build -d --wait
open http://localhost:8081
docker compose down
```

Source files are mounted read-only, so edits show up on reload. `localhost` counts as a secure origin, so microphone recording works.

### Tests

```sh
node scripts/test-data.cjs
```

Browser tests need Playwright and Chrome. Install `playwright-core` in a scratch folder (not in this repo), then:

```sh
PLAYWRIGHT_MODULE=/path/to/node_modules/playwright-core \
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
node scripts/test-app.cjs
```

### Regenerating audio

Requires Python 3.12, [uv](https://docs.astral.sh/uv/), ffmpeg and Node:

```sh
uv venv -p 3.12 .venv-tts && uv pip install -p .venv-tts supertonic soundfile
.venv-tts/bin/python scripts/generate-lesson-audio.py
```

Only new or changed sentences are synthesized; existing MP3s are reused. The model downloads to `.cache/` (git-ignored) on first run.

### Deployment

GitHub Pages serves the `main` branch root. Pushing to `main` updates the site.
