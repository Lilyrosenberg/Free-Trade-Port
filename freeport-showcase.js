const policyData = {
  zh: [
    {
      title: '政策一：创新智慧教育',
      summary: '海南教育系统紧扣教育强省建设目标，为自贸港建设筑牢教育根基、提供人才支持，彰显了海南教育高质量发展的强进动力。',
      link: 'https://edu.hainan.gov.cn/edu/zwdt/202604/16e9fcfe3ce34fc7862973e5cfbf3a60.shtml'
    },
    {
      title: '政策二：人才引进扶持',
      summary: '2025年海南省"四方之才"汇聚计划领军人才、团队人才、国际人才引进项目申报评审工作，围绕海南自贸港建设实际需要，聚焦四大主导产业和"五向图强。"',
      link: 'https://www.hnftp.gov.cn/xwzx/ywsd/202509/t20250918_3933292.html'
    },
    {
      title: '政策三：国际合作方案',
      summary: '《三年行动方案》从7方面谋划了30条重点举措，全链条全环节全过程提升涉外服务管理水平。',
      link: 'https://dofcom.hainan.gov.cn/dofcom/yshj/202607/b47539fae99b4249866bcb9a406f5bae.shtml'
    }
  ],
  en: [
    {
      title: 'Policy I: Innovative Smart Education',
      summary: 'Hainan\'s education system aligns with the goal of building a strong educational province, laying a solid foundation for the free trade port development and providing talent support, demonstrating the strong driving force of Hainan\'s high-quality education development.',
      link: 'https://edu.hainan.gov.cn/edu/zwdt/202604/16e9fcfe3ce34fc7862973e5cfbf3a60.shtml'
    },
    {
      title: 'Policy II: Talent Attraction Support',
      summary: 'In 2025, Hainan Province\'s "Four Directions Talent" gathering plan will focus on the introduction of leading talents, team talents, and international talents, with project application and review work centered around the actual needs of the Hainan Free Trade Port construction, focusing on four major leading industries and "Five Directions for Strengthening."',
      link: 'https://www.hnftp.gov.cn/xwzx/ywsd/202509/t20250918_3933292.html'
    },
    {
      title: 'Policy III: International Cooperation Initiative',
      summary: 'The "Three-Year Action Plan" outlines 30 key initiatives across 7 aspects, comprehensively enhancing the level of foreign-related services.',
      link: 'https://dofcom.hainan.gov.cn/dofcom/yshj/202607/b47539fae99b4249866bcb9a406f5bae.shtml'
    }
  ]
};

const schoolData = {
  zh: [
    { name: '屯昌藤寨中心小学', demand: '调研中', difficulty: '调研中' },
    { name: '新兴中心小学', demand: '调研中', difficulty: '调研中' },
    { name: '榕仔中心小学', demand: '调研中', difficulty: '调研中' },
    { name: '琼中乌石小学', demand: '调研中', difficulty: '调研中' },
    { name: '中平小学', demand: '调研中', difficulty: '调研中' },
    { name: '备用模块', demand: '策划中', difficulty: '策划中' }
  ],
  en: [
    { name: 'Tunchang Tengzhai Central Elementary School', demand: 'Currently conducting research', difficulty: 'Currently conducting research' },
    { name: 'Xinxing Central Elementary School', demand: 'Currently conducting research', difficulty: 'Currently conducting research' },
    { name: 'Rongzi Central Elementary School', demand: 'Currently conducting research', difficulty: 'Currently conducting research' },
    { name: 'Qiongzhong Wushi Elementary School', demand: 'Currently conducting research', difficulty: 'Currently conducting research' },
    { name: 'Zhongping Elementary School', demand: 'Currently conducting research', difficulty: 'Currently conducting research' },
    { name: 'Spare Module', demand: 'In the planning stages', difficulty: 'In the planning stages' }
  ]
};

// 场景目录：用于主页展示所有入口
const sceneCatalog = {
  zh: [
    {
      id: 'welcome',
      cover: '🏝️',
      title: 'Welcome to Hainan',
      description: '游客来到海南当地商店，与当地居民交流，并购买海南特色产品。',
      scenes_count: 1,
      template: 'lesson'
    },
    {
      id: 'LiBrocard',
      cover: '🧵',
      title: 'Trade Talk: Li Brocade',
      description: '走进海南黎锦，学习介绍文化产品和基础贸易表达。',
      scenes_count: 1,
      template: 'lesson'
    },
    {
      id: 'hainan',
      cover: '🌏',
      title: 'Know Hainan Free Trade Port',
      description: '认识海南自贸港，了解一扇通往世界的大门。',
      scenes_count: 1,
      template: 'showcase'
    },
    {
      id: 'hainan-backup',
      cover: '📖',
      title: 'Free Trade Port & Us',
      description: '了解海南自贸港会怎样影响我们的生活与未来。',
      scenes_count: 1,
      template: 'showcase'
    },
    {
  id: 'trade-dispute',
  cover: '⚖️',  // 或者用 '📖' 或其他你喜欢的图标
  title: 'TRADE DISPUTE',
  description: '通过一个贸易纠纷案例，了解沟通、规则与合作的重要性。',
  scenes_count: 1,
  template: 'showcase'  // 重要：必须是 'showcase'
}
  ],
  en: [
    {
      id: 'welcome',
      cover: '🏝️',
      title: 'Welcome to Hainan',
      description: 'A visitor comes to a local shop in Hainan, communicates with residents, and buys local specialties.',
      scenes_count: 1,
      template: 'lesson'
    },
    {
      id: 'LiBrocard',
      cover: '🧵',
      title: 'Trade Talk: Li Brocade',
      description: 'Learn to introduce Hainan Li brocade and practise practical trade expressions.',
      scenes_count: 1,
      template: 'lesson'
    },
    {
      id: 'hainan',
      cover: '🌏',
      title: 'Know Hainan Free Trade Port',
      description: 'Discover Hainan Free Trade Port, a gateway connecting the island with the world.',
      scenes_count: 1,
      template: 'showcase'
    },
    {
      id: 'hainan-backup',
      cover: '📖',
      title: 'Free Trade Port & Us',
      description: 'Discover how the Hainan Free Trade Port may shape our lives and future.',
      scenes_count: 1,
      template: 'showcase'
    },
    {
  id: 'trade-dispute',
  cover: '⚖️',
  title: 'TRADE DISPUTE',
  description: 'Explore how communication, rules, and cooperation can resolve a trade dispute.',
  scenes_count: 1,
  template: 'showcase'  // 重要：必须是 'showcase'
}
    
  ]
};

// 场景数据：每个场景包含自己的词汇、对话、练习
const scenesData = {
  welcome: {
   
      scenarioInfo: {
        title: 'My First Free Trade English ',
        subtitle: '六个关键词，围绕一个真实的小场景',
        background: '游客来到海南当地商店，与当地居民交流，并购买海南特色产品。'
      },
      vocabData: [
        { word: 'welcome', chinese: '欢迎', example: 'Welcome to Hainan!', translation: '欢迎来到海南！', tone: 'bg-sky-100 text-sky-700' },
        { word: 'visitor', chinese: '游客、访客', example: 'The visitor is my friend.', translation: '这位游客是我的朋友。', tone: 'bg-emerald-100 text-emerald-700' },
        { word: 'hometown', chinese: '家乡', example: 'This is my hometown.', translation: '这是我的家乡。', tone: 'bg-amber-100 text-amber-700' },
        { word: 'local product', chinese: '当地产品、本地产品', example: 'This is a local product.', translation: '这是一个当地产品。', tone: 'bg-pink-100 text-pink-700' },
        { word: 'price', chinese: '价格', example: 'What is the price?', translation: '多少钱？', tone: 'bg-violet-100 text-violet-700' },
        { word: 'trade', chinese: '贸易、交易', example: 'Hainan trades with the world.', translation: '海南与世界进行贸易交流。', tone: 'bg-cyan-100 text-cyan-700' }
      ],
      dialogueData: [
        { role: 'A', english: 'Welcome to Hainan!', chinese: '欢迎来到海南！' },
        { role: 'B', english: 'Thank you! What is this?', chinese: '谢谢！这是什么？' },
        { role: 'A', english: 'This is a local product from my hometown.', chinese: '这是我家乡的本地产品。' },
        { role: 'B', english: 'How much is it?', chinese: '它多少钱？' },
        { role: 'A', english: 'It is 20 yuan.', chinese: '它20元。' }
      ],
      challengeOptions: [
        { label: 'coconut', sentence: 'This is a coconut from my hometown.', translated: '这是我家乡的椰子。' },
        { label: 'tea', sentence: 'This is local tea.', translated: '这是当地茶叶。' },
        { label: 'handicraft', sentence: 'This is a traditional handicraft.', translated: '这是传统手工艺品。' }
      ]
 
  },
  LiBrocard:{
   
    scenarioInfo:{
      title:'Trade Talk:Li Brocard',
      subtitle:'从海南本地文化出发，学习更专业一点的英语贸易表达',
      background:'走进海南黎锦，学会介绍文化产品。'
    },
    vocabData:[
    {word:'Li Brocade',chinese:'黎锦',example:'This is Li brocade from Hainan.',translation:'这是海南黎锦。',tone:'bg-sky-100 text-sky-700',emoji:'🧵'},
      {word:'material',chinese:'材料',example:'It is made of cotton thread.',translation:'这种材料是棉纱。',tone:'bg-emerald-100 text-emerald-700',emoji:'🧶'},
      {word:'pattern',chinese:'图案',example:'The pattern tells a culture story.',translation:'这种图案讲述了一个文化故事。',tone:'bg-amber-100 text-amber-700',emoji:'🔶'},
      {word:'craftsmanship',chinese:'工艺',example:'It shows fine traditional craftsmanship.',translation:'这种工艺非常精致。',tone:'bg-pink-100 text-pink-700',emoji:'🪡'},
      {word:'unit price',chinese:'单价',example:'The unit price is 68 yuan.',translation:'这个产品的单价是68元。',tone:'bg-violet-100 text-violet-700',emoji:'🏷️'}
    ],
    dialogueData:[
      {role:'G',english:'Welcome to our Hainan cultural booth.',chinese:'欢迎来到我们的海南文化展台！'},
      {role:'V',english:'What is special about this scarf?',chinese:'这件围巾有什么特别的地方？'},
      {role:'G',english:'It is handmade,and the patterns carry stories of Li culture.',chinese:'它是手工制作的，图案承载了黎族文化的故事。'},
      {role:'V',english:'How much is one piece?',chinese:'一件多少钱？'},
      {role:'G',english:'The unit price is 68 yuan.',chinese:'单价是68元。' }
    ],
    challengeOptions:[
      {label:'order quantity',sentence:'What is your order quantity?',translated:'你的订单数量是多少？',emoji:'📦'},
      {label:'customized design',sentence:'We can provide customized designs according to your needs.',translated:'我们可以根据您的需求提供定制设计。',emoji:'🎨'},
      {label:'look forward to',sentence:'We look forward to receiving your oeder.',translated:'我们期待收到您的订单。',emoji:'📨'},
      {label:'intangible cultural heritage',sentence:'Li brocade is an intangible cultural heritage of China.',translated:'黎锦是中国的非物质文化遗产。',emoji:'🏛️'},
      {label:'handmade textile',sentence:'This is a handmade textile from Hainan.',translated:'这是来自海南的手工纺织品。',emoji:'🧵'},
      {label:'overseas customer',sentence:'We have many overseas customers who love our products.',translated:'我们有很多海外客户喜欢我们的产品。',emoji:'🌍'},
      {label:'business partner',sentence:'We are looking for reliable business partners.',translated:'我们正在寻找可靠的商业合作伙伴。',emoji:'🤝'},
      {label:'wholesale price',sentence:'We offer competitive wholesale prices for bulk orders.',translated:'我们为大宗订单提供有竞争力的批发价格。',emoji:'💰'}
    ]

  
}
}

// 获取当前场景数据的辅助函数
function getCurrentScene() {
  const params = new URLSearchParams(window.location.search);
  const sceneId = params.get('scene') || 'welcome';
  const sceneData = scenesData[sceneId];
  if (sceneData && sceneData[currentLanguage]) {
    return { id: sceneId, ...sceneData[currentLanguage] };
  }
  const fallback = scenesData['welcome'][currentLanguage];
  return { id: 'welcome', ...fallback };
}

const i18nMap = {
  zh: {
    navPolicy: '政策叙事',
    navSchools: '学校档案',
    navVocabulary: '词汇播报',
    heroTag: '高级数字展示平台',
    heroTitle: '琼乡语研·潮起自贸',
    heroDesc: '将政策信息、学校调研和语汇学习融合为一场流动的电子宣传册，让内容在浏览中自然展开，呈现出现代政府信息平台的专业感与视觉层级。',
    heroPrimaryButton: '进入政策叙事',
    heroSecondaryButton: '查看学校档案',
    policyLabel: '政策叙事',
    policyTitle: '电子宣传册式政策展示',
    policyDescription: '通过层层递进的卡片布局，让政策内容从"概览"过渡到"详情"，具备强烈的宣传册阅读感与滚动节奏。',
    policyTipTitle: '阅读建议',
    policyTipText: '向下滚动时，内容会像翻页一样逐步展开，适合汇报和展示。',
    schoolsLabel: '学校档案',
    schoolsTitle: '调研学校的需求与困境',
    schoolsDescription: '每一家学校都被置于专属档案卡片中，形成清晰的调研地图，适合做校际比较和汇总分析。',
    vocabLabel: '词汇播报',
    vocabTitle: '海南自贸港英语情境学习电子手册',
    vocabDescription: '围绕多种场景完成词汇、对话与练习的翻页体验。',
    vocabStatus: '支持浏览器原生语音朗读',
    vocabEnter: '点击进入电子手册',
    bookTitle: '电子手册 ·',
    pagePrev: '上一页',
    pageNext: '下一页',
    cardTitle: '词汇卡册',
    cardSubtitle: '每个关键词都采用独立卡片，便于学习与回看',
    dialogueTitle: '对话展示',
    dialogueSubtitle: '角色A与角色B的情境对话',
    practiceTitle: '单词替换练习',
    practiceSubtitle: '选择并朗读对应单词，强化图片化记忆',
    practiceWordLabel: 'word',
    practiceCurrentLabel: 'current example',
    catalogTitle: '词汇场景目录',
    catalogDesc: '选择一个场景，开始你的英语学习之旅。',
    enterScene: '进入场景学习',
    scenesCount: '个场景'
  },
  en: {
    navPolicy: 'Policy Narrative',
    navSchools: 'School Profiles',
    navVocabulary: 'Vocabulary',
    heroTag: 'Advanced Digital Showcase Platform',
    heroTitle: 'Qiongxiang Language Research: The Tide Rises in the Free Trade Zone',
    heroDesc: 'Combining policy information, school research, and language learning into a flowing digital brochure, allowing the content to unfold naturally while presenting a modern, professional government information platform.',
    heroPrimaryButton: 'Enter Policy Narrative',
    heroSecondaryButton: 'View School Profiles',
    policyLabel: 'Policy Narrative',
    policyTitle: 'Digital Brochure-Style Policy Presentation',
    policyDescription: 'Through a layered card layout, policy content progresses from overview to detail, creating a strong brochure reading experience and scroll rhythm.',
    policyTipTitle: 'Reading Guide',
    policyTipText: 'As you scroll down, the content unfolds like turning pages, making it suitable for presentations and display.',
    schoolsLabel: 'School Profiles',
    schoolsTitle: 'Researching School Needs and Challenges',
    schoolsDescription: 'Each school is presented in its own profile card, forming a clear research map that is ideal for inter-school comparison and summary analysis.',
    vocabLabel: 'Vocabulary',
    vocabTitle: 'Hainan Free Trade Port English Scenario Study E-Manual',
    vocabDescription: 'Completing the page-turning experience of vocabulary, dialogue, and practice around the Welcome to Hainan scenario.',
    vocabStatus: 'Supports Browser Native Speech Playback',
    vocabEnter: 'Enter the E-Manual',
    bookTitle: 'E-Manual ·',
    pagePrev: 'Previous',
    pageNext: 'Next',
    cardTitle: 'Vocabulary Cards',
    cardSubtitle: 'Each keyword is presented as an independent card for easy review and study',
    dialogueTitle: 'Dialogue Display',
    dialogueSubtitle: 'A situational dialogue between Role A and Role B',
    practiceTitle: 'Word Replacement Practice',
    practiceSubtitle: 'Choose and pronounce the corresponding word to strengthen visual memorization',
    practiceWordLabel: 'word',
    practiceCurrentLabel: 'current example',
    catalogTitle: 'Vocabulary Scene Catalog',
    catalogDesc: 'Choose a scene to start your English learning journey.',
    enterScene: 'Enter Scene Learning',
    scenesCount: 'scenes'
  }
};

let currentLanguage = document.documentElement.dataset.language || 'zh';
let selectedChallenge = null;

const lessonText = {
  zh: {
    back: '返回首页',
    vocabulary: '场景词汇',
    vocabularyHint: '点击单词或喇叭按钮，听一听标准发音。',
    dialogue: '情境对话',
    dialogueHint: '点击英文句子或单词，练习完整表达与重点发音。',
    practice: '场景练习',
    practiceHint: '选择一个词汇，完成句子替换练习。',
    today: 'Today you\'ve learned',
    speak: '播放发音',
    choose: '选择词汇',
    currentExample: '当前句子'
  },
  en: {
    back: 'Back to Home',
    vocabulary: 'Scene Vocabulary',
    vocabularyHint: 'Click a word or the speaker button to hear its pronunciation.',
    dialogue: 'Situational Dialogue',
    dialogueHint: 'Click an English sentence or word to practise the full expression and key sounds.',
    practice: 'Scene Practice',
    practiceHint: 'Choose a vocabulary item to complete the sentence replacement exercise.',
    today: "Today you've learned",
    speak: 'Play pronunciation',
    choose: 'Choose a word',
    currentExample: 'Current sentence'
  }
};

function getLessonLanguage() {
  const language = new URLSearchParams(window.location.search).get('lang');
  return language === 'en' ? 'en' : currentLanguage;
}

function getLessonScene() {
  const sceneId = new URLSearchParams(window.location.search).get('scene') || 'welcome';
  const source = scenesData[sceneId] || scenesData.welcome;
  const language = getLessonLanguage();
  const localized = source[language] || source.zh || source.en || source;
  const catalogEntry = (sceneCatalog[language] || []).find(item => item.id === sceneId);
  const scenarioInfo = {
    emoji: catalogEntry?.cover || '🏝️',
    ...localized.scenarioInfo
  };

  if (language === 'en' && !source.en && catalogEntry) {
    scenarioInfo.title = catalogEntry.title;
    scenarioInfo.subtitle = 'Six key words around a real-life situation';
    scenarioInfo.background = catalogEntry.description;
  }

  return {
    id: sceneId,
    language,
    ...localized,
    scenarioInfo,
    vocabulary: localized.vocabulary || localized.vocabData || [],
    dialogue: localized.dialogue || localized.dialogueData || [],
    exercise: localized.exercise || localized.challengeOptions || []
  };
}

function renderPolicies() {
  const container = document.getElementById('policyList');
  if (!container) return;
  const activePolicyData = policyData[currentLanguage];
  const policyTag = currentLanguage === 'zh' ? '政策亮点' : 'Policy Highlights';
  const policyLink = currentLanguage === 'zh' ? '查看原文' : 'View Source';

  container.innerHTML = activePolicyData.map((item, index) => `
    <article class="reveal story-card rounded-[1.5rem] border border-slate-200 bg-white/85 p-6 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">${index + 1}</div>
        <span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">${policyTag}</span>
      </div>
      <h3 class="mt-4 text-xl font-semibold text-slate-900">${item.title}</h3>
      <p class="mt-3 text-sm leading-7 text-slate-600">${item.summary}</p>
      <a class="mt-5 inline-flex items-center rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600" href="${item.link}" target="_blank" rel="noopener noreferrer">${policyLink}</a>
    </article>
  `).join('');
}

function renderSchools() {
  const container = document.getElementById('schoolGrid');
  if (!container) return;
  const activeSchoolData = schoolData[currentLanguage];
  const fileLabel = currentLanguage === 'zh' ? '档案' : 'Profile';
  const demandLabel = currentLanguage === 'zh' ? '需求：' : 'Need:';
  const difficultyLabel = currentLanguage === 'zh' ? '困境：' : 'Challenge:';

  container.innerHTML = activeSchoolData.map((item, index) => `
    <article class="reveal story-card rounded-[1.5rem] border border-slate-200 bg-white/85 p-5 shadow-sm">
      <div class="mb-4 flex items-center justify-between">
        <div class="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-sm font-semibold text-white">${item.name.charAt(0)}</div>
        <span class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">${fileLabel} ${index + 1}</span>
      </div>
      <h4 class="text-lg font-semibold text-slate-900">${item.name}</h4>
      <div class="mt-3 space-y-2 text-sm leading-7 text-slate-600">
        <p><span class="font-semibold text-slate-800">${demandLabel}</span>${item.demand}</p>
        <p><span class="font-semibold text-slate-800">${difficultyLabel}</span>${item.difficulty}</p>
      </div>
    </article>
  `).join('');
}

function getDialogueWords(sentence) {
  return sentence.split(/(\s+)/).filter(Boolean).map(token => {
    if (/^\s+$/.test(token)) return token;
    return `<span class="lesson-word" data-word="${token}">${token}</span>`;
  }).join('');
}

function getVocabularyEmoji(item) {
  if (item.emoji) return item.emoji;
  const emojiMap = {
    welcome: '👋',
    visitor: '🧳',
    hometown: '🏝️',
    'local product': '🛍️',
    price: '🏷️',
    trade: '🤝'
  };
  return emojiMap[item.word] || '✦';
}

function getExerciseEmoji(item) {
  const emojiMap = {
    coconut: '🥥',
    tea: '🍵',
    handicraft: '🧶'
  };
  return item.emoji || emojiMap[item.label] || '✦';
}

function renderLessonPage() {
  const container = document.getElementById('lessonApp');
  if (!container) return;

  const scene = getLessonScene();
  const text = lessonText[scene.language];
  selectedChallenge = scene.exercise[0] || null;
  let exercisePage = 0;
  const exercisePageSize = 3;
  const exercisePageCount = Math.max(1, Math.ceil(scene.exercise.length / exercisePageSize));

  function getExercisePageMarkup() {
    const pageItems = scene.exercise.slice(exercisePage * exercisePageSize, (exercisePage + 1) * exercisePageSize);
    return pageItems.map(option => `
      <button class="lesson-practice-option ${selectedChallenge && selectedChallenge.label === option.label ? 'is-selected' : ''}" type="button" data-exercise-label="${option.label}">
        <span class="lesson-practice-emoji">${getExerciseEmoji(option)}</span>
        <strong>${option.label}</strong>
        <small>${option.translated}</small>
      </button>
    `).join('');
  }

  container.innerHTML = `
    <section class="lesson-hero lesson-reveal">
      <div class="lesson-hero-content">
        <a class="lesson-back lesson-reveal" style="--lesson-delay: 0ms" href="${scene.language === 'en' ? 'index-en.html' : 'index.html'}">← ${text.back}</a>
        <div class="lesson-hero-emoji lesson-reveal" style="--lesson-delay: 100ms" aria-hidden="true">${scene.scenarioInfo.emoji || '🏝️ ✈️ ☁️ 🥥 🍵 🚢'}</div>
        <p class="lesson-kicker lesson-reveal" style="--lesson-delay: 180ms">Hainan Free Trade Port English Learning</p>
        <h1 class="lesson-reveal" style="--lesson-delay: 260ms">${scene.scenarioInfo.title}</h1>
        <p class="lesson-subtitle lesson-reveal" style="--lesson-delay: 340ms">${scene.scenarioInfo.subtitle}</p>
        <p class="lesson-description lesson-reveal" style="--lesson-delay: 420ms">${scene.scenarioInfo.background}</p>
      </div>
    </section>

    <section class="lesson-section lesson-reveal" id="lesson-vocabulary">
      <div class="lesson-section-heading">
        <span class="lesson-index">01</span>
        <div><p class="lesson-kicker">Vocabulary</p><h2>${text.vocabulary}</h2><p>${text.vocabularyHint}</p></div>
      </div>
      <div class="lesson-vocabulary-grid">
        ${scene.vocabulary.map((item, index) => `
          <article class="lesson-vocab-card lesson-reveal" style="--lesson-delay: ${index * 80}ms">
            <div class="lesson-vocab-top"><span class="lesson-vocab-emoji">${getVocabularyEmoji(item)}</span><button class="lesson-speak" type="button" data-utterance="${item.word}" aria-label="${text.speak}">🔊</button></div>
            <h3>${item.word}</h3><p class="lesson-translation">${item.chinese}</p>
            <div class="lesson-example"><strong>${item.example}</strong><span>${item.translation}</span></div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="lesson-section lesson-reveal" id="lesson-dialogue">
      <div class="lesson-section-heading"><span class="lesson-index">02</span><div><p class="lesson-kicker">Dialogue</p><h2>${text.dialogue}</h2><p>${text.dialogueHint}</p></div></div>
      <div class="lesson-script">
        ${scene.dialogue.map((item, index) => `
          <article class="lesson-line lesson-reveal ${index % 2 ? 'lesson-line-alt' : ''}" style="--lesson-delay: ${index * 100}ms">
            <div class="lesson-role">${item.role}</div>
            <div class="lesson-line-body"><div class="lesson-line-label">${item.role}</div><div class="lesson-sentence" data-full-sentence="${item.english}">${getDialogueWords(item.english)}</div><p>${item.chinese}</p></div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="lesson-section lesson-reveal" id="lesson-practice">
      <div class="lesson-section-heading"><span class="lesson-index">03</span><div><p class="lesson-kicker">Practice</p><h2>${text.practice}</h2><p>${text.practiceHint}</p></div></div>
      <div class="lesson-practice-card">
        <div class="lesson-practice-options" id="lessonPracticeOptions"></div>
        <div class="lesson-current-example"><span>${text.currentExample}</span><strong id="lessonCurrentSentence">${selectedChallenge ? selectedChallenge.sentence : ''}</strong><p id="lessonCurrentTranslation">${selectedChallenge ? selectedChallenge.translated : ''}</p><button class="lesson-speak" type="button" data-current-sentence aria-label="${text.speak}">🔊</button></div>
        <div class="lesson-practice-pagination">
          <button class="lesson-page-button" id="lessonPracticePrev" type="button">←</button>
          <span id="lessonPracticeCounter">01 / ${String(exercisePageCount).padStart(2, '0')}</span>
          <button class="lesson-page-button" id="lessonPracticeNext" type="button">→</button>
        </div>
      </div>
    </section>

  `;

  bindLessonInteractions(container, scene, text, {
    getExercisePageMarkup,
    getExercisePageCount: () => exercisePageCount,
    getExercisePage: () => exercisePage,
    setExercisePage: page => { exercisePage = page; }
  });
}

function bindLessonInteractions(container, scene, text, exercisePager) {
  const speakTargets = container.querySelectorAll('[data-utterance]');
  speakTargets.forEach(button => button.addEventListener('click', () => speakWord(button.dataset.utterance, button)));

  container.querySelectorAll('.lesson-word').forEach(word => word.addEventListener('click', event => {
    event.stopPropagation();
    speakWord(word.dataset.word, word);
  }));

  container.querySelectorAll('.lesson-sentence').forEach(sentence => sentence.addEventListener('click', event => {
    if (event.target.closest('.lesson-word')) return;
    speakWord(sentence.dataset.fullSentence, sentence);
  }));

  const currentSentence = container.querySelector('#lessonCurrentSentence');
  const currentTranslation = container.querySelector('#lessonCurrentTranslation');
  const currentButton = container.querySelector('[data-current-sentence]');
  const optionsContainer = container.querySelector('#lessonPracticeOptions');
  const previousButton = container.querySelector('#lessonPracticePrev');
  const nextButton = container.querySelector('#lessonPracticeNext');
  const pageCounter = container.querySelector('#lessonPracticeCounter');

  function updateExercisePage() {
    optionsContainer.innerHTML = exercisePager.getExercisePageMarkup();
    const page = exercisePager.getExercisePage();
    const pageCount = exercisePager.getExercisePageCount();
    pageCounter.textContent = `${String(page + 1).padStart(2, '0')} / ${String(pageCount).padStart(2, '0')}`;
    previousButton.hidden = page === 0;
    nextButton.hidden = page === pageCount - 1;

    optionsContainer.querySelectorAll('[data-exercise-label]').forEach(button => button.addEventListener('click', () => {
      selectedChallenge = scene.exercise.find(item => item.label === button.dataset.exerciseLabel) || scene.exercise[0];
      currentSentence.textContent = selectedChallenge.sentence;
      currentTranslation.textContent = selectedChallenge.translated;
      currentButton.dataset.utterance = selectedChallenge.sentence;
      optionsContainer.querySelectorAll('[data-exercise-label]').forEach(item => item.classList.toggle('is-selected', item === button));
    }));
  }

  previousButton.addEventListener('click', () => {
    exercisePager.setExercisePage(Math.max(exercisePager.getExercisePage() - 1, 0));
    updateExercisePage();
  });
  nextButton.addEventListener('click', () => {
    exercisePager.setExercisePage(Math.min(exercisePager.getExercisePage() + 1, exercisePager.getExercisePageCount() - 1));
    updateExercisePage();
  });
  updateExercisePage();
  currentButton.addEventListener('click', () => speakWord(currentButton.dataset.utterance, currentButton));
}

/**
 * 渲染场景目录函数
 * 根据当前语言设置，动态生成并渲染场景卡片列表
 */
function renderSceneCatalog() {
  // 获取场景网格容器元素
  const container = document.getElementById('sceneGrid');
  // 如果容器不存在则直接返回
  if (!container) return;
  // 获取当前语言对应的国际化文本
  const text = i18nMap[currentLanguage];
  // 获取当前语言对应的场景目录数据
  const catalog = sceneCatalog[currentLanguage];
  // 将场景数据转换为HTML字符串并插入容器
  container.innerHTML = catalog.map((scene, index) => `
    <a href="${scene.template === 'showcase' ? 'showcase.html' : 'lesson.html'}?lang=${currentLanguage}&scene=${encodeURIComponent(scene.id)}" class="reveal story-card group block rounded-[1.5rem] border border-slate-200 bg-white/85 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div class="mb-4 flex items-center justify-between">
        <div class="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-lg shadow-sm">
          ${scene.cover}
        </div>
        <span class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Scene ${String(index + 1).padStart(2, '0')}</span>
      </div>
      <h4 class="text-lg font-semibold text-slate-900">${scene.title}</h4>
      <p class="mt-2 text-sm leading-6 text-slate-600">${scene.description}</p>
      <div class="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-600 transition group-hover:text-blue-700">
        ${text.enterScene}
        <span class="transition group-hover:translate-x-1">→</span>
      </div>
    </a>
  `).join('');
}

function speakWord(word, targetElement = null) {
  if (!('speechSynthesis' in window)) {
    alert(currentLanguage === 'zh' ? '当前浏览器不支持 Web Speech API。' : 'The current browser does not support the Web Speech API.');
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = 'en-US';
  utterance.rate = 0.92;

  if (targetElement) {
    targetElement.classList.add('is-playing');
    utterance.onend = () => {
      targetElement.classList.remove('is-playing');
    };
  }

  window.speechSynthesis.speak(utterance);
}

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.reveal, .lesson-reveal').forEach(el => observer.observe(el));
}

function applyLanguage(language) {
  currentLanguage = language;
  document.title = language === 'zh' ? '教育信息平台' : 'Education Information Platform';

  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (i18nMap[language][key]) {
      element.textContent = i18nMap[language][key];
    }
  });

  const toggleButton = document.getElementById('languageToggle');
  if (toggleButton) {
    toggleButton.textContent = language === 'zh' ? 'EN' : '中文';
  }

  renderPolicies();
  renderSchools();
  renderSceneCatalog();
}

function initParallax() {
  const layers = document.querySelectorAll('[data-parallax]');
  const update = () => {
    const scrollY = window.scrollY;
    layers.forEach(layer => {
      const speed = parseFloat(layer.getAttribute('data-parallax') || '0.08');
      layer.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
    });
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

window.addEventListener('DOMContentLoaded', () => {
  renderPolicies();
  renderSchools();
  renderSceneCatalog();
  renderLessonPage();
  initReveal();
  initParallax();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(
  ".showcase-title, .showcase-desc,.route-track, .route-card,.main-section"
).forEach(el => observer.observe(el));
