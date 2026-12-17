"""Generate reusable MP3s for every authored Korean sentence with each lesson voice (Supertonic TTS).

Setup (once):  uv venv -p 3.12 .venv-tts && uv pip install -p .venv-tts supertonic soundfile
Run:           .venv-tts/bin/python scripts/generate-lesson-audio.py
Needs ffmpeg and node. Existing MP3s are reused (file name = voice + SHA-256 of the text), so only new
or changed sentences are synthesized. Writes audio/lessons/*.mp3 and audio/catalog.js.
"""
import hashlib, json, os, re, subprocess, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
os.environ.setdefault('HF_HOME', str(ROOT / '.cache/huggingface'))
os.environ.setdefault('HF_HUB_DISABLE_TELEMETRY', '1')
import numpy as np
import soundfile as sf
from supertonic import TTS

def load(file, name):
    code = f"global.window={{}};require('./{file}');process.stdout.write(JSON.stringify(window.{name}));"
    return json.loads(subprocess.check_output(['node', '-e', code], cwd=ROOT))

lessons = load('lessons.js', 'LESSONS')
bible = load('bible.js', 'BIBLE')
# Fixed sentences used by app.js (QUOTE and VOICE_TEST)
FIXED = ['천 리 길도 한 걸음부터.', '안녕하세요. 저는 한국어를 배우고 있어요.']
lesson_texts = [t for l in lessons for t in [*[line[1] for line in l['lines']], l['sample']]]
# Bible: verses, word-by-word gloss, words, talk lines (+ alternatives and reply), writing sample
bible_texts = [t for u in bible['units'] for l in u.get('lessons', []) if l['ready'] for t in [
    *[v['ko'] for v in l['verses']], *[g[0] for v in l['verses'] for g in v.get('gloss', [])],
    *[w[0] for w in l['words']], *[x['ko'] for x in l['talk']], *[m[0] for x in l['talk'] for m in x['more']],
    *[x['reply'][0] for x in l['talk']], l['write']['sample']]]
texts = list(dict.fromkeys(lesson_texts + FIXED + bible_texts))

# Supertonic built-in styles. Labels are shown in Settings; the first one is the default voice.
VOICES = {'F1': 'Female voice 1', 'M1': 'Male voice 1', 'F2': 'Female voice 2'}
out = ROOT / 'audio/lessons'
out.mkdir(parents=True, exist_ok=True)
tts = TTS(model='supertonic-3', intra_op_num_threads=4)
styles = {v: tts.get_voice_style(v) for v in VOICES}
SR = tts.sample_rate

def check(samples, text):
    """Reject silent, truncated or runaway clips: duration must be plausible for the syllable count."""
    syllables = max(1, len(re.findall(r'[가-힣]', text)))
    seconds = len(samples) / SR
    if not np.isfinite(samples).all() or np.max(np.abs(samples)) < 0.01:
        raise RuntimeError(f'silent clip: {text}')
    per = seconds / syllables
    if not (0.07 <= per <= 0.6 or (syllables <= 2 and seconds <= 2.5)):
        raise RuntimeError(f'implausible duration {seconds:.2f}s for {syllables} syllables: {text}')
    return seconds

catalog = {'version': 1, 'engine': 'Supertonic 3', 'language': 'ko', 'voices': VOICES, 'entries': {}}
made = 0
for i, text in enumerate(texts):
    key = hashlib.sha256(text.encode()).hexdigest()[:16]
    catalog['entries'][text] = {'files': {}}
    for voice in VOICES:
        filename = f'{voice}-{key}.mp3'
        target = out / filename
        if not target.exists():
            wav, dur = tts.synthesize(text, styles[voice], lang='ko', total_steps=10, speed=1.0)
            samples = np.asarray(wav).reshape(-1)[:int(float(np.asarray(dur).reshape(-1)[0]) * SR)]
            check(samples, text)
            with tempfile.TemporaryDirectory() as tmp:
                src = Path(tmp) / 'source.wav'
                sf.write(src, samples, SR)
                subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(src), '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '96k', str(target)], check=True)
            made += 1
        catalog['entries'][text]['files'][voice] = f'audio/lessons/{filename}'
    print(f'{i + 1}/{len(texts)}: {text}', flush=True)

(ROOT / 'audio/catalog.js').write_text('window.LESSON_AUDIO = ' + json.dumps(catalog, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(f'Done: {len(texts)} texts × {len(VOICES)} voices, {made} new files', flush=True)
