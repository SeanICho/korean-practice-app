// Bible reading course data.
// Published Korean Bibles (개역개정, 새번역, 쉬운성경 …) need the publisher's permission to reprint,
// so the Korean text here is this app's OWN plain modern study translation, written in polite 해요체
// (commands as -세요) so learners meet the forms they use every day. The English is also the app's own.
// Never paste text from a published translation into this file. ready:false items are planned, without text.
window.BIBLE = {
  credit: 'Korean text: this app\'s own plain modern study translation, not a published Bible such as 개역개정, 새번역 or 쉬운성경. English: also the app\'s own translation.',
  // Predicate dictionary: dictionary form → [English meaning, forms: polite 해요 / past / future / formal 합니다 / please -세요]
  verbs: {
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
    "들다": ["to enter; 나이가 들다: to grow older", ["들어요", "들었어요", "들 거예요", "듭니다", "드세요"]],
    "떠나다": ["to leave", ["떠나요", "떠났어요", "떠날 거예요", "떠납니다", "떠나세요"]],
    "날카로워지다": ["to become sharp (날카롭다 sharp + -아/어지다 become)", ["날카로워져요", "날카로워졌어요", "날카로워질 거예요", "날카로워집니다", "날카로워지세요"]]
  },
  units: [
    {
      id: 'u1', num: 1, title: 'Short psalms and proverbs', focus: 'Polite requests and everyday endings',
      lessons: [
        { id: 'b1_1', num: '1-1', title: 'The Lord is my shepherd', refs: 'Psalm 23:1-3', link: 'https://www.biblegateway.com/passage/?search=Psalm+23&version=RNKSV', ready: false },
        { id: 'b1_2', num: '1-2', title: 'Even in the darkest valley', refs: 'Psalm 23:4-6', link: 'https://www.biblegateway.com/passage/?search=Psalm+23&version=RNKSV', ready: false },
        { id: 'b1_3', num: '1-3', title: 'Where does my help come from?', refs: 'Psalm 121:1-4', link: 'https://www.biblegateway.com/passage/?search=Psalm+121&version=RNKSV', ready: false },
        { id: 'b1_4', num: '1-4', title: 'The one who keeps me', refs: 'Psalm 121:5-8', link: 'https://www.biblegateway.com/passage/?search=Psalm+121&version=RNKSV', ready: false },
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
