const showcaseScenes = {
  hainan: {
    title: 'KNOW HAINAN FREE TRADE PORT',
    titleChinese: '认识海南自贸港 · 一扇通往世界的大门',
    lead: '',
    introductions: [
      {
        chinese: '小朋友，你听过「自贸港」吗？',
        english: 'What is a Free Trade Port?'
      },
      {
        chinese: '它就像一个超级大的国际交换市场。',
        english: 'It is like a big global market for exchange.'
      },
      {
        chinese: '全世界的商人都能把商品运到海南来，也能把海南的好东西卖到全世界。',
        english: 'Businesses from all over the world can bring goods to Hainan, and sell Hainan’s products to the world.'
      },
      {
        chinese: '在这里做生意，更方便、更自由！',
        english: 'It makes trade easier and freer.'
      }
    ],
    knowledge: [
      {
        title: 'Fun Fact 自贸小知识',
        emoji: '🌏',
        chinese: '自贸港不是把海南关起来，而是让各国商品进出更自由，很多商品还能享受零关税哦。',
        english: 'Free Trade Port does not close Hainan off. It makes goods flow more freely, and many goods enjoy zero tariff.'
      }
    ]
  }
};

const showcaseState = {
  scene: null,
  language: document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'zh'
};

function getShowcaseScene() {
  const sceneId = new URLSearchParams(window.location.search).get('scene') || 'hainan';
  return showcaseScenes[sceneId] || showcaseScenes.hainan;
}

function renderShowcase() {
  const container = document.getElementById('showcaseApp');
  if (!container) return;

  const scene = showcaseState.scene;
  container.innerHTML = `
    <section class="showcase-hero" data-reveal="hero">
      <a class="showcase-back" href="index.html">← 返回首页</a>
      <div class="showcase-hero-content">
        <p class="showcase-eyebrow">Hainan Free Trade Port · Digital Handbook</p>
        <h1 class="showcase-title">${scene.title}<small>${scene.titleChinese}</small></h1>
        <p class="showcase-lead">${scene.lead}</p>
      </div>
    </section>

    <section class="showcase-section showcase-intro-section" aria-labelledby="intro-heading">
      <div class="showcase-section-heading" data-reveal="section">
        <h2 id="intro-heading">从海南，走向更大的世界</h2>
      </div>
      <div class="intro-list">
        ${scene.introductions.map((item, index) => `
          <article class="intro-block" data-reveal="intro" style="--showcase-delay: ${index * 120}ms">
            <p class="intro-chinese">${item.chinese}</p>
            ${renderSpeakableSentence(item.english, 'intro-english')}
          </article>
        `).join('')}
      </div>
    </section>

    <section class="showcase-section" aria-labelledby="knowledge-heading">
      <div class="showcase-section-heading" data-reveal="section">
        
      </div>
      <div class="knowledge-list">
        ${scene.knowledge.map((item, index) => `
          <article class="knowledge-item" data-reveal="knowledge" style="--showcase-delay: ${index * 140}ms">
            <div class="knowledge-copy">
              <div class="knowledge-emoji" aria-hidden="true">${item.emoji || '🌴'}</div>
              <h3>${item.title}</h3>
              <p>${item.chinese}</p>
              ${renderSpeakableSentence(item.english, 'english')}
            </div>
          </article>
        `).join('')}
      </div>
    </section>

  `;
}

function renderSpeakableSentence(sentence, className) {
  const words = sentence.split(/(\s+)/).filter(Boolean).map(token => {
    if (/^\s+$/.test(token)) return token;
    return `<span class="showcase-word" data-speak-word="${token}">${token}</span>`;
  }).join('');
  return `<p class="${className}" data-speak="${sentence}" tabindex="0" role="button">${words}</p>`;
}

function initShowcaseReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
}

function speakShowcaseText(text, element) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.9;
  element.classList.add('is-speaking');
  utterance.onend = () => element.classList.remove('is-speaking');
  window.speechSynthesis.speak(utterance);
}

function initShowcaseSpeech() {
  document.querySelectorAll('[data-speak]').forEach(element => {
    const play = () => speakShowcaseText(element.dataset.speak, element);
    element.addEventListener('click', play);
    element.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        play();
      }
    });
  });
  document.querySelectorAll('[data-speak-word]').forEach(element => {
    const play = event => {
      event.stopPropagation();
      speakShowcaseText(element.dataset.speakWord, element);
    };
    element.addEventListener('click', play);
    element.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        play(event);
      }
    });
  });
}

window.addEventListener('DOMContentLoaded', () => {
  showcaseState.scene = getShowcaseScene();
  renderShowcase();
  initShowcaseReveal();
  initShowcaseSpeech();
});
