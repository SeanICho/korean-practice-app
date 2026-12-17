# 아키텍처

새 기능을 추가할 때 코드 전체를 다시 읽지 않아도 되도록 앱 구조, 데이터 형식, 확장 방법, 주의할 점을 정리한 문서입니다. 사용법과 로컬 실행 방법은 [README.md](README.md)를 참고하세요.

이 앱은 스페인어 학습 앱 [Un poquito](https://github.com/SeanICho/spanish-practice-app)의 구조를 그대로 옮겨, **영어 사용자가 한국어를 배우는** 앱으로 바꾼 것입니다. 화면 문구·설명은 영어, 학습 대상 문장은 한국어입니다.

> 코드를 바꿔 이 문서와 달라지면 이 문서도 함께 고쳐 주세요. 특히 데이터 스키마, `state` 필드, 테스트 목록이 바뀔 때 갱신이 필요합니다.

## 1. 한눈에 보기

- **빌드 없는 정적 웹앱**입니다. 프레임워크, 번들러, npm 의존성, 백엔드가 없습니다. HTML 1개, CSS 1개, 일반 `<script>` 5개로 구성됩니다.
- **데이터는 전역 변수**로 전달됩니다. 각 데이터 파일이 `window.XXX = {...}`를 정의하고 `app.js`가 이를 읽습니다.
- **렌더링은 문자열 템플릿 + `innerHTML`** 방식입니다. 상태가 바뀌면 `render()`가 `#main` 전체를 다시 그립니다.
- **이벤트는 `document`에 위임**합니다. 버튼마다 리스너를 붙이지 않고 `data-*` 속성으로 동작을 구분합니다.
- **학습 기록은 브라우저 `localStorage` 한 키**(`jogeumssik-v1`)에 JSON으로 저장됩니다. 스페인어 앱과 GitHub Pages origin(`seanicho.github.io`)이 같으므로 **키를 절대 `un-poquito-v1`로 바꾸지 마세요.** 상태에는 `app: 'jogeumssik'` 표시가 있어 다른 앱의 기록·백업은 불러오지 않습니다.
- **수업 음성은 미리 생성한 Supertonic MP3**입니다. 한국어 문장 텍스트를 키로 `audio/catalog.js`에서 파일을 찾습니다. 사용자가 직접 쓴 작문만 브라우저 `speechSynthesis`(기기 ko-KR 음성)로 읽습니다.
- **배포:** GitHub Pages가 `main` 브랜치 루트를 그대로 제공합니다(`/korean-practice-app/` 하위 경로 → **모든 경로는 상대 경로**). 로컬 개발은 Docker(nginx)가 `http://localhost:8081`로 제공합니다.

## 2. 파일 지도

| 경로 | 역할 | 수정하는 경우 |
|---|---|---|
| [index.html](index.html) | 사이드바, 상단바, 빈 `<main id="main">`, 토스트 등 고정 뼈대. 스크립트 로드 순서 | 메뉴 항목 추가, 새 스크립트/CSS 연결 |
| [app.js](app.js) | 앱 로직 전체: 상태, 저장, 렌더링, 이벤트, 오디오, 녹음, 백업 | 거의 모든 기능 |
| [lessons.js](lessons.js) | `window.LESSONS` — 수업(장면) 26개 | 수업 추가·수정 |
| [notes.js](notes.js) | `window.LINE_NOTES` — 대화 문장별 문법·표현 노트(영어 설명) | 문장 추가 시 반드시 함께 |
| [bible.js](bible.js) | `window.BIBLE` — 성경 읽기 과정(앱 자체 번역, 단원·소단원) | 소단원 추가 (4.5 참고) |
| [styles.css](styles.css) | 전체 스타일(다크 모드 전용, CSS 변수). 스페인어 앱에서 가져와 `.target`(한국어 문장), `.roman`(로마자)을 추가 | UI 변경 |
| [audio/catalog.js](audio/catalog.js) | `window.LESSON_AUDIO` — 문장 텍스트 → 목소리별 MP3 경로. **자동 생성 파일, 직접 편집 금지** | 음성 재생성 시 스크립트가 덮어씀 |
| `audio/lessons/*.mp3` | 수업 음성(`{voice}-{sha256 앞 16자}.mp3`), 목소리 3개 × 문장 | 자동 생성 |
| [scripts/generate-lesson-audio.py](scripts/generate-lesson-audio.py) | 데이터에서 문장을 모아 MP3와 `audio/catalog.js` 생성(무음·길이 이상 검사 포함) | 고정 문장·목소리 추가 |
| [scripts/test-data.cjs](scripts/test-data.cjs) | 데이터 무결성 테스트(Node만 필요) | 새 데이터 규칙 추가 |
| [scripts/test-app.cjs](scripts/test-app.cjs) | Playwright 브라우저 E2E 테스트(서버 불필요) | 새 사용자 흐름 추가 |
| [Dockerfile](Dockerfile), [compose.yaml](compose.yaml), [.dockerignore](.dockerignore), [docker/nginx.conf](docker/nginx.conf) | 로컬 서버 `http://localhost:8081` | **새 정적 파일을 추가하면 여기 모두에 등록** |

## 3. 런타임 구조 (app.js)

### 3.1 로드 순서

```
lessons.js  → window.LESSONS
notes.js    → window.LINE_NOTES
bible.js    → window.BIBLE
audio/catalog.js → window.LESSON_AUDIO
app.js      → 위 전역을 읽고 앱 시작
```

`app.js`의 함수와 최상위 변수는 모두 전역 스코프에 있습니다. E2E 테스트가 `openLesson('cafe')`, `setView('settings')`, `lessonPlayer`, `validateState`처럼 직접 호출하므로 이름을 바꾸면 테스트도 고쳐야 합니다.

### 3.2 상태

**영구 상태 `state`** — `localStorage['jogeumssik-v1']`에 저장되고 백업 파일로 내보내집니다.

```js
{
  app: 'jogeumssik',         // 앱 표시. 없거나 다르면 불러오지 않음(스페인어 앱 기록·백업 차단)
  version: 1,
  lesson: 'cafe',            // 현재 수업 id
  steps: { [lessonId]: ['read'|'write'|'speak', ...] },
  completed: { [lessonId]: 'YYYY-MM-DD' },
  days: ['YYYY-MM-DD', ...], // 연습한 날
  saved: ['cafe:0', ...],    // 별표 저장한 문장 id
  drafts: { [lessonId]: string },  // 작문(최대 5000자)
  review: { 'cafe:0': 0..3 },      // 표현 노트 기억 단계
  voice: '',                 // 작문용 기기 음성 voiceURI ('' = ko-KR 자동)
  audioVoice: 'F1',          // 수업 음성 목소리(카탈로그 voices 키)
  slow: false,               // 천천히(재생 속도 0.8)
  translation: true,         // 영어 해석 표시
  roman: true,               // 로마자 발음 표기 표시
  bible: { lesson, steps, completed, drafts }   // 성경 읽기 진도
}
```

- 기본값은 `defaults()`, 검증은 `validateState(raw)`. 앱 시작과 백업 가져오기 모두 이 함수를 거치며, **명시하지 않은 필드는 버려집니다.**
- 허용 목소리는 하드코딩하지 않고 `audioCatalog.voices` 키(`VOICE_IDS`)에서 가져옵니다.

**화면 상태(메모리 전용)**: `view`, `step`, `quizPassed`, `bibleOpen`, `bibleStep`, `bibleQuiz`, `showGloss`, `repeat`, `voices`, `speechRun`, 녹음 관련 변수. 스페인어 앱과 같습니다.

### 3.3 화면과 렌더링

```
setView(v)  → 재생·녹음 중지 → view 변경 → location.hash = v → render()
render()    → 사이드바 갱신 → #main.innerHTML = render{View}()
```

- 화면 목록은 `titles`가 기준입니다(`today` `journey` `review` `progress` `settings` `bible`).
- 공통 조각: `heading()`, `weekMarkup()`, `lineMarkup(lesson,i,withNotes)`, `notesMarkup(id)`, `pairsMarkup(rows)`, `koMarkup(ko, roman)`(한국어 + 로마자 줄), `toggles()`(English / Romanization 토글), `toolbar()`.
- **부분 갱신 예외:** 별표 토글, 작문 카운터, 영어·로마자·단어 풀이 토글, 녹음 버튼은 전체 재렌더 없이 해당 요소만 수정합니다.

### 3.4 이벤트

`document`의 click / input / change 위임 리스너. `data-view`가 가장 먼저 검사되므로 같은 버튼에 다른 동작을 붙이지 마세요. change 리스너는 `#slow` `#repeat` `#translation` `#roman` `#gloss-toggle` `#lesson-voice-select` `#voice-select` `#import-file`을 처리합니다. 스페인어 앱의 특수문자 입력 버튼(`data-insert`)은 한국어 앱에 없습니다(한글은 기기 키보드로 입력, 안내 문구 `keyboardNote()`).

### 3.5 오디오

- `speak(texts, device=false)`가 유일한 재생 진입점. 카탈로그에 텍스트가 정확히 없으면 재생하지 않고 토스트를 띄웁니다(기기 음성으로 몰래 대체하지 않음).
- 고정 문장은 `app.js` 상단 상수 `QUOTE`(천 리 길도 한 걸음부터.), `VOICE_TEST`입니다. 바꾸면 `generate-lesson-audio.py`의 `FIXED`, `test-data.cjs`의 `FIXED`도 함께 바꾸고 음성을 재생성하세요.
- 취소 방식: `stopSpeech()`가 `speechRun`을 증가시키고, 콜백마다 `token === speechRun`을 확인합니다.

### 3.6 녹음

스페인어 앱과 동일. `MediaRecorder`, 최대 60초, 서버 전송·백업 없음. `recordContext()`가 `today:{id}` 또는 `bible:{id}`.

### 3.7 학습 흐름 (`markStep`)

`read`: 이해 확인 정답 필요 / `write`: 작문 필요 / `speak`: 체크 필요. 세 단계를 마치면 `completed`.

### 3.8 보안·출력

사용자 입력(작문, 백업, 기기 음성 이름)은 반드시 `esc()`. 수업 데이터 중 `title` `scene` `desc` `goal` `tip` `region` `question` `choices` `write` `sample` `sampleEn` `speak` `hint`는 이스케이프 없이 출력되므로 `< > &`를 넣지 마세요(`test-data.cjs`가 검사).

## 4. 데이터 형식

### 4.1 수업 (`window.LESSONS`)

```js
{
  id: 'cafe',                 // \w만. 고유
  title: 'Starting with a cup of coffee', scene: 'At a neighborhood café', emoji: '☕',
  desc: '…', goal: 'I can order a drink at a café.',
  register: '해요체 · polite',  // 말투 태그(반말 · close friends 등)
  lines: [                    // [화자, 한국어, 영어, 로마자]. 화자가 'Me'면 학습자
    ['Me', '안녕하세요. 따뜻한 아메리카노 한 잔 주세요.', 'Hi. One hot americano, please.', 'Annyeonghaseyo. Ttatteutan amerikano han jan juseyo.'],
  ],
  tip: '…',                   // "Try it like this"
  region: '…',                // "Politeness & usage" (스페인어 앱의 지역 설명 자리)
  question: '…', choices: ['…','…','…'], answer: 1,
  write: '…', sample: '따뜻한 차 한 잔 주세요. …', sampleEn: '…',
  speak: '…', hint: '…',
  collection: 'everyday'      // 선택: "Everyday extra" 표시(뒤 12개)
}
```

- **숫자는 한글로** 씁니다(세 시, 만 오천 원). TTS가 숫자를 엉뚱하게 읽는 것을 막고, 고유어/한자어 수 구분이 학습 포인트이기 때문입니다. 음성이 있는 한국어 텍스트에 아라비아 숫자가 있으면 테스트가 실패합니다.
- **로마자**는 국어의 로마자 표기법(Revised Romanization)을 어절 단위로, 비음화·유음화·격음화 등 표준 발음 변화를 반영해 직접 씁니다(된소리는 표기하지 않음: 갈게요 → galgeyo). 자동 변환은 발음 규칙을 틀리기 쉬우므로 쓰지 않습니다. 문장 부호 개수가 한국어와 같아야 합니다(테스트).

### 4.2 문법 노트 (`window.LINE_NOTES`)

키는 `${lessonId}:${lineIndex}`. 모든 대화 문장에 정확히 하나씩(테스트로 강제).

```js
'cafe:0': {
  point: '영어 핵심 설명',
  forms: { title: '주다 (to give) · ways to ask', rows: [['줘','casual: …'], ['주세요','polite request …']] },  // 말투·활용표
  similar:  [['한국어', 'English meaning'], …],
  opposite: [['한국어', 'English'], …],
  nuance: '영어 설명',
  examples: [['한국어 예문', 'English'], …]   // 음성 없음
}
```

쌍의 왼쪽은 한글 포함, 오른쪽은 영어 포함이어야 합니다.

### 4.3 음성 카탈로그 (`window.LESSON_AUDIO`)

```js
{ version:1, engine:'Supertonic 3', language:'ko',
  voices: { F1:'Female voice 1', M1:'Male voice 1', F2:'Female voice 2' },   // 첫 번째가 기본 목소리
  entries: { '<한국어 문장 원문>': { files: { F1:'audio/lessons/F1-<hash>.mp3', … } } } }
```

대상 문장: 모든 `lines[i][1]`, `sample`, 고정 문장 2개, 준비된 성경 소단원의 절·단어 풀이·단어·회화(다른 표현·대답)·작문 예시. 파일명은 텍스트 해시이므로 문장이 바뀌면 새 파일이 생기고 기존 파일은 재사용됩니다(이전 파일은 자동 삭제되지 않음).

### 4.4 ID 규칙

- 문장 id `"{lessonId}:{index}"`는 `saved`, `review`, `LINE_NOTES`, `data-play`, `data-save`에 쓰입니다. **기존 수업 id와 문장 순서를 바꾸지 마세요.** 새 문장은 끝에 추가.
- `review` 검증 정규식 `/^\w+:\d$/` 때문에 한 수업 최대 10문장, id는 `\w`만.

### 4.5 성경 읽기 (`window.BIBLE`)

```js
{
  credit: "Korean text: this app's own plain modern study translation, …",
  verbs: { '신뢰하다': ['to trust', ['신뢰해요','신뢰했어요','신뢰할 거예요','신뢰합니다','신뢰하세요']], … },
          // 기본형 → [영어 뜻, 해요 현재 / 과거 / 미래 / 합니다 / -세요]. 화면 라벨은 app.js FORM_LABELS
  units: [
    { id:'u1', num:1, title, focus, lessons: [
        { id:'b1_x', num:'1-x', title, refs:'Psalm 23:1-3', link:'https://www.biblegateway.com/…&version=RNKSV', ready:false },
          // ready:false = 본문 없이 계획만 있는 소단원(카드만 흐리게 표시). 현재 1단원(b1_1–b1_7)은 모두 ready:true
        { id:'b1_5', …, ready:true, goal,
          verses: [{ ref:'Proverbs 3:5', ko:'앱 자체 번역', roman:'…', en:'앱 자체 영어 번역',
                     gloss: [['온','whole, all'], ['신뢰하세요','trust (please)','신뢰하다','polite request -세요'], …] }],
          // gloss: 모든 어절의 뜻. 4칸이면 서술어 [쓰인 형태, 뜻, 기본형, 형태 설명] → 기본형과 형태표 표시,
          //        쓰인 형태가 표에 있으면 강조(hit)
          words: [['신뢰하다','to trust'], …],
          grammar: { title, point, rows:[[ko,en]], examples:[[ko,en]], recognize, quiz:{ q, choices, answer } },
          talk: [ // 정확히 Daily 2개 + Faith 2개
            { kind:'Daily', situation, ko, roman, en, parts:[['너를 믿어','I believe in you …'], …],
              explain, more:[[ko,en], …], reply:[ko,en] }, … ],
          write: { prompt, frame, sample, sampleEn } } ] },
    { id:'u2', num:2, title, focus, refs }   // lessons가 없으면 '준비 중'
  ]
}
```

- **저작권:** 출판된 한국어 성경(개역개정·새번역·쉬운성경 등)은 분량과 관계없이 출판사 허가가 필요합니다. 그래서 한국어 본문은 **앱이 직접 쓴 쉬운 현대어 학습용 번역**이며, 명령은 일상에서 쓰는 `-세요` / `-지 마세요` 형태로 옮깁니다. 출판된 번역 본문을 붙여 넣지 마세요. 영어도 직접 번역합니다. 앞뒤 문맥은 외부 링크(Bible Gateway 새번역 RNKSV)로 연결합니다.
- `test-data.cjs`가 모든 어절이 `gloss`에 있는지(공백 기준 어절, 문장부호 제거), 서술어 기본형이 `verbs`에 있는지, 절 중복이 없는지 검사합니다.
- 소단원 id는 `\w`만, 수업 id와 겹치면 안 됩니다.

## 5. 기능 추가 레시피

### 5.1 새 수업 추가
1. `lessons.js`에 객체 추가(4.1 형식, 숫자는 한글, 로마자 직접 작성).
2. `notes.js`에 문장 수만큼 노트 추가.
3. 음성 생성: `.venv-tts/bin/python scripts/generate-lesson-audio.py` (환경 준비는 README).
4. `node scripts/test-data.cjs`.

### 5.2 기존 문장 수정
한국어 텍스트를 한 글자라도 바꾸면 음성을 다시 생성해야 합니다. 영어·로마자·노트만 바꾸면 재생성 불필요.

### 5.3 새 화면, 새 버튼, 새 상태 필드
스페인어 앱과 같습니다: `titles` + `renderXxx` + `render()` 맵 + `index.html` 사이드바 / `data-*` 분기 추가 / `defaults()`와 **`validateState()`** 모두에 필드 추가.

### 5.4 새 정적 파일
`index.html` 연결 외에 `Dockerfile` COPY, `compose.yaml` volumes, `.dockerignore` 허용 목록 세 곳에 등록하세요(테스트가 검사). 경로는 상대 경로여야 합니다(테스트가 검사).

### 5.5 목소리 추가
`generate-lesson-audio.py`의 `VOICES`에 Supertonic 스타일(M1–M5, F1–F5)을 추가하고 재생성하면 설정 화면과 검증 목록에 자동 반영됩니다.

### 5.6 다른 설명 언어로 확장(나중에)
현재 화면 문구는 `app.js`에, 설명은 데이터의 영어 필드(`lines[i][2]`, `sampleEn`, 노트 오른쪽 칸, `en`)에 있습니다. 다른 언어 사용자용을 만들려면 (1) 데이터 영어 필드를 언어별 키로 바꾸거나 언어별 데이터 파일을 두고, (2) `app.js` 문구를 사전(`window.UI_TEXT[lang]`)으로 빼는 순서를 권장합니다. 한국어 문장·음성·로마자는 그대로 재사용됩니다.

## 6. 테스트

| 명령 | 확인 내용 |
|---|---|
| `node scripts/test-data.cjs` | 수업 필드·id, 문장 형식(한글/영어/로마자), 숫자 한글 표기, 퀴즈, 노트 누락·스키마, 카탈로그·MP3, 고정 문장, 성경 크레딧·어절 풀이·형태표·음성, Docker 등록·상대 경로 |
| `PLAYWRIGHT_MODULE=… CHROME_PATH=… node scripts/test-app.cjs` | 저장 키 분리(스페인어 기록 보호), 다크 모드·대비, 노트, 영어·로마자 토글과 저장, 재생 파일 경로, 읽기→쓰기→말하기, 새로고침 유지, XSS, 표현 저장→복습, 모든 수업·화면, 목소리 설정, 성경 흐름, 모바일 넘침, 페이지 오류 |

## 7. 알려진 함정

- 저장 키 `jogeumssik-v1`을 바꾸거나 `app` 표시 검사를 빼면, 같은 origin의 스페인어 앱 기록을 덮어쓸 수 있습니다.
- 새 정적 파일은 Docker 세 곳 등록 + 상대 경로.
- 수업 id·문장 순서 변경 = 사용자 기록 유실. 한 수업 10문장 초과 불가.
- 한국어 문장을 고치면 음성 재생성 필수.
- `validateState`에 없는 상태 필드는 저장되지 않음.
- 생성된 음성은 AI 합성음이며 원어민 검수를 거치지 않았습니다. UI·README에서 "검수 완료"처럼 표현하지 마세요. 로마자와 노트도 전문 교사 검수 전입니다.
- `index.html`의 `lesson-count` 초깃값 `26`은 정적 값입니다.
- GitHub Pages는 캐시될 수 있습니다. CSS를 바꾸면 `index.html`의 `styles.css?v=…` 값을 바꾸세요.
