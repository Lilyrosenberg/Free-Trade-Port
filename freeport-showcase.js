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
  { word: 'Open', chinese: '开放', example: 'This platform is open to international partners.' },
  { word: 'Cooperate', chinese: '合作', example: 'We cooperate with schools across borders.' },
  { word: 'Innovation', chinese: '创新', example: 'Innovation is the core of future development.' },
  { word: 'Policy', chinese: '政策', example: 'The policy supports new business models.' }
];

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

function renderVocabulary() {
  const container = document.getElementById('vocabList');
  container.innerHTML = vocabData.map(item => `
    <div class="reveal flex flex-col gap-3 rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div class="flex flex-wrap items-center gap-3">
        <span class="rounded-full bg-blue-600 px-3 py-1 text-sm font-semibold text-white">${item.word}</span>
        <span class="text-sm font-medium text-slate-700">${item.chinese}</span>
        <span class="text-sm text-slate-500">• ${item.example}</span>
      </div>
      <button class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700" type="button" aria-label="朗读${item.word}" onclick="speakWord('${item.word}')">🔊</button>
    </div>
  `).join('');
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
