// Bible reading course data.
// Published Korean Bibles (개역개정, 새번역, 쉬운성경 …) need the publisher's permission to reprint,
// so the Korean text here is this app's OWN plain modern study translation, written in polite 해요체
// (commands as -세요) so learners meet the forms they use every day. The English is also the app's own.
// Never paste text from a published translation into this file. ready:false items are planned, without text.
window.BIBLE = {
  credit: 'Korean text: this app\'s own plain modern study translation, not a published Bible such as 개역개정, 새번역 or 쉬운성경. English: also the app\'s own translation.',
  // Predicate dictionary: dictionary form → [English meaning, forms: polite 해요 / past / future / formal 합니다 / please -세요]
  verbs: {
    "없다": ["to not exist, to not have", ["없어요", "없었어요", "없을 거예요", "없습니다", "없으세요"]],
    "부족하다": ["to be lacking, to be short of", ["부족해요", "부족했어요", "부족할 거예요", "부족합니다", "부족하세요"]],
    "눕다": ["to lie down", ["누워요", "누웠어요", "누울 거예요", "눕습니다", "누우세요"]],
    "주다": ["to give", ["줘요", "줬어요", "줄 거예요", "줍니다", "주세요"]],
    "인도하다": ["to guide, to lead", ["인도해요", "인도했어요", "인도할 거예요", "인도합니다", "인도하세요"]],
    "어둡다": ["to be dark", ["어두워요", "어두웠어요", "어두울 거예요", "어둡습니다", "어두우세요"]],
    "지나가다": ["to pass through, to go by", ["지나가요", "지나갔어요", "지나갈 거예요", "지나갑니다", "지나가세요"]],
    "두려워하다": ["to fear, to be afraid", ["두려워해요", "두려워했어요", "두려워할 거예요", "두려워합니다", "두려워하세요"]],
    "계시다": ["to be (somewhere), honorific of 있다", ["계세요", "계셨어요", "계실 거예요", "계십니다", "계세요"]],
    "위로하다": ["to comfort", ["위로해요", "위로했어요", "위로할 거예요", "위로합니다", "위로하세요"]],
    "차려 주다": ["to set (a table) for someone", ["차려 줘요", "차려 줬어요", "차려 줄 거예요", "차려 줍니다", "차려 주세요"]],
    "부어 주다": ["to pour (for someone)", ["부어 줘요", "부어 줬어요", "부어 줄 거예요", "부어 줍니다", "부어 주세요"]],
    "넘치다": ["to overflow", ["넘쳐요", "넘쳤어요", "넘칠 거예요", "넘칩니다", "넘치세요"]],
    "따라오다": ["to follow, to come after", ["따라와요", "따라왔어요", "따라올 거예요", "따라옵니다", "따라오세요"]],
    "살다": ["to live", ["살아요", "살았어요", "살 거예요", "삽니다", "사세요"]],
    "바라보다": ["to look at, to gaze at", ["바라봐요", "바라봤어요", "바라볼 거예요", "바라봅니다", "바라보세요"]],
    "오다": ["to come", ["와요", "왔어요", "올 거예요", "옵니다", "오세요"]],
    "만들다": ["to make", ["만들어요", "만들었어요", "만들 거예요", "만듭니다", "만드세요"]],
    "미끄러지다": ["to slip", ["미끄러져요", "미끄러졌어요", "미끄러질 거예요", "미끄러집니다", "미끄러지세요"]],
    "졸다": ["to doze off", ["졸아요", "졸았어요", "졸 거예요", "좁니다", "조세요"]],
    "주무시다": ["to sleep (honorific of 자다)", ["주무세요", "주무셨어요", "주무실 거예요", "주무십니다", "주무세요"]],
    "않다": ["to not (do), after -지", ["않아요", "않았어요", "않을 거예요", "않습니다", "않으세요"]],
    "되어 주다": ["to be / become (something) for someone", ["되어 줘요", "되어 줬어요", "되어 줄 거예요", "되어 줍니다", "되어 주세요"]],
    "해치다": ["to harm", ["해쳐요", "해쳤어요", "해칠 거예요", "해칩니다", "해치세요"]],
    "못하다": ["to be unable to, after -지", ["못해요", "못했어요", "못할 거예요", "못합니다", "못하세요"]],
    "지켜 주다": ["to protect, to watch over (someone)", ["지켜 줘요", "지켜 줬어요", "지켜 줄 거예요", "지켜 줍니다", "지켜 주세요"]],
    "나가다": ["to go out", ["나가요", "나갔어요", "나갈 거예요", "나갑니다", "나가세요"]],
    "들어오다": ["to come in", ["들어와요", "들어왔어요", "들어올 거예요", "들어옵니다", "들어오세요"]],
    "신뢰하다": ["to trust", ["신뢰해요", "신뢰했어요", "신뢰할 거예요", "신뢰합니다", "신뢰하세요"]],
    "기대다": ["to lean on", ["기대요", "기댔어요", "기댈 거예요", "기댑니다", "기대세요"]],
    "말다": ["to not do (as in “don't…”)", ["말아요", "말았어요", "말 거예요", "맙니다", "마세요"]],
    "하다": ["to do, to make", ["해요", "했어요", "할 거예요", "합니다", "하세요"]],
    "구하다": ["to seek, to ask for", ["구해요", "구했어요", "구할 거예요", "구합니다", "구하세요"]],
    "보여 주다": ["to show (someone)", ["보여 줘요", "보여 줬어요", "보여 줄 거예요", "보여 줍니다", "보여 주세요"]],
    "지키다": ["to keep, to guard", ["지켜요", "지켰어요", "지킬 거예요", "지킵니다", "지키세요"]],
    "정하다": ["to decide, to set", ["정해요", "정했어요", "정할 거예요", "정합니다", "정하세요"]],
    "가라앉히다": ["to calm, to settle", ["가라앉혀요", "가라앉혔어요", "가라앉힐 거예요", "가라앉힙니다", "가라앉히세요"]],
    "돋우다": ["to stir up, to raise", ["돋워요", "돋웠어요", "돋울 거예요", "돋웁니다", "돋우세요"]],
    "맡기다": ["to entrust, to leave with", ["맡겨요", "맡겼어요", "맡길 거예요", "맡깁니다", "맡기세요"]],
    "이루어지다": ["to come true, to be accomplished", ["이루어져요", "이루어졌어요", "이루어질 거예요", "이루어집니다", "이루어지세요"]],
    "세우다": ["to set up, to make (a plan)", ["세워요", "세웠어요", "세울 거예요", "세웁니다", "세우세요"]],
    "이끌다": ["to lead, to guide", ["이끌어요", "이끌었어요", "이끌 거예요", "이끕니다", "이끄세요"]],
    "사랑하다": ["to love", ["사랑해요", "사랑했어요", "사랑할 거예요", "사랑합니다", "사랑하세요"]],
    "어렵다": ["to be difficult", ["어려워요", "어려웠어요", "어려울 거예요", "어렵습니다", "어려우세요"]],
    "돕다": ["to help", ["도와요", "도왔어요", "도울 거예요", "돕습니다", "도우세요"]],
    "태어나다": ["to be born", ["태어나요", "태어났어요", "태어날 거예요", "태어납니다", "태어나세요"]],
    "가르치다": ["to teach", ["가르쳐요", "가르쳤어요", "가르칠 거예요", "가르칩니다", "가르치세요"]],
    "들다": ["to lift; to enter; 나이가 들다: to grow older", ["들어요", "들었어요", "들 거예요", "듭니다", "드세요"]],
    "떠나다": ["to leave", ["떠나요", "떠났어요", "떠날 거예요", "떠납니다", "떠나세요"]],
    "날카로워지다": ["to become sharp (날카롭다 sharp + -아/어지다 become)", ["날카로워져요", "날카로워졌어요", "날카로워질 거예요", "날카로워집니다", "날카로워지세요"]]
  },
  units: [
    {
      id: 'u1', num: 1, title: 'Short psalms and proverbs', focus: 'Polite requests and everyday endings',
      lessons: [
        {
          id: 'b1_1', num: '1-1', title: 'The Lord is my shepherd', refs: 'Psalm 23:1-3', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Psalm+23&version=RNKSV',
          goal: 'I can say “A is B” with 은/는 and 예요/이에요.',
          verses: [
            { ref: 'Psalm 23:1', ko: '주님은 나의 목자예요. 나에게는 부족한 것이 없어요.', roman: 'Junimeun naui mokjayeyo. Naegeneun bujokan geosi eopseoyo.', en: 'The Lord is my shepherd. I lack nothing.',
              gloss: [["주님은", "the Lord (+ topic marker 은)"], ["나의", "my (나 + 의)"], ["목자예요", "is (my) shepherd (목자 + 예요)"], ["나에게는", "as for me (나 + 에게 + 는)"], ["부족한", "lacking", "부족하다", "describing a noun (-ㄴ)"], ["것이", "thing (+ subject marker)"], ["없어요", "there is no…", "없다", "polite present 해요"]] },
            { ref: 'Psalm 23:2', ko: '주님은 나를 푸른 풀밭에 눕게 하시고, 조용한 물가로 이끄세요.', roman: 'Junimeun nareul pureun pulbate nupge hasigo, joyonghan mulgaro ikkeuseyo.', en: 'He lets me lie down in green meadows and leads me to quiet waters.',
              gloss: [["주님은", "the Lord (+ topic marker)"], ["나를", "me (+ object marker)"], ["푸른", "green"], ["풀밭에", "in a meadow (풀밭 + 에)"], ["눕게", "lie down", "눕다", "-게 하다: let / make (someone) do"], ["하시고", "lets (honorific), and", "하다", "honorific -시- + -고: and"], ["조용한", "quiet"], ["물가로", "to the water's edge (물가 + 로)"], ["이끄세요", "leads (honorific)", "이끌다", "honorific present -세요 (he leads)"]] },
            { ref: 'Psalm 23:3', ko: '내 영혼에 새 힘을 주시고, 그분의 이름을 위해 나를 바른 길로 인도하세요.', roman: 'Nae yeonghone sae himeul jusigo, geubunui ireumeul wihae nareul bareun gillo indohaseyo.', en: 'He gives new strength to my soul and, for his name\'s sake, guides me on the right paths.',
              gloss: [["내", "my"], ["영혼에", "to (my) soul (영혼 + 에)"], ["새", "new"], ["힘을", "strength (+ object marker)"], ["주시고", "gives (honorific), and", "주다", "honorific -시- + -고: and"], ["그분의", "his (그분 = he, respectful)"], ["이름을", "name (+ object marker)"], ["위해", "for the sake of"], ["나를", "me (+ object marker)"], ["바른", "right, straight"], ["길로", "on the path (길 + 로)"], ["인도하세요", "guides (honorific)", "인도하다", "honorific present -세요 (he guides)"]] }
          ],
          words: [
            ['목자', 'shepherd'],
            ['부족하다', 'to be lacking'],
            ['풀밭', 'meadow, grassy field'],
            ['조용하다', 'to be quiet'],
            ['영혼', 'soul'],
            ['힘', 'strength']
          ],
          grammar: {
            title: 'A is B: 은/는 … 예요/이에요',
            point: 'Topic + 은/는, then noun + 예요 (after a vowel) or 이에요 (after a consonant), says “A is B”. 주님은 나의 목자예요 = The Lord is my shepherd. 목자 ends in a vowel, so it takes 예요.',
            rows: [
              ['저는 학생이에요', 'I am a student'],
              ['이건 제 가방이에요', 'this is my bag'],
              ['주님은 나의 목자예요', 'the Lord is my shepherd'],
              ['제 이름은 민지예요', 'my name is Minji']
            ],
            examples: [
              ['우리 엄마는 선생님이에요.', 'My mom is a teacher.'],
              ['여기는 제 방이에요.', 'This is my room.'],
              ['오늘은 토요일이에요.', 'Today is Saturday.']
            ],
            recognize: 'In 23:2 and 23:3, the -세요 in 이끄세요 and 인도하세요 is not a request. It is the honorific present: “he leads”. The same ending can mean “please do” or show respect for the person doing it.',
            quiz: { q: 'Which is correct for “My friend is a doctor”?', choices: ['제 친구는 의사이에요.', '제 친구는 의사예요.', '제 친구는 의사가 있어요.'], answer: 1 }
          },
          talk: [
            {"kind": "Daily", "situation": "At a gathering, introduce your friend to someone new.", "ko": "이 친구는 제 대학교 친구예요.", "roman": "I chinguneun je daehakgyo chinguyeyo.", "en": "This is my friend from university.", "parts": [["이 친구는", "this friend (+ topic marker)"], ["제", "my (humble)"], ["대학교 친구예요", "is a university friend"]], "explain": "제 is the humble “my” (from 저), used in polite speech; 내 is the casual one. 친구예요 takes 예요 because 친구 ends in a vowel.", "more": [["이분은 제 선배예요.", "This is my senior (from school or work)."], ["같이 일하는 동료예요.", "This is a coworker of mine."]], "reply": ["반가워요. 말씀 많이 들었어요.", "Nice to meet you. I've heard a lot about you."]},
            {"kind": "Daily", "situation": "You are staying at a friend's place. They ask if you need anything.", "ko": "아니에요, 충분해요. 부족한 거 없어요.", "roman": "Anieyo, chungbunhaeyo. Bujokan geo eopseoyo.", "en": "No, I'm all set. I don't need anything.", "parts": [["아니에요", "no, not at all"], ["충분해요", "it's enough"], ["부족한 거 없어요", "nothing is lacking (거 = spoken 것)"]], "explain": "부족한 거 없어요 echoes the verse in everyday speech: 것 becomes 거 when speaking. 충분해요 = it's enough. Koreans often answer an offer with 아니에요 first, even when they are grateful.", "more": [["다 있어요, 고마워요.", "I have everything, thanks."], ["필요하면 말할게요.", "I'll tell you if I need something."]], "reply": ["그래요? 편하게 지내요.", "Really? Make yourself at home."]},
            {"kind": "Faith", "situation": "Someone at church asks about your favorite psalm.", "ko": "저는 시편 이십삼 편을 제일 좋아해요.", "roman": "Jeoneun sipyeon isipsam pyeoneul jeil joahaeyo.", "en": "Psalm 23 is my favorite.", "parts": [["저는", "I (+ topic marker)"], ["시편 이십삼 편을", "Psalm 23 (편 = counter for psalms and poems)"], ["제일 좋아해요", "I like it the most"]], "explain": "Psalms are counted with Sino-Korean numbers and the counter 편: 시편 이십삼 편. Chapters of other books use 장 and verses use 절: 잠언 삼 장 오 절 is Proverbs 3:5.", "more": [["이 말씀이 제일 위로가 돼요.", "This verse comforts me the most."], ["어떤 말씀 좋아해요?", "Which verse do you like?"]], "reply": ["저도 그 시편 정말 좋아해요.", "I really love that psalm too."]},
            {"kind": "Faith", "situation": "A friend feels they have nothing left. Remind them gently of the verse.", "ko": "주님이 우리 목자시니까 걱정하지 마.", "roman": "Junimi uri mokjasinikka geokjeonghaji ma.", "en": "The Lord is our shepherd, so don't worry.", "parts": [["주님이", "the Lord (+ subject marker)"], ["우리 목자시니까", "because (he) is our shepherd (honorific -시- + -니까)"], ["걱정하지 마", "don't worry (casual)"]], "explain": "목자시니까 = 목자 + 이시 (honorific “is”) + -니까 (because). After a vowel, 이 often drops: 목자이시니까 → 목자시니까. -지 마 is the casual “don't”; politely, -지 마세요.", "more": [["하나님이 채워 주실 거야.", "God will provide for you."], ["내가 기도할게.", "I'll pray for you."]], "reply": ["고마워. 그 말이 위로가 돼.", "Thanks. That comforts me."]}
          ],
          write: {
            prompt: 'Introduce someone important to you with “A is B”.',
            frame: '___은/는 제 ___예요/이에요.',
            sample: '김 선생님은 제 한국어 선생님이에요.',
            sampleEn: 'Mr. Kim is my Korean teacher.'
          }
        },
        {
          id: 'b1_2', num: '1-2', title: 'Even in the darkest valley', refs: 'Psalm 23:4-6', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Psalm+23&version=RNKSV',
          goal: 'I can give a reason with -(으)니까.',
          verses: [
            { ref: 'Psalm 23:4', ko: '아주 어두운 골짜기를 지나갈 때에도 나는 두려워하지 않을 거예요. 주님이 나와 함께 계시니까요. 주님의 막대기와 지팡이가 나를 위로해요.', roman: 'Aju eoduun goljjagireul jinagal ttaeedo naneun duryeowohaji aneul geoyeyo. Junimi nawa hamkke gyesinikkayo. Junimui makdaegiwa jipangiga nareul wirohaeyo.', en: 'Even when I walk through the darkest valley, I will not be afraid, because the Lord is with me. The Lord\'s rod and staff comfort me.',
              gloss: [["아주", "very"], ["어두운", "dark", "어둡다", "describing a noun (-운, ㅂ irregular)"], ["골짜기를", "valley (+ object marker)"], ["지나갈", "pass through", "지나가다", "-(으)ㄹ before 때 (when)"], ["때에도", "even when (때 + 에 + 도)"], ["나는", "I (+ topic marker)"], ["두려워하지", "fear", "두려워하다", "-지, before 않다 (not)"], ["않을 거예요", "will not"], ["주님이", "the Lord (+ subject marker)"], ["나와", "with me (나 + 와)"], ["함께", "together, with"], ["계시니까요", "because (he) is (here)", "계시다", "-(으)니까: because, + 요"], ["주님의", "the Lord's"], ["막대기와", "rod and (막대기 + 와)"], ["지팡이가", "staff (+ subject marker)"], ["나를", "me (+ object marker)"], ["위로해요", "comfort", "위로하다", "polite present 해요"]] },
            { ref: 'Psalm 23:5', ko: '내 원수들이 보는 앞에서 주님은 나에게 식탁을 차려 주세요. 내 머리에 기름을 부어 주시니, 내 잔이 넘쳐요.', roman: 'Nae wonsudeuri boneun apeseo junimeun naege siktageul charyeo juseyo. Nae meorie gireumeul bueo jusini, nae jani neomchyeoyo.', en: 'Right in front of my enemies, the Lord sets a table for me. He pours oil on my head, and my cup overflows.',
              gloss: [["내", "my"], ["원수들이", "enemies (+ subject marker; 들 = plural)"], ["보는", "watching, who see"], ["앞에서", "in front of"], ["주님은", "the Lord (+ topic marker)"], ["나에게", "for me, to me"], ["식탁을", "table (+ object marker)"], ["차려 주세요", "sets (a table) for (me), honorific", "차려 주다", "honorific present -세요"], ["머리에", "on (my) head"], ["기름을", "oil (+ object marker)"], ["부어 주시니", "pours (it) for me, and so", "부어 주다", "honorific -시- + -니: and so"], ["잔이", "cup (+ subject marker)"], ["넘쳐요", "overflows", "넘치다", "polite present 해요"]] },
            { ref: 'Psalm 23:6', ko: '평생 주님의 선하심과 사랑이 나를 따라올 거예요. 나는 주님의 집에서 영원히 살 거예요.', roman: 'Pyeongsaeng junimui seonhasimgwa sarangi nareul ttaraol geoyeyo. Naneun junimui jibeseo yeongwonhi sal geoyeyo.', en: 'All my life the Lord\'s goodness and love will follow me, and I will live in the house of the Lord forever.',
              gloss: [["평생", "all (my) life"], ["주님의", "the Lord's"], ["선하심과", "goodness and (from 선하다, honorific)"], ["사랑이", "love (+ subject marker)"], ["나를", "me (+ object marker)"], ["따라올 거예요", "will follow", "따라오다", "future -(으)ㄹ 거예요"], ["나는", "I (+ topic marker)"], ["집에서", "in the house"], ["영원히", "forever"], ["살 거예요", "will live", "살다", "future -(으)ㄹ 거예요"]] }
          ],
          words: [
            ['골짜기', 'valley'],
            ['두렵다', 'to be afraid'],
            ['함께', 'together, with'],
            ['위로하다', 'to comfort'],
            ['원수', 'enemy'],
            ['영원히', 'forever']
          ],
          grammar: {
            title: 'Because…: -(으)니까',
            point: 'Stem + (으)니까 gives a reason: 함께 계시니까 = because (he) is with me. After a vowel use 니까 (가니까), after a consonant use 으니까 (먹으니까). Add 요 when it ends a polite sentence: 계시니까요.',
            rows: [
              ['계시니까', 'because (he) is here (honorific)'],
              ['비가 오니까', 'because it\'s raining'],
              ['시간이 없으니까', 'because there\'s no time'],
              ['같이 있으니까', 'because we are together']
            ],
            examples: [
              ['비가 오니까 우산 가져가세요.', 'It\'s raining, so take an umbrella.'],
              ['늦었으니까 택시 타요.', 'It\'s late, so let\'s take a taxi.'],
              ['같이 있으니까 안 무서워요.', 'I\'m not scared because we\'re together.']
            ],
            recognize: '-아/어 주다 (차려 주세요, 부어 주시니) means doing something for someone, and -(으)ㄹ 거예요 (따라올 거예요, 살 거예요) is the future. Just notice them for now.',
            quiz: { q: 'Which sentence means “It\'s cold, so wear a coat”?', choices: ['추우니까 코트 입으세요.', '춥지만 코트 입으세요.', '추울 때 코트 입었어요.'], answer: 0 }
          },
          talk: [
            {"kind": "Daily", "situation": "A friend is scared to walk home late at night. Offer to go with them.", "ko": "같이 가니까 무서워하지 마.", "roman": "Gachi ganikka museowohaji ma.", "en": "We're going together, so don't be scared.", "parts": [["같이 가니까", "because we go together (-니까)"], ["무서워하지 마", "don't be scared (casual)"]], "explain": "무서워하다 means “to be scared” (from 무섭다, scary). -지 마 is a casual “don't”. -니까 puts the reason first: 같이 가니까 = since we're going together.", "more": [["내가 데려다줄게.", "I'll walk you home."], ["집에 도착하면 연락해.", "Text me when you get home."]], "reply": ["고마워, 든든하다.", "Thanks, I feel safe now."]},
            {"kind": "Daily", "situation": "A friend failed an exam and feels down. Comfort them.", "ko": "많이 속상하지? 내가 옆에 있을게.", "roman": "Mani soksanghaji? Naega yeope isseulge.", "en": "You must be really upset, right? I'll be right here.", "parts": [["많이 속상하지?", "you're really upset, right? (-지: checking)"], ["내가 옆에 있을게", "I'll stay by your side (-(으)ㄹ게)"]], "explain": "-지? at the end checks something the speaker assumes: 속상하지? = you're upset, aren't you? 옆에 있을게 = I'll be next to you, a warm way to say “I'm here for you”.", "more": [["다음에 더 잘할 수 있어.", "You can do better next time."], ["맛있는 거 먹으러 가자.", "Let's go eat something good."]], "reply": ["고마워. 너 덕분에 힘이 나.", "Thanks. You give me strength."]},
            {"kind": "Faith", "situation": "Someone in your small group is going through a hard season.", "ko": "힘든 시간이지만 주님이 함께 계세요.", "roman": "Himdeun siganijiman junimi hamkke gyeseyo.", "en": "It's a hard time, but the Lord is with you.", "parts": [["힘든 시간이지만", "it's a hard time, but (-지만)"], ["주님이 함께 계세요", "the Lord is with (you), honorific"]], "explain": "계세요 is the honorific “is (there)”, used for God and elders instead of 있어요. 함께 (together, with) is a little more formal than 같이 and very common in church language.", "more": [["제가 계속 기도할게요.", "I'll keep praying."], ["혼자가 아니에요.", "You're not alone."]], "reply": ["고마워요. 큰 위로가 돼요.", "Thank you. That's a big comfort."]},
            {"kind": "Faith", "situation": "At a church meal, thank the people who cooked.", "ko": "맛있는 식탁을 차려 주셔서 감사합니다.", "roman": "Masinneun siktageul charyeo jusyeoseo gamsahamnida.", "en": "Thank you for preparing such a delicious meal.", "parts": [["맛있는 식탁을", "a delicious table (meal)"], ["차려 주셔서", "because you set (it) for us (honorific -시- + -어서)"], ["감사합니다", "thank you"]], "explain": "-아/어 주셔서 감사합니다 = thank you for doing… for us. It is the polite version of -아/어 줘서 고마워. 식탁을 차리다 = to set the table, to prepare a meal.", "more": [["잘 먹겠습니다!", "Thank you for the food!"], ["정말 수고 많으셨어요.", "You worked so hard."]], "reply": ["맛있게 드세요.", "Enjoy your meal."]}
          ],
          write: {
            prompt: 'Give a reason with -(으)니까: say why you can be at peace when things are hard.',
            frame: '___니까 ___.',
            sample: '주님이 함께 계시니까 두렵지 않아요.',
            sampleEn: 'The Lord is with me, so I\'m not afraid.'
          }
        },
        {
          id: 'b1_3', num: '1-3', title: 'Where does my help come from?', refs: 'Psalm 121:1-4', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Psalm+121&version=RNKSV',
          goal: 'I can ask and say where something comes from with 에서 and 에게서.',
          verses: [
            { ref: 'Psalm 121:1', ko: '내가 눈을 들어 산을 바라봐요. 내 도움은 어디에서 올까요?', roman: 'Naega nuneul deureo saneul barabwayo. Nae doumeun eodieseo olkkayo?', en: 'I lift my eyes and look at the mountains. Where will my help come from?',
              gloss: [["내가", "I (+ subject marker)"], ["눈을", "eyes (+ object marker)"], ["들어", "lift, and then", "들다", "-아/어: and then"], ["산을", "mountains (+ object marker)"], ["바라봐요", "look at", "바라보다", "polite present 해요"], ["내", "my"], ["도움은", "help (+ topic marker)"], ["어디에서", "from where"], ["올까요", "will (it) come?", "오다", "-(으)ㄹ까요: I wonder…?"]] },
            { ref: 'Psalm 121:2', ko: '내 도움은 하늘과 땅을 만드신 주님에게서 와요.', roman: 'Nae doumeun haneulgwa ttangeul mandeusin junimegeseo wayo.', en: 'My help comes from the Lord, who made heaven and earth.',
              gloss: [["내", "my"], ["도움은", "help (+ topic marker)"], ["하늘과", "heaven, sky and"], ["땅을", "earth, land (+ object marker)"], ["만드신", "who made (honorific)", "만들다", "honorific past, describing a noun (-(으)신)"], ["주님에게서", "from the Lord (에게서 = from a person)"], ["와요", "comes", "오다", "polite present 해요"]] },
            { ref: 'Psalm 121:3', ko: '주님은 네 발이 미끄러지지 않게 하세요. 너를 지키시는 분은 졸지 않으세요.', roman: 'Junimeun ne bari mikkeureojiji anke haseyo. Neoreul jikisineun buneun jolji aneuseyo.', en: 'He will not let your foot slip. The one who watches over you does not doze.',
              gloss: [["주님은", "the Lord (+ topic marker)"], ["네", "your (casual)"], ["발이", "foot (+ subject marker)"], ["미끄러지지", "slip", "미끄러지다", "-지, before 않다 (not)"], ["않게", "so that (it) does not"], ["하세요", "makes (honorific)", "하다", "honorific present -세요"], ["너를", "you (+ object marker)"], ["지키시는", "who watches over (honorific)", "지키다", "honorific -시- + -는: who…"], ["분은", "the one (honorific) + topic marker"], ["졸지", "doze", "졸다", "-지, before 않다 (not)"], ["않으세요", "does not (honorific)"]] },
            { ref: 'Psalm 121:4', ko: '이스라엘을 지키시는 분은 졸지도 않고 주무시지도 않아요.', roman: 'Iseuraereul jikisineun buneun joljido anko jumusijido anayo.', en: 'The one who watches over Israel neither dozes nor sleeps.',
              gloss: [["이스라엘을", "Israel (+ object marker)"], ["지키시는", "who watches over (honorific)"], ["분은", "the one (honorific) + topic marker"], ["졸지도", "not even doze (졸다 + -지도)"], ["않고", "not, and"], ["주무시지도", "nor sleep", "주무시다", "-지도 않다: not even"], ["않아요", "does not", "않다", "polite present 해요"]] }
          ],
          words: [
            ['눈', 'eye'],
            ['산', 'mountain'],
            ['도움', 'help'],
            ['하늘', 'sky, heaven'],
            ['땅', 'earth, land'],
            ['발', 'foot']
          ],
          grammar: {
            title: 'From where?: 에서 and 에게서',
            point: 'For places, “from” is 에서: 어디에서 와요? (where are you coming from?). For people it is 에게서 (written) or 한테서 (spoken): 주님에게서 와요. In speech 어디에서 is often shortened to 어디서.',
            rows: [
              ['어디에서 와요?', 'where are you coming from?'],
              ['미국에서 왔어요', 'I came from the US'],
              ['친구에게서 받았어요', 'I got it from a friend'],
              ['엄마한테서 들었어요', 'I heard it from my mom (spoken)']
            ],
            examples: [
              ['어디서 왔어요?', 'Where are you from?'],
              ['회사에서 오는 길이에요.', 'I\'m on my way from work.'],
              ['선생님에게서 편지가 왔어요.', 'A letter came from my teacher.']
            ],
            recognize: '-지 않다 (미끄러지지 않게, 졸지 않으세요) means “not…”, and -지도 않고 … -지도 않아요 means “neither … nor …”. Just notice them for now.',
            quiz: { q: 'How do you say “I got a gift from my friend”?', choices: ['친구에서 선물을 받았어요.', '친구에게서 선물을 받았어요.', '친구를 선물을 받았어요.'], answer: 1 }
          },
          talk: [
            {"kind": "Daily", "situation": "You meet someone new and want to ask where they are from.", "ko": "어디에서 왔어요?", "roman": "Eodieseo wasseoyo?", "en": "Where are you from?", "parts": [["어디에서", "from where"], ["왔어요", "(you) came (오다, past)"]], "explain": "Korean asks “where did you come from?” in the past tense: 어디에서 왔어요? Answer with the place + 에서 왔어요: 캐나다에서 왔어요. To someone older: 어디에서 오셨어요?", "more": [["고향이 어디예요?", "Where is your hometown?"], ["한국에 온 지 얼마나 됐어요?", "How long have you been in Korea?"]], "reply": ["캐나다에서 왔어요. 토론토요.", "I'm from Canada. Toronto."]},
            {"kind": "Daily", "situation": "A friend has a nice new bag. Ask where they got it.", "ko": "그 가방 어디서 샀어?", "roman": "Geu gabang eodiseo sasseo?", "en": "Where did you buy that bag?", "parts": [["그 가방", "that bag (near you)"], ["어디서", "where (short for 어디에서)"], ["샀어?", "did (you) buy? (사다, past, casual)"]], "explain": "어디서 is the everyday short form of 어디에서. 샀어 is the casual past of 사다 (to buy). If it was a gift, the answer uses 한테서 or 에게서: 언니한테서 받았어.", "more": [["이거 선물 받은 거야?", "Was this a gift?"], ["진짜 예쁘다!", "It's really pretty!"]], "reply": ["언니한테서 받았어.", "I got it from my older sister."]},
            {"kind": "Faith", "situation": "A friend asks how you keep going when life is hard.", "ko": "제 힘은 하나님에게서 와요.", "roman": "Je himeun hananimegeseo wayo.", "en": "My strength comes from God.", "parts": [["제 힘은", "my strength (+ topic marker)"], ["하나님에게서", "from God"], ["와요", "comes"]], "explain": "에게서 marks “from” a person. 제 is the humble “my”, used in polite speech. 힘 means strength or energy; 힘들다 (literally “strength enters”) means “to be hard, tiring”.", "more": [["기도하면 마음이 편해져요.", "When I pray, my heart calms down."], ["혼자서는 못 해요.", "I can't do it on my own."]], "reply": ["멋진 고백이네요.", "That's a beautiful thing to say."]},
            {"kind": "Faith", "situation": "Before a long trip, a church friend says goodbye to you.", "ko": "주님이 지켜 주실 거예요. 조심히 다녀오세요.", "roman": "Junimi jikyeo jusil geoyeyo. Josimhi danyeooseyo.", "en": "The Lord will watch over you. Have a safe trip.", "parts": [["주님이 지켜 주실 거예요", "the Lord will protect (you)"], ["조심히 다녀오세요", "go and come back safely"]], "explain": "다녀오세요 literally means “go and come back”, the standard send-off for someone leaving on a trip or for the day. The answer is 다녀올게요 (I'll be back).", "more": [["도착하면 연락 주세요.", "Let me know when you arrive."], ["기도할게요.", "I'll pray for you."]], "reply": ["네, 다녀올게요!", "Okay, see you when I'm back!"]}
          ],
          write: {
            prompt: 'Say where you are from, or who gave you something, using 에서 or 에게서.',
            frame: '저는 ___에서 왔어요. ___에게서 ___을/를 받았어요.',
            sample: '저는 미국에서 왔어요. 이 성경은 할머니에게서 받았어요.',
            sampleEn: 'I\'m from the US. I got this Bible from my grandmother.'
          }
        },
        {
          id: 'b1_4', num: '1-4', title: 'The one who keeps me', refs: 'Psalm 121:5-8', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Psalm+121&version=RNKSV',
          goal: 'I can say someone does something for me with -아/어 주다.',
          verses: [
            { ref: 'Psalm 121:5', ko: '주님은 너를 지키시는 분이에요. 주님은 네 오른쪽에서 그늘이 되어 주세요.', roman: 'Junimeun neoreul jikisineun bunieyo. Junimeun ne oreunjjogeseo geuneuri doeeo juseyo.', en: 'The Lord is the one who watches over you. The Lord is your shade at your right side.',
              gloss: [["주님은", "the Lord (+ topic marker)"], ["너를", "you (+ object marker)"], ["지키시는", "who watches over (honorific)"], ["분이에요", "is the one (honorific 분 + 이에요)"], ["네", "your (casual)"], ["오른쪽에서", "at the right side"], ["그늘이", "shade (+ 이, with 되다)"], ["되어 주세요", "becomes (it) for you, honorific", "되어 주다", "honorific present -세요"]] },
            { ref: 'Psalm 121:6', ko: '낮에는 해가, 밤에는 달이 너를 해치지 못할 거예요.', roman: 'Najeneun haega, bameneun dari neoreul haechiji motal geoyeyo.', en: 'The sun will not harm you by day, nor the moon by night.',
              gloss: [["낮에는", "in the daytime"], ["해가", "the sun (+ subject marker)"], ["밤에는", "at night"], ["달이", "the moon (+ subject marker)"], ["너를", "you (+ object marker)"], ["해치지", "harm", "해치다", "-지, before 못하다 (cannot)"], ["못할 거예요", "will not be able to", "못하다", "future -(으)ㄹ 거예요"]] },
            { ref: 'Psalm 121:7', ko: '주님은 모든 나쁜 일에서 너를 지키시고, 네 생명을 지켜 주실 거예요.', roman: 'Junimeun modeun nappeun ireseo neoreul jikisigo, ne saengmyeongeul jikyeo jusil geoyeyo.', en: 'The Lord will keep you from all harm and watch over your life.',
              gloss: [["주님은", "the Lord (+ topic marker)"], ["모든", "all, every"], ["나쁜", "bad"], ["일에서", "from things (일 + 에서)"], ["너를", "you (+ object marker)"], ["지키시고", "keeps (honorific), and", "지키다", "honorific -시- + -고: and"], ["네", "your (casual)"], ["생명을", "life (+ object marker)"], ["지켜 주실 거예요", "will protect (it) for you", "지켜 주다", "future, honorific -시-"]] },
            { ref: 'Psalm 121:8', ko: '주님은 네가 나갈 때도 들어올 때도, 지금부터 영원까지 너를 지켜 주실 거예요.', roman: 'Junimeun nega nagal ttaedo deureool ttaedo, jigeumbuteo yeongwonkkaji neoreul jikyeo jusil geoyeyo.', en: 'The Lord will watch over your going out and your coming in, from now on and forever.',
              gloss: [["주님은", "the Lord (+ topic marker)"], ["네가", "you (+ subject marker, casual)"], ["나갈", "go out", "나가다", "-(으)ㄹ before 때 (when)"], ["때도", "also when"], ["들어올", "come in", "들어오다", "-(으)ㄹ before 때 (when)"], ["지금부터", "from now on"], ["영원까지", "until forever"], ["너를", "you (+ object marker)"], ["지켜 주실 거예요", "will protect (you)", "지켜 주다", "future, honorific -시-"]] }
          ],
          words: [
            ['지키다', 'to keep, to protect'],
            ['그늘', 'shade'],
            ['낮', 'daytime'],
            ['밤', 'night'],
            ['생명', 'life'],
            ['영원', 'eternity']
          ],
          grammar: {
            title: 'Doing it for someone: -아/어 주다',
            point: 'Verb + 아/어 주다 means doing something for someone: 지켜 주다 = protect (for you), 되어 주다 = become (something) for you. In requests it becomes -아/어 주세요, and with respect for the doer, -아/어 주시다.',
            rows: [
              ['지켜 줘요', '(I) protect (you)'],
              ['도와줘요', '(I) help (you)'],
              ['기다려 주세요', 'please wait (for me)'],
              ['지켜 주실 거예요', '(he) will protect (you), honorific']
            ],
            examples: [
              ['제가 문 열어 줄게요.', 'I\'ll open the door for you.'],
              ['사진 좀 찍어 주세요.', 'Please take a picture for me.'],
              ['엄마가 김밥을 만들어 주셨어요.', 'My mom made gimbap for me.']
            ],
            recognize: '-지 못하다 (해치지 못할 거예요) means “cannot”, and N부터 N까지 (지금부터 영원까지) means “from … until …”. Just notice them for now.',
            quiz: { q: 'Which sentence means “Please wait for me”?', choices: ['기다려 주세요.', '기다리지 마세요.', '기다렸어요.'], answer: 0 }
          },
          talk: [
            {"kind": "Daily", "situation": "Your roommate is heading out. Ask them to pick something up for you.", "ko": "오는 길에 우유 좀 사다 줄래?", "roman": "Oneun gire uyu jom sada jullae?", "en": "Could you pick up some milk on your way back?", "parts": [["오는 길에", "on the way (back)"], ["우유 좀", "some milk"], ["사다 줄래?", "will you buy and bring it for me? (사다 주다)"]], "explain": "-아/어 줄래? is a casual “will you … for me?”. 사다 주다 means “buy and bring”. Politely: 사다 줄래요? or 사다 주실 수 있어요?", "more": [["돈은 내가 보내 줄게.", "I'll send you the money."], ["시간 없으면 괜찮아.", "If you don't have time, it's fine."]], "reply": ["응, 알았어. 사다 줄게.", "Sure, got it. I'll get it for you."]},
            {"kind": "Daily", "situation": "You are going on a trip. Ask your neighbor to look after your plant.", "ko": "여행 가는 동안 화분 좀 봐 주세요.", "roman": "Yeohaeng ganeun dongan hwabun jom bwa juseyo.", "en": "Please look after my plant while I'm traveling.", "parts": [["여행 가는 동안", "while (I) go on a trip (-는 동안: while)"], ["화분 좀", "my (potted) plant, please"], ["봐 주세요", "please look after it (보다 + -아 주다)"]], "explain": "봐 주다 literally means “look (at it) for me”, which is how Korean says “look after, keep an eye on”. -는 동안 means “while, during”.", "more": [["물은 일주일에 한 번 주면 돼요.", "Just water it once a week."], ["돌아오면 선물 사 올게요.", "I'll bring you a gift when I'm back."]], "reply": ["걱정 마세요. 잘 봐 줄게요.", "Don't worry. I'll take good care of it."]},
            {"kind": "Faith", "situation": "Someone in your small group starts a new job next week.", "ko": "새 직장에서도 주님이 지켜 주시길 기도할게요.", "roman": "Sae jikjangeseodo junimi jikyeo jusigil gidohalgeyo.", "en": "I'll pray that the Lord watches over you at your new job too.", "parts": [["새 직장에서도", "at the new workplace too"], ["주님이 지켜 주시길", "that the Lord protects (you) (-길: hoping that)"], ["기도할게요", "I'll pray"]], "explain": "-기를 (often shortened to -길) 기도하다 = to pray that…: 건강하시길 기도할게요 (I'll pray that you stay healthy). It is a very common church phrase.", "more": [["첫 출근 화이팅!", "Good luck on your first day!"], ["좋은 사람들 만나길 바라요.", "I hope you meet good people."]], "reply": ["감사해요. 많이 떨려요.", "Thank you. I'm really nervous."]},
            {"kind": "Faith", "situation": "Your small group says goodbye late in the evening. Wish each other a good night.", "ko": "오늘 밤도 평안히 주무세요.", "roman": "Oneul bamdo pyeonganhi jumuseyo.", "en": "Have a peaceful night tonight too.", "parts": [["오늘 밤도", "tonight too"], ["평안히", "peacefully"], ["주무세요", "please sleep (honorific of 자다)"]], "explain": "주무세요 is the honorific way to say “sleep”, used with elders and respectfully at church. To a friend, say 잘 자. 평안 (peace) is a word you will hear often at church: 평안하세요.", "more": [["좋은 꿈 꾸세요.", "Sweet dreams."], ["다음 주에 봬요.", "See you next week."]], "reply": ["네, 안녕히 주무세요.", "Yes, good night to you too."]}
          ],
          write: {
            prompt: 'Say what someone does for you, using -아/어 주다.',
            frame: '___이/가 저를 위해 ___아/어 주세요.',
            sample: '우리 엄마가 매일 저를 위해 기도해 주세요.',
            sampleEn: 'My mom prays for me every day.'
          }
        },
        {
          id: 'b1_5', num: '1-5', title: 'Trust with all your heart', refs: 'Proverbs 3:5-6, 4:23', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Proverbs+3%3B+Proverbs+4&version=RNKSV',
          goal: 'I can ask politely with -세요 and say “please don\'t” with -지 마세요.',
          verses: [
            { ref: 'Proverbs 3:5', ko: '온 마음으로 주님을 신뢰하세요. 내 생각에 기대지 마세요.', roman: 'On maeumeuro junimeul silloehaseyo. Nae saenggage gidaeji maseyo.', en: 'Trust the Lord with all your heart. Do not lean on your own understanding.',
              gloss: [["온", "whole, all"], ["마음으로", "with (your) heart (마음 + 으로)"], ["주님을", "the Lord (+ object marker 을)"], ["신뢰하세요", "trust (please)", "신뢰하다", "polite request -세요"], ["내", "my"], ["생각에", "on (my) thinking (생각 + 에)"], ["기대지", "lean", "기대다", "-지, before 마세요 (don't)"], ["마세요", "don't", "말다", "polite request: please don't"]] },
            { ref: 'Proverbs 3:6', ko: '무슨 일을 하든지 주님의 뜻을 구하세요. 그러면 주님이 가야 할 길을 보여 주실 거예요.', roman: 'Museun ireul hadeunji junimui tteuseul guhaseyo. Geureomyeon junimi gaya hal gireul boyeo jusil geoyeyo.', en: 'Whatever you do, seek his will, and he will show you which way to go.',
              gloss: [["무슨", "what, any"], ["일을", "thing, work (+ object marker)"], ["하든지", "whatever (you) do", "하다", "-든지: whatever, no matter"], ["주님의", "the Lord's (의 = of)"], ["뜻을", "will, meaning (+ object marker)"], ["구하세요", "seek (please)", "구하다", "polite request -세요"], ["그러면", "then, if so"], ["주님이", "the Lord (+ subject marker)"], ["가야 할", "that (you) should go (가다 + -아야 하다)"], ["길을", "way, path (+ object marker)"], ["보여 주실 거예요", "will show (you)", "보여 주다", "future -(으)ㄹ 거예요, with honorific -시-"]] },
            { ref: 'Proverbs 4:23', ko: '무엇보다 마음을 지키세요. 마음이 삶의 방향을 정하기 때문이에요.', roman: 'Mueotboda maeumeul jikiseyo. Maeumi salmui banghyangeul jeonghagi ttaemunieyo.', en: 'Above all else, guard your heart, because it sets the direction of your life.',
              gloss: [["무엇보다", "above all"], ["마음을", "heart (+ object marker)"], ["지키세요", "guard, keep (please)", "지키다", "polite request -세요"], ["마음이", "the heart (+ subject marker)"], ["삶의", "of life (삶 + 의)"], ["방향을", "direction (+ object marker)"], ["정하기", "deciding, setting", "정하다", "-기, before 때문이에요 (because)"], ["때문이에요", "it is because"]] }
          ],
          words: [
            ['신뢰하다', 'to trust'],
            ['마음', 'heart, mind'],
            ['기대다', 'to lean on'],
            ['뜻', 'will, meaning'],
            ['길', 'way, road, path'],
            ['지키다', 'to keep, to guard']
          ],
          grammar: {
            title: 'Please do / please don\'t: -세요 and -지 마세요',
            point: 'Verb stem + (으)세요 is a polite “please do”. For “please don\'t”, use stem + 지 마세요. This study translation writes the Bible\'s commands with these polite forms, the same ones you use every day.',
            rows: [
              ['믿으세요', 'please believe / trust'],
              ['믿지 마세요', 'please don\'t believe'],
              ['가세요', 'please go'],
              ['가지 마세요', 'please don\'t go'],
              ['걱정하지 마세요', 'please don\'t worry']
            ],
            examples: [
              ['걱정하지 마세요. 잘될 거예요.', 'Don\'t worry. It will go well.'],
              ['여기 앉으세요.', 'Please sit here.'],
              ['늦지 마세요.', 'Please don\'t be late.']
            ],
            recognize: 'The passage also has 하든지 (whatever you do) and 때문이에요 (it is because). Just notice them for now. -기 때문이에요 gives a reason at the end of a sentence.',
            quiz: { q: 'Which sentence means “Please don\'t worry”?', choices: ['걱정하세요.', '걱정하지 마세요.', '걱정했어요.'], answer: 1 }
          },
          talk: [
            {"kind": "Daily", "situation": "Your friend is nervous before a big job interview. Encourage them.", "ko": "너를 믿어. 잘할 거야.", "roman": "Neoreul mideo. Jalhal geoya.", "en": "I believe in you. You'll do great.", "parts": [["너를 믿어", "I believe in you (믿다 + -어, casual)"], ["잘할 거야", "you will do well (잘하다 + -(으)ㄹ 거야)"]], "explain": "Korean says “believe someone” with the object marker 을/를: 너를 믿어. -(으)ㄹ 거야 is the casual future, “will”. Politely: 믿어요, 잘할 거예요.", "more": [["힘내!", "Cheer up! You've got this!"], ["할 수 있어!", "You can do it!"], ["다 잘될 거야.", "Everything will turn out fine."]], "reply": ["고마워. 힘이 난다.", "Thanks. That gives me strength."]},
            {"kind": "Daily", "situation": "A friend hesitates to share a worry. Tell them they can trust you.", "ko": "나한테 다 말해도 돼.", "roman": "Nahante da malhaedo dwae.", "en": "You can tell me anything.", "parts": [["나한테", "to me (casual)"], ["다", "everything, all"], ["말해도 돼", "it's okay to say (-아/어도 돼)"]], "explain": "-아/어도 돼 means “it's okay to…” and gives permission. 한테 means “to (a person)” in speech; 에게 is the written version.", "more": [["무슨 일 있어?", "Is something wrong?"], ["아무한테도 말 안 할게.", "I won't tell anyone."], ["내가 들어 줄게.", "I'll listen."]], "reply": ["고마워. 사실은 요즘 좀 힘들어.", "Thanks. Actually, things are a bit hard lately."]},
            {"kind": "Faith", "situation": "In your small group, you share how you are doing lately.", "ko": "요즘 매일 하나님을 신뢰하는 법을 배우고 있어요.", "roman": "Yojeum maeil hananimeul silloehaneun beobeul baeugo isseoyo.", "en": "These days I'm learning to trust God every day.", "parts": [["요즘", "these days"], ["매일", "every day"], ["하나님을 신뢰하는 법을", "how to trust God (-는 법: the way of doing)"], ["배우고 있어요", "I am learning (-고 있다)"]], "explain": "-는 법 means “the way to do”, so 신뢰하는 법을 배우다 is “to learn how to trust”. -고 있어요 is “be -ing”. 하나님 is how most Korean Protestants say God; Catholics say 하느님.", "more": [["요즘 마음이 좀 무거워요.", "My heart is a bit heavy these days."], ["하나님을 더 신뢰하고 싶어요.", "I want to trust God more."], ["이 말씀이 큰 힘이 됐어요.", "This verse gave me great strength."]], "reply": ["나눠 줘서 고마워요.", "Thank you for sharing."]},
            {"kind": "Faith", "situation": "A church friend faces a big decision, like changing jobs.", "ko": "네 결정을 위해 같이 기도하자.", "roman": "Ne gyeoljeongeul wihae gachi gidohaja.", "en": "Let's pray together for your decision.", "parts": [["네 결정을", "your decision (네 = your, casual)"], ["위해", "for (the sake of)"], ["같이", "together"], ["기도하자", "let's pray (-자: casual “let's”)"]], "explain": "N을/를 위해 means “for the sake of N”. 기도하다 = to pray; 기도할게 = I'll pray. To someone older, say it politely: 같이 기도해요.", "more": [["하나님이 함께하실 거야.", "God will be with you."], ["너를 위해 기도할게.", "I'll pray for you."], ["지금 같이 기도할까?", "Shall we pray together now?"]], "reply": ["응, 고마워.", "Yeah, thank you."]}
          ],
          write: {
            prompt: 'Introduce someone you trust in one or two sentences, and say why.',
            frame: '저는 ___을/를 믿어요. 항상 ___기 때문이에요.',
            sample: '저는 엄마를 믿어요. 항상 제 말을 들어 주시기 때문이에요.',
            sampleEn: 'I trust my mom, because she always listens to me.'
          }
        },
        {
          id: 'b1_6', num: '1-6', title: 'The power of a word', refs: 'Proverbs 12:25, 15:1, 16:3', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Proverbs+12%3B+Proverbs+15%3B+Proverbs+16&version=RNKSV',
          goal: 'I can join two ideas with -지만 (but).',
          verses: [
            { ref: 'Proverbs 12:25', ko: '걱정은 마음을 무겁게 하지만, 따뜻한 말 한마디는 마음을 기쁘게 해요.', roman: 'Geokjeongeun maeumeul mugeopge hajiman, ttatteutan mal hanmadineun maeumeul gippeuge haeyo.', en: 'Worry weighs the heart down, but one kind word makes it glad.',
              gloss: [["걱정은", "worry (+ topic marker)"], ["마음을", "heart (+ object marker)"], ["무겁게", "heavy (-게: so that it is…)"], ["하지만", "makes, but", "하다", "-지만: but"], ["따뜻한", "warm, kind"], ["말", "word, speech"], ["한마디는", "one word (+ topic marker)"], ["기쁘게", "glad (-게: so that it is…)"], ["해요", "makes", "하다", "polite present 해요"]] },
            { ref: 'Proverbs 15:1', ko: '부드러운 대답은 화를 가라앉히지만, 거친 말은 화를 돋워요.', roman: 'Budeureoun daedabeun hwareul garaanchijiman, geochin mareun hwareul dodwoyo.', en: 'A gentle answer calms anger, but harsh words stir it up.',
              gloss: [["부드러운", "gentle, soft"], ["대답은", "answer (+ topic marker)"], ["화를", "anger (+ object marker)"], ["가라앉히지만", "calms, but", "가라앉히다", "-지만: but"], ["거친", "harsh, rough"], ["말은", "words (+ topic marker)"], ["돋워요", "stirs up", "돋우다", "polite present 해요"]] },
            { ref: 'Proverbs 16:3', ko: '하는 일을 주님께 맡기세요. 그러면 계획한 일이 이루어질 거예요.', roman: 'Haneun ireul junimkke matgiseyo. Geureomyeon gyehoekan iri irueojil geoyeyo.', en: 'Commit what you do to the Lord, and your plans will succeed.',
              gloss: [["하는", "that (you) do"], ["일을", "work (+ object marker)"], ["주님께", "to the Lord (께: honorific “to”)"], ["맡기세요", "entrust (please)", "맡기다", "polite request -세요"], ["그러면", "then, if so"], ["계획한", "that (you) planned"], ["일이", "things (+ subject marker)"], ["이루어질 거예요", "will come true", "이루어지다", "future -(으)ㄹ 거예요"]] }
          ],
          words: [
            ['걱정', 'worry'],
            ['말 한마디', 'a single word'],
            ['대답', 'answer'],
            ['화', 'anger'],
            ['맡기다', 'to entrust'],
            ['계획', 'plan']
          ],
          grammar: {
            title: 'A, but B: -지만',
            point: 'Add -지만 to a verb or adjective stem to say “…, but …”. Proverbs love this pattern: one half shows the harmful way, the other half the good way.',
            rows: [
              ['하지만', 'does, but / however'],
              ['어렵지만', 'it\'s hard, but'],
              ['작지만', 'it\'s small, but'],
              ['피곤하지만', 'I\'m tired, but']
            ],
            examples: [
              ['한국어는 어렵지만 재미있어요.', 'Korean is hard, but fun.'],
              ['비싸지만 맛있어요.', 'It\'s pricey, but delicious.'],
              ['피곤하지만 행복해요.', 'I\'m tired, but happy.']
            ],
            recognize: '-게 하다 (무겁게 하다, 기쁘게 하다) means “to make something…”. Just notice it for now.',
            quiz: { q: 'Which sentence means “It\'s small, but good”?', choices: ['작고 좋아요.', '작지만 좋아요.', '작아서 좋아요.'], answer: 1 }
          },
          talk: [
            {"kind": "Daily", "situation": "A friend had an argument and is still upset. Help them calm down.", "ko": "일단 진정하고 천천히 얘기해 봐.", "roman": "Ildan jinjeonghago cheoncheonhi yaegihae bwa.", "en": "First calm down, then tell me slowly.", "parts": [["일단", "first, for now"], ["진정하고", "calm down and (진정하다 + -고)"], ["천천히", "slowly"], ["얘기해 봐", "try telling me (-아/어 보다: try)"]], "explain": "-아/어 봐 means “try doing” and makes a suggestion gentle. 얘기 is the spoken form of 이야기 (story, talk).", "more": [["괜찮아, 내가 들어 줄게.", "It's okay, I'll listen."], ["많이 속상했겠다.", "You must have been really upset."]], "reply": ["고마워. 좀 나아졌어.", "Thanks. I feel a bit better."]},
            {"kind": "Daily", "situation": "A coworker looks discouraged after a hard meeting. Say something kind.", "ko": "오늘 정말 잘했어요. 너무 걱정하지 마세요.", "roman": "Oneul jeongmal jalhaesseoyo. Neomu geokjeonghaji maseyo.", "en": "You did really well today. Don't worry too much.", "parts": [["정말 잘했어요", "you did really well"], ["너무", "too much"], ["걱정하지 마세요", "please don't worry"]], "explain": "잘했어요 (you did well) is a warm compliment at work. -지 마세요 is “please don't”. With friends: 걱정하지 마.", "more": [["수고 많으셨어요.", "You worked really hard."], ["다음엔 더 잘될 거예요.", "Next time will go even better."]], "reply": ["감사해요. 힘이 나네요.", "Thanks. That cheers me up."]},
            {"kind": "Faith", "situation": "Someone in your small group says they are anxious about the future.", "ko": "걱정되는 일을 하나님께 맡겨 봐요.", "roman": "Geokjeongdoeneun ireul hananimkke matgyeo bwayo.", "en": "Try leaving what worries you with God.", "parts": [["걱정되는 일을", "the things that worry you"], ["하나님께", "to God (honorific 께)"], ["맡겨 봐요", "try entrusting (맡기다 + -아/어 보다)"]], "explain": "께 is the honorific form of 에게 / 한테 (to a person). Use it for God and for people you deeply respect. 맡겨 봐요 is a gentle suggestion: “try leaving it with…”.", "more": [["같이 기도할게요.", "I'll pray with you."], ["혼자 고민하지 마세요.", "Don't carry it alone."]], "reply": ["고마워요. 그렇게 해 볼게요.", "Thank you. I'll try that."]},
            {"kind": "Faith", "situation": "After church, thank a friend whose words encouraged you.", "ko": "지난주에 해 준 말이 정말 힘이 됐어요.", "roman": "Jinanjue hae jun mari jeongmal himi dwaesseoyo.", "en": "What you told me last week really encouraged me.", "parts": [["지난주에", "last week"], ["해 준 말이", "the words you said for me (-아/어 준: done for me)"], ["힘이 됐어요", "it gave me strength (힘 = strength, 되다 = become)"]], "explain": "힘이 되다 literally means “to become strength”, a common way to say something encouraged you. 해 준 말 = the words (you) said for me.", "more": [["덕분에 힘냈어요.", "Thanks to you, I found strength."], ["그 말씀이 계속 생각났어요.", "I kept thinking about that verse."]], "reply": ["정말요? 다행이에요.", "Really? I'm so glad."]}
          ],
          write: {
            prompt: 'Write a short kind word for someone having a hard day, using -지만.',
            frame: '___지만, ___.',
            sample: '오늘은 힘들지만, 내일은 더 좋을 거예요.',
            sampleEn: 'Today is hard, but tomorrow will be better.'
          }
        },
        {
          id: 'b1_7', num: '1-7', title: 'Plans and friends', refs: 'Proverbs 16:9, 17:17, 22:6, 27:17', ready: true,
          link: 'https://www.biblegateway.com/passage/?search=Proverbs+16%3B+Proverbs+17%3B+Proverbs+22%3B+Proverbs+27&version=RNKSV',
          goal: 'I can say “when…” with -(으)ㄹ 때.',
          verses: [
            { ref: 'Proverbs 16:9', ko: '사람은 마음으로 계획을 세우지만, 그 걸음을 이끄시는 분은 주님이에요.', roman: 'Sarameun maeumeuro gyehoegeul seujiman, geu georeumeul ikkeusineun buneun junimieyo.', en: 'People make plans in their hearts, but it is the Lord who guides their steps.',
              gloss: [["사람은", "people (+ topic marker)"], ["마음으로", "in (their) heart"], ["계획을", "plan (+ object marker)"], ["세우지만", "make, but", "세우다", "-지만: but"], ["그", "that, their"], ["걸음을", "steps (+ object marker)"], ["이끄시는", "who guides", "이끌다", "honorific -시- + -는: who…"], ["분은", "the one (honorific) + topic marker"], ["주님이에요", "is the Lord"]] },
            { ref: 'Proverbs 17:17', ko: '친구는 언제나 사랑하고, 형제는 어려울 때 돕기 위해 태어나요.', roman: 'Chinguneun eonjena saranghago, hyeongjeneun eoryeoul ttae dopgi wihae taeeonayo.', en: 'A friend loves at all times, and a brother is born to help in hard times.',
              gloss: [["친구는", "a friend (+ topic marker)"], ["언제나", "always, at all times"], ["사랑하고", "loves, and", "사랑하다", "-고: and"], ["형제는", "a brother (+ topic marker)"], ["어려울", "hard", "어렵다", "-(으)ㄹ before 때 (when), ㅂ irregular"], ["때", "when, time"], ["돕기", "helping", "돕다", "-기, before 위해 (in order to)"], ["위해", "in order to"], ["태어나요", "is born", "태어나다", "polite present 해요"]] },
            { ref: 'Proverbs 22:6', ko: '아이에게 가야 할 길을 가르치세요. 그러면 나이가 들어도 그 길을 떠나지 않을 거예요.', roman: 'Aiege gaya hal gireul gareuchiseyo. Geureomyeon naiga deureodo geu gireul tteonaji aneul geoyeyo.', en: 'Teach a child the way to go, and even when they grow old they will not leave it.',
              gloss: [["아이에게", "to a child (에게 = to a person)"], ["가야 할", "that (they) should go"], ["길을", "way, path (+ object marker)"], ["가르치세요", "teach (please)", "가르치다", "polite request -세요"], ["그러면", "then, if so"], ["나이가", "age (+ subject marker)"], ["들어도", "even when (it) grows", "들다", "-어도: even if (나이가 들다: grow old)"], ["그", "that"], ["떠나지", "leave", "떠나다", "-지, before 않다 (not)"], ["않을 거예요", "will not"]] },
            { ref: 'Proverbs 27:17', ko: '쇠는 쇠로 날카로워지고, 사람은 친구로 날카로워져요.', roman: 'Soeneun soero nalkarowojigo, sarameun chinguro nalkarowojyeoyo.', en: 'Iron is sharpened by iron, and a person is sharpened by a friend.',
              gloss: [["쇠는", "iron (+ topic marker)"], ["쇠로", "by iron (로 = by, with)"], ["날카로워지고", "becomes sharp, and", "날카로워지다", "-고: and"], ["사람은", "a person (+ topic marker)"], ["친구로", "by a friend"], ["날카로워져요", "becomes sharp", "날카로워지다", "polite present 해요"]] }
          ],
          words: [
            ['계획', 'plan'],
            ['걸음', 'step'],
            ['친구', 'friend'],
            ['형제', 'brother, sibling'],
            ['가르치다', 'to teach'],
            ['날카롭다', 'to be sharp']
          ],
          grammar: {
            title: 'When…: -(으)ㄹ 때',
            point: 'Stem + (으)ㄹ 때 means “when…”. After a vowel or ㄹ use ㄹ 때 (갈 때), after a consonant use 을 때 (먹을 때). ㅂ-irregular words change: 어렵다 → 어려울 때.',
            rows: [
              ['어려울 때', 'when it\'s hard'],
              ['갈 때', 'when (I) go'],
              ['먹을 때', 'when (I) eat'],
              ['어릴 때', 'when (I) was young'],
              ['힘들 때', 'when it\'s tough']
            ],
            examples: [
              ['힘들 때 친구에게 전화해요.', 'When it\'s tough, I call a friend.'],
              ['밥 먹을 때 기도해요.', 'I pray when I eat.'],
              ['어릴 때 서울에 살았어요.', 'I lived in Seoul when I was young.']
            ],
            recognize: 'The passage also has -기 위해 (돕기 위해, in order to help) and -아/어도 (들어도, even if). Just notice them for now.',
            quiz: { q: 'Which phrase means “when it\'s hard”?', choices: ['어려워서', '어려울 때', '어렵지만'], answer: 1 }
          },
          talk: [
            {"kind": "Daily", "situation": "A friend is moving this weekend. Offer to help.", "ko": "이사할 때 내가 도와줄게.", "roman": "Isahal ttae naega dowajulge.", "en": "I'll help you when you move.", "parts": [["이사할 때", "when (you) move (이사하다 + -ㄹ 때)"], ["내가", "I (casual, subject)"], ["도와줄게", "I'll help you (-ㄹ게)"]], "explain": "-(으)ㄹ 때 sets the time: 이사할 때 = when you move. -(으)ㄹ게 is a casual promise; politely, 도와줄게요, or 도와드릴게요 to someone older.", "more": [["필요하면 언제든 불러.", "Call me anytime you need me."], ["뭐 가져갈까?", "Should I bring anything?"]], "reply": ["진짜? 정말 고마워!", "Really? Thank you so much!"]},
            {"kind": "Daily", "situation": "Thank an old friend who always stands by you.", "ko": "힘들 때 항상 옆에 있어 줘서 고마워.", "roman": "Himdeul ttae hangsang yeope isseo jwoseo gomawo.", "en": "Thank you for always being by my side when things are hard.", "parts": [["힘들 때", "when it's hard"], ["항상", "always"], ["옆에 있어 줘서", "because you stayed by my side (-아/어 줘서: because you did it for me)"], ["고마워", "thank you (casual)"]], "explain": "-아/어 줘서 고마워 = thank you for doing… for me. It is one of the most useful thank-you patterns: 와 줘서 고마워 (thanks for coming).", "more": [["너 같은 친구가 있어서 다행이야.", "I'm lucky to have a friend like you."], ["와 줘서 고마워.", "Thanks for coming."]], "reply": ["당연하지. 우리 친구잖아.", "Of course. We're friends, aren't we?"]},
            {"kind": "Faith", "situation": "In your small group, share what you are praying about these days.", "ko": "요즘 진로를 위해 기도하고 있어요.", "roman": "Yojeum jilloreul wihae gidohago isseoyo.", "en": "These days I'm praying about my future path.", "parts": [["요즘", "these days"], ["진로를 위해", "for my future path (진로 = career, life path)"], ["기도하고 있어요", "I am praying"]], "explain": "진로 means your future direction, often study or career. N을/를 위해 기도하다 = to pray for N. You can swap in 가족 (family) or 건강 (health).", "more": [["좋은 길로 인도해 주시면 좋겠어요.", "I hope he leads me on a good path."], ["기도 제목이 있어요.", "I have a prayer request."]], "reply": ["저도 같이 기도할게요.", "I'll pray with you too."]},
            {"kind": "Faith", "situation": "You meet a newer believer. Encourage them to grow together with you.", "ko": "우리 서로 도우면서 같이 자라요.", "roman": "Uri seoro doumyeonseo gachi jarayo.", "en": "Let's help each other and grow together.", "parts": [["우리", "we, us"], ["서로", "each other"], ["도우면서", "while helping (돕다 + -(으)면서)"], ["같이 자라요", "let's grow together"]], "explain": "-(으)면서 means “while (doing)”. 돕다 is ㅂ-irregular: 도와요, 도우면서. 자라다 = to grow (up); a 해요체 ending can also mean “let's” as a suggestion.", "more": [["궁금한 거 있으면 언제든 물어봐요.", "If you have questions, ask anytime."], ["다음 주에 같이 성경 읽을래요?", "Want to read the Bible together next week?"]], "reply": ["네, 좋아요. 감사해요!", "Yes, I'd like that. Thank you!"]}
          ],
          write: {
            prompt: 'Write about someone who helps you when things are hard, using -(으)ㄹ 때.',
            frame: '___ 때 ___이/가 도와줘요.',
            sample: '힘들 때 제 친구 민수가 도와줘요.',
            sampleEn: 'When things are hard, my friend Minsu helps me.'
          }
        }
      ]
    },
    { id: 'u2', num: 2, title: 'The Sermon on the Mount', focus: 'Requests and commands', refs: 'Matthew 5:1-16, 6:5-15, 6:25-34, 7:7-12, 7:24-27' },
    { id: 'u3', num: 3, title: 'Scenes from Mark', focus: 'Telling stories in the past tense', refs: 'Mark 1:14-20, 2:1-12, 4:35-41, 5:21-43, 10:46-52' },
    { id: 'u4', num: 4, title: 'Parables and encounters in Luke', focus: 'Linking sentences, dialogue', refs: 'Luke 10:25-37, 10:38-42, 15:1-10, 15:11-32, 19:1-10' },
    { id: 'u5', num: 5, title: 'Conversations in John', focus: 'Asking questions, keeping a conversation going', refs: 'John 2:1-11, 3:1-21, 4:7-26, 11:17-44, 21:1-17' },
    { id: 'u6', num: 6, title: 'Community and letters', focus: 'Honorific and humble speech', refs: 'Acts 2:42-47, 16:25-34 · Romans 12:9-21 · 1 Corinthians 13 · Ephesians 4:25-32 · Philippians 4:4-13 · Colossians 3:12-17 · James 1:19-27 · 1 John 4:7-12' },
    { id: 'u7', num: 7, title: 'Christmas and Easter', focus: 'Reading a longer story', refs: 'Luke 2:1-20 · Matthew 28:1-10 · Luke 24:13-35' },
    { id: 'u8', num: 8, title: 'Hope and decisions', focus: 'Future and “if” sentences', refs: 'Genesis 12:1-4 · Joshua 1:9 · Ruth 1:6-18 · Psalm 139:1-12 · Isaiah 40:28-31 · Jeremiah 29:11' }
  ]
};
