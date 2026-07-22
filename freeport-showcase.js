const policyData = [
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
];

const schoolData = [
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
];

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

const scenarioInfo = {
  title: 'Welcome to Hainan',
  subtitle: '六个关键词，围绕一个真实的小场景',
  background: '游客来到海南当地商店，与当地居民交流，并购买海南特色产品。'
};

let currentBookPage = 0;
let selectedChallenge = challengeOptions[0];

function renderPolicies() {
  const container = document.getElementById('policyList');
  container.innerHTML = policyData.map((item, index) => `
    <article class="reveal story-card rounded-[1.5rem] border border-slate-200 bg-white/85 p-6 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">${index + 1}</div>
        <span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">政策亮点</span>
      </div>
      <h3 class="mt-4 text-xl font-semibold text-slate-900">${item.title}</h3>
      <p class="mt-3 text-sm leading-7 text-slate-600">${item.summary}</p>
      <a class="mt-5 inline-flex items-center rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600" href="${item.link}" target="_blank" rel="noopener noreferrer">查看原文</a>
    </article>
  `).join('');
}

function renderSchools() {
  const container = document.getElementById('schoolGrid');
  container.innerHTML = schoolData.map((item, index) => `
    <article class="reveal story-card rounded-[1.5rem] border border-slate-200 bg-white/85 p-5 shadow-sm">
      <div class="mb-4 flex items-center justify-between">
        <div class="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-sm font-semibold text-white">${item.name.charAt(0)}</div>
        <span class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">档案 ${index + 1}</span>
      </div>
      <h4 class="text-lg font-semibold text-slate-900">${item.name}</h4>
      <div class="mt-3 space-y-2 text-sm leading-7 text-slate-600">
        <p><span class="font-semibold text-slate-800">需求：</span>${item.demand}</p>
        <p><span class="font-semibold text-slate-800">困境：</span>${item.difficulty}</p>
      </div>
    </article>
  `).join('');
}

function getBookPageMarkup(pageIndex) {
  if (pageIndex === 0) {
    return `
      <div class="book-page">
        <div class="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <div class="mb-4 inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-sky-700">学习场景</div>
            <h3 class="text-3xl font-semibold text-slate-900">${scenarioInfo.title}</h3>
            <p class="mt-3 text-sm text-slate-500">${scenarioInfo.subtitle}</p>
            <div class="mt-5 rounded-2xl border border-sky-100 bg-white px-4 py-4 text-sm leading-7 text-slate-600">
              ${scenarioInfo.background}
            </div>
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            ${vocabData.map((item, index) => `
              <div class="sticker-card ${item.tone}">
                <div class="text-sm font-semibold">${item.word}</div>
                <div class="mt-2 text-xs uppercase tracking-[0.2em]">${item.chinese}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (pageIndex === 1) {
    return `
      <div class="book-page">
        <div class="mb-4 flex items-center justify-between">
          <h3 class="text-xl font-semibold text-slate-900">场景展示</h3>
          <span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">电子手册页</span>
        </div>
        <div class="relative rounded-[1.6rem] border border-sky-100 bg-white p-5" style="min-height: 380px;">
          <div class="absolute left-5 top-5 rounded-2xl bg-sky-100 px-4 py-3 text-sm font-semibold text-sky-700">岛屿商店</div>
          <div class="absolute right-5 top-5 rounded-2xl bg-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-700">海南特色</div>
          <div class="absolute left-8 bottom-8 rounded-2xl bg-amber-100 px-4 py-3 text-sm font-semibold text-amber-700">欢迎交流</div>
          <div class="absolute right-8 bottom-8 rounded-2xl bg-pink-100 px-4 py-3 text-sm font-semibold text-pink-700">本地产品</div>
          <div class="mx-auto flex h-64 max-w-sm items-center justify-center rounded-[2rem] bg-gradient-to-br from-sky-100 to-cyan-50 text-center text-sm font-semibold text-slate-600 shadow-inner">
            场景图片 / 插图区域
          </div>
        </div>
      </div>
    `;
  }

  if (pageIndex === 2) {
    return `
      <div class="book-page">
        <div class="mb-4">
          <h3 class="text-xl font-semibold text-slate-900">对话展示</h3>
          <p class="mt-1 text-sm text-slate-500">角色A与角色B的情境对话</p>
        </div>
        <div class="space-y-3">
          ${dialogueData.map(item => `
            <div class="flex ${item.role === 'A' ? 'justify-start' : 'justify-end'}">
              <div class="dialogue-bubble ${item.role === 'A' ? 'bg-sky-100 text-sky-900' : 'bg-emerald-100 text-emerald-900'}">
                <div class="text-xs font-semibold uppercase tracking-[0.22em] mb-1">${item.role}</div>
                <div class="font-semibold">${item.english}</div>
                <div class="text-sm mt-1 opacity-80">${item.chinese}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (pageIndex === 3) {
    return `
      <div class="book-page">
        <div class="mb-4">
          <h3 class="text-xl font-semibold text-slate-900">词汇卡册</h3>
          <p class="mt-1 text-sm text-slate-500">每个关键词都采用独立卡片，便于学习与回看</p>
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

  if (pageIndex === 4) {
    return `
      <div class="book-page">
        <div class="mb-4">
          <h3 class="text-xl font-semibold text-slate-900">挑战一下</h3>
          <p class="mt-1 text-sm text-slate-500">把 local product 替换为其他海南场景词，重新完成对话</p>
        </div>
        <div class="rounded-[1.4rem] border border-slate-200 bg-white p-4">
          <div class="flex flex-wrap gap-2">
            ${challengeOptions.map(option => `
              <button class="practice-option rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 ${selectedChallenge.label === option.label ? 'border-blue-300 bg-blue-50 text-blue-700' : ''}" data-choice="${option.label}" type="button">${option.label}</button>
            `).join('')}
          </div>
          <div class="mt-4 rounded-2xl bg-sky-50 p-4">
            <div class="text-sm font-semibold text-slate-800">重组对话</div>
            <div class="mt-3 space-y-2 text-sm text-slate-700">
              <div class="rounded-xl bg-white px-3 py-2">A：${selectedChallenge.sentence}</div>
              <div class="rounded-xl bg-white px-3 py-2">B：How much is it?</div>
              <div class="rounded-xl bg-white px-3 py-2">A：It is 20 yuan.</div>
            </div>
            <div class="mt-3 text-sm text-slate-500">${selectedChallenge.translated}</div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="book-page">
      <div class="mb-4">
        <h3 class="text-xl font-semibold text-slate-900">学习流程</h3>
        <p class="mt-1 text-sm text-slate-500">按步骤完成学习与跟读</p>
      </div>
      <div class="grid gap-4 md:grid-cols-3">
        <div class="sticker-card bg-sky-100 text-sky-700">
          <div class="text-sm font-semibold">步骤 1</div>
          <div class="mt-2 text-sm">点击喇叭，听标准英语发音</div>
        </div>
        <div class="sticker-card bg-emerald-100 text-emerald-700">
          <div class="text-sm font-semibold">步骤 2</div>
          <div class="mt-2 text-sm">跟读关键词与例句</div>
        </div>
        <div class="sticker-card bg-amber-100 text-amber-700">
          <div class="text-sm font-semibold">步骤 3</div>
          <div class="mt-2 text-sm">替换关键词，完成新的对话</div>
        </div>
      </div>
    </div>
  `;
}

function renderVocabulary() {
  const container = document.getElementById('vocabList');
  container.innerHTML = `
    <div class="book-shell">
      <div class="mb-4 flex items-center justify-between gap-3">
        <div>
          <div class="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">${scenarioInfo.title}</div>
          <div class="text-sm text-slate-500">电子手册 · 01 / 06</div>
        </div>
        <div class="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-sky-700">翻页阅读</div>
      </div>
      <div class="book-stage">
        <div id="bookViewport"></div>
      </div>
      <div class="mt-4 flex items-center justify-between gap-3">
        <button id="prevBookButton" class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-600" type="button">上一页</button>
        <div id="bookPageCounter" class="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">01 / 06</div>
        <button id="nextBookButton" class="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700" type="button">下一页</button>
      </div>
    </div>
  `;

  const bookViewport = document.getElementById('bookViewport');
  const pageCounter = document.getElementById('bookPageCounter');
  const prevButton = document.getElementById('prevBookButton');
  const nextButton = document.getElementById('nextBookButton');

  function updateBookView() {
    bookViewport.innerHTML = getBookPageMarkup(currentBookPage);
    pageCounter.textContent = `${String(currentBookPage + 1).padStart(2, '0')} / 06`;

    bookViewport.querySelectorAll('[data-utterance]').forEach(button => {
      button.addEventListener('click', () => {
        speakWord(button.getAttribute('data-utterance'));
      });
    });

    bookViewport.querySelectorAll('[data-choice]').forEach(button => {
      button.addEventListener('click', () => {
        const chosen = challengeOptions.find(item => item.label === button.dataset.choice);
        if (chosen) {
          selectedChallenge = chosen;
          updateBookView();
        }
      });
    });
  }

  prevButton.addEventListener('click', () => {
    currentBookPage = Math.max(currentBookPage - 1, 0);
    updateBookView();
  });

  nextButton.addEventListener('click', () => {
    currentBookPage = Math.min(currentBookPage + 1, 5);
    updateBookView();
  });

  updateBookView();
}

function speakWord(word) {
  if (!('speechSynthesis' in window)) {
    alert('当前浏览器不支持 Web Speech API。');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = 'en-US';
  utterance.rate = 0.95;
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
