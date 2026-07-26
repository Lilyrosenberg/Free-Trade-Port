const policyData = {
  zh: [
    {
      title: '政策一：创新服务支持',
      summary: '围绕自贸港建设，提供企业创新服务与跨境合作支持，推动产业升级。',
      link: 'https://example.com/policy-1'
    },
    {
      title: '政策二：人才引进扶持',
      summary: '着重引进高层次人才和科研团队，优化区域创新生态环境。',
      link: 'https://example.com/policy-2'
    },
    {
      title: '政策三：国际合作平台',
      summary: '加强与海外高校和机构的合作，打造开放共享的国际交流平台。',
      link: 'https://example.com/policy-3'
    }
  ],
  en: [
    {
      title: 'Policy I: Innovation Service Support',
      summary: 'Centered on the construction of the free trade port, it provides enterprise innovation services and cross-border cooperation support to promote industrial upgrading.',
      link: 'https://example.com/policy-1'
    },
    {
      title: 'Policy II: Talent Attraction Support',
      summary: 'Focuses on introducing high-level talent and research teams to optimize the regional innovation ecosystem.',
      link: 'https://example.com/policy-2'
    },
    {
      title: 'Policy III: International Cooperation Platform',
      summary: 'Strengthens collaboration with overseas universities and institutions to build an open and shared international exchange platform.',
      link: 'https://example.com/policy-3'
    }
  ]
};

const schoolData = {
  zh: [
    {
      name: '某大学',
      demand: '希望了解自贸港政策对跨境课程的支持方式。',
      difficulty: '缺少对政策落地细节的系统梳理。'
    },
    {
      name: '某职业院校',
      demand: '希望获得实习与产业对接机会。',
      difficulty: '对校企合作资源整合能力不足。'
    },
    {
      name: '某研究型院校',
      demand: '希望推进国际合作项目与联合培养。',
      difficulty: '在项目申报和跨境沟通上存在挑战。'
    },
    {
      name: '某师范类院校',
      demand: '希望探索中文与国际传播课程合作。',
      difficulty: '缺少成熟的外语教学资源支持。'
    },
    {
      name: '某医学院校',
      demand: '希望了解自贸港对医疗创新和国际交流的扶持。',
      difficulty: '政策理解偏窄，缺少案例支撑。'
    },
    {
      name: '某综合性大学',
      demand: '希望搭建跨境科研合作与人才培养项目。',
      difficulty: '项目管理和推进机制尚不完善。'
    }
  ],
  en: [
    {
      name: 'A Certain University',
      demand: 'Wants to understand how free trade port policies support cross-border curriculum development.',
      difficulty: 'Lacks a systematic summary of policy implementation details.'
    },
    {
      name: 'A Vocational College',
      demand: 'Wants to gain internship and industry-connection opportunities.',
      difficulty: 'Insufficient ability to integrate school-enterprise cooperation resources.'
    },
    {
      name: 'A Research University',
      demand: 'Wants to advance international cooperation projects and joint training.',
      difficulty: 'Faces challenges in project application and cross-border communication.'
    },
    {
      name: 'A Teacher Training College',
      demand: 'Wants to explore Chinese and international communication course collaboration.',
      difficulty: 'Lacks mature foreign language teaching resources.'
    },
    {
      name: 'A Medical College',
      demand: 'Wants to understand support for medical innovation and international exchange in the free trade port.',
      difficulty: 'Policy understanding is narrow and lacks case support.'
    },
    {
      name: 'A Comprehensive University',
      demand: 'Wants to build cross-border scientific research cooperation and talent cultivation projects.',
      difficulty: 'Project management and promotion mechanisms are still under development.'
    }
  ]
};

const vocabData = [
  {
    word: 'welcome',
    chinese: '欢迎',
    example: 'Welcome to Hainan!',
    translation: '欢迎来到海南！',
    tone: 'bg-sky-100 text-sky-700'
  },
  {
    word: 'visitor',
    chinese: '游客、访客',
    example: 'The visitor is my friend.',
    translation: '这位游客是我的朋友。',
    tone: 'bg-emerald-100 text-emerald-700'
  },
  {
    word: 'hometown',
    chinese: '家乡',
    example: 'This is my hometown.',
    translation: '这是我的家乡。',
    tone: 'bg-amber-100 text-amber-700'
  },
  {
    word: 'local product',
    chinese: '当地产品、本地产品',
    example: 'This is a local product.',
    translation: '这是一个当地产品。',
    tone: 'bg-pink-100 text-pink-700'
  },
  {
    word: 'price',
    chinese: '价格',
    example: 'What is the price?',
    translation: '多少钱？',
    tone: 'bg-violet-100 text-violet-700'
  },
  {
    word: 'trade',
    chinese: '贸易、交易',
    example: 'Hainan trades with the world.',
    translation: '海南与世界进行贸易交流。',
    tone: 'bg-cyan-100 text-cyan-700'
  }
];

const dialogueData = [
  { role: 'A', english: 'Welcome to Hainan!', chinese: '欢迎来到海南！' },
  { role: 'B', english: 'Thank you! What is this?', chinese: '谢谢！这是什么？' },
  { role: 'A', english: 'This is a local product from my hometown.', chinese: '这是我家乡的本地产品。' },
  { role: 'B', english: 'How much is it?', chinese: '它多少钱？' },
  { role: 'A', english: 'It is 20 yuan.', chinese: '它20元。' }
];

const scenarioInfo = {
  title: 'Welcome to Hainan',
  subtitle: '六个关键词，围绕一个真实的小场景',
  background: '游客来到海南当地商店，与当地居民交流，并购买海南特色产品。'
};

const challengeOptions = [
  {
    label: 'coconut',
    sentence: 'This is a coconut from my hometown.',
    translated: '这是我家乡的椰子。'
  },
  {
    label: 'tea',
    sentence: 'This is local tea.',
    translated: '这是当地茶叶。'
  },
  {
    label: 'handicraft',
    sentence: 'This is a traditional handicraft.',
    translated: '这是传统手工艺品。'
  }
];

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
    policyDescription: '通过层层递进的卡片布局，让政策内容从“概览”过渡到“详情”，具备强烈的宣传册阅读感与滚动节奏。',
    policyTipTitle: '阅读建议',
    policyTipText: '向下滚动时，内容会像翻页一样逐步展开，适合汇报和展示。',
    schoolsLabel: '学校档案',
    schoolsTitle: '调研学校的需求与困境',
    schoolsDescription: '每一家学校都被置于专属档案卡片中，形成清晰的调研地图，适合做校际比较和汇总分析。',
    vocabLabel: '词汇播报',
    vocabTitle: '海南自贸港英语情境学习电子手册',
    vocabDescription: '将单词列表改写为一本互动式学习手册，围绕 Welcome to Hainan 场景完成词汇、对话与练习的翻页体验。',
    vocabStatus: '支持浏览器原生语音朗读',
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
    practiceCurrentLabel: 'current example'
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
    vocabDescription: 'Rewriting the vocabulary list into an interactive study manual, completing the page-turning experience of vocabulary, dialogue, and practice around the Welcome to Hainan scenario.',
    vocabStatus: 'Supports Browser Native Speech Playback',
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
    practiceCurrentLabel: 'current example'
  }
};

let currentBookPage = 0;
let currentLanguage = document.documentElement.dataset.language || 'zh';
let selectedChallenge = challengeOptions[0];

function renderPolicies() {
  const container = document.getElementById('policyList');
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

function getBookPageMarkup(pageIndex) {
  const text = i18nMap[currentLanguage];

  if (pageIndex === 0) {
    return `
      <div class="book-page">
        <div class="mb-4">
          <h3 class="text-xl font-semibold text-slate-900">${text.cardTitle}</h3>
          <p class="mt-1 text-sm text-slate-500">${text.cardSubtitle}</p>
        </div>
        <div class="grid gap-4 md:grid-cols-2">
          ${vocabData.map(item => `
            <div class="sticker-card ${item.tone} relative">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <div class="text-lg font-semibold">${item.word}</div>
                  <div class="mt-1 text-sm">${item.chinese}</div>
                </div>
                <button class="voice-btn relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-lg shadow-sm" type="button" data-utterance="${item.example}" aria-label="朗读${item.word}">🔊</button>
              </div>
              <div class="mt-3 rounded-xl bg-white/80 px-3 py-2 text-sm">
                <div class="font-medium text-slate-800">${item.example}</div>
                <div class="mt-1 text-slate-600">${item.translation}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (pageIndex === 1) {
    return `
      <div class="book-page">
        <div class="mb-4">
          <h3 class="text-xl font-semibold text-slate-900">${text.dialogueTitle}</h3>
          <p class="mt-1 text-sm text-slate-500">${text.dialogueSubtitle}</p>
        </div>
        <div class="space-y-4">
          ${dialogueData.map(item => {
            const words = item.english.split(/(\s+)/).filter(Boolean).map(token => {
              const isSpace = /^\s+$/.test(token);
              if (isSpace) {
                return token;
              }
              return `<span class="dialogue-word cursor-pointer rounded-md px-1 py-0.5 transition hover:bg-white/70 hover:text-blue-700" data-word="${token}">${token}</span>`;
            }).join('');

            return `
              <div class="dialogue-row ${item.role === 'A' ? 'justify-start' : 'justify-end'}">
                ${item.role === 'A' ? '<div class="dialogue-avatar bg-sky-200 text-sky-800">A</div>' : ''}
                <div class="dialogue-bubble ${item.role === 'A' ? 'bg-sky-100 text-sky-900' : 'role-b bg-emerald-100 text-emerald-900'}" data-full-sentence="${item.english}">
                  <div class="mb-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em]">${item.role}</div>
                  <div class="font-semibold leading-7">${words}</div>
                  <div class="mt-1 text-sm opacity-80">${item.chinese}</div>
                </div>
                ${item.role === 'B' ? '<div class="dialogue-avatar bg-emerald-200 text-emerald-800">B</div>' : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="book-page">
      <div class="mb-4">
        <h3 class="text-xl font-semibold text-slate-900">${text.practiceTitle}</h3>
        <p class="mt-1 text-sm text-slate-500">${text.practiceSubtitle}</p>
      </div>
      <div class="grid gap-4 md:grid-cols-3">
        ${challengeOptions.map(option => `
          <button type="button" class="practice-option rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm ${selectedChallenge.label === option.label ? 'ring-2 ring-blue-300' : ''}" data-utterance="${option.label}">
            <div class="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">${text.practiceWordLabel}</div>
            <div class="mt-2 text-lg font-semibold text-slate-900">${option.label}</div>
            <div class="mt-2 text-sm text-slate-600">${option.translated}</div>
          </button>
        `).join('')}
      </div>
      <div class="mt-5 rounded-2xl border border-blue-100 bg-sky-50 p-4">
        <div class="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">${text.practiceCurrentLabel}</div>
        <div class="mt-2 text-lg font-semibold text-slate-900">${selectedChallenge.sentence}</div>
        <div class="mt-2 text-sm text-slate-600">${selectedChallenge.translated}</div>
      </div>
    </div>
  `;
}

function renderVocabulary() {
  const container = document.getElementById('vocabList');
  const text = i18nMap[currentLanguage];

  container.innerHTML = `
    <div class="book-shell">
      <div class="mb-4 flex items-center justify-between gap-3">
        <div>
          <div class="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">${scenarioInfo.title}</div>
          <div class="text-sm text-slate-500">${text.bookTitle} 01 / 03</div>
        </div>
        <div class="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-sky-700">${currentLanguage === 'zh' ? '翻页阅读' : 'Page Turn Reading'}</div>
      </div>
      <div class="book-stage">
        <div id="bookViewport"></div>
      </div>
      <div class="mt-4 flex items-center justify-between gap-3">
        <button id="prevBookButton" class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-600" type="button">${text.pagePrev}</button>
        <div id="bookPageCounter" class="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">01 / 03</div>
        <button id="nextBookButton" class="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700" type="button">${text.pageNext}</button>
      </div>
    </div>
  `;

  const bookViewport = document.getElementById('bookViewport');
  const pageCounter = document.getElementById('bookPageCounter');
  const prevButton = document.getElementById('prevBookButton');
  const nextButton = document.getElementById('nextBookButton');

  function updateBookView() {
    bookViewport.innerHTML = getBookPageMarkup(currentBookPage);
    pageCounter.textContent = `${String(currentBookPage + 1).padStart(2, '0')} / 03`;

    bookViewport.querySelectorAll('[data-utterance]').forEach(button => {
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        speakWord(button.getAttribute('data-utterance'), button);
      });
    });

    bookViewport.querySelectorAll('.dialogue-word').forEach(word => {
      word.addEventListener('click', (event) => {
        event.stopPropagation();
        speakWord(word.getAttribute('data-word'), word);
      });
    });

    bookViewport.querySelectorAll('.dialogue-bubble').forEach(bubble => {
      bubble.addEventListener('click', (event) => {
        if (event.target.closest('.dialogue-word')) {
          return;
        }
        speakWord(bubble.getAttribute('data-full-sentence'), bubble);
      });
    });

    bookViewport.querySelectorAll('.practice-option').forEach(button => {
      button.addEventListener('click', () => {
        selectedChallenge = challengeOptions.find(item => item.label === button.getAttribute('data-utterance')) || challengeOptions[0];
        updateBookView();
      });
    });
  }

  prevButton.addEventListener('click', () => {
    currentBookPage = Math.max(currentBookPage - 1, 0);
    updateBookView();
  });

  nextButton.addEventListener('click', () => {
    currentBookPage = Math.min(currentBookPage + 1, 2);
    updateBookView();
  });

  updateBookView();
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

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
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
  renderVocabulary();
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
  renderVocabulary();
  initReveal();
  initParallax();
});

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("visible");

        }

    });

},{

    threshold:0.2

});


document.querySelectorAll(
".showcase-title, .showcase-desc,.route-track, .route-card"
)
.forEach(el=>observer.observe(el));