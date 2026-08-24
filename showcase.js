const showcaseScenes = {
  hainan: {
    title: 'KNOW HAINAN FREE TRADE PORT',
    titleChinese: '认识海南自贸港 · 一扇通往世界的大门',
    lead: '',
    backgroundImage: './pictures/showcase1.png',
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
  },
  hainanbackup: {
    title: 'FREE TRADE PORT & US',
    titleChinese:'自贸港跟我们有什么关系?',
    lead:'',
    backgroundImage: './pictures/showcase2.png',
    introductions: [
      {
        chinese:'有了海南自贸港 我们的生活会发生什么变化呢？',
        english: 'What changes will the Hanian Free Trade Port bring to our lives?'
      },
      {
        chinese:'自贸港建好了，我们海南会变得越来越热闹！ ',
        english: 'When the Free Trade Port is built, Hainan will become more and more lively!'
      },
      {
        chinese:'会有更多好吃的好玩的从世界各地运过来。 ',
        english: 'More delicious food and fun things will come here from all over the world.'
      },
      {
        chinese:'外国朋友也会来海南旅游、学习、交朋友。',
        english: 'Foreign friends will also come to Hainan to travel, study, and make friends.'
      },
      {
        chinese:'我们长大了，也可以在这里做很多有趣的工作，把海南的故事讲给全世界听！ ',
        english: 'When we grow up, we can have many interesting jobs here and tell Hainan’s stories to the world !'
      },
      {
        chinese:'海南是我们的家！我们爱海南！',
        english: 'Hainan is our home! We love Hainan!'
      }
    ],
    knowledge: [
      {
        title: 'Fun Fact 自贸小知识',
        emoji: '🌏',
        chinese: '海南自贸港的零关税政策，能让全球的美食和好物更快、更实惠地来到我们身边。',
        english:'Thanks to the zero-tariff policy of Hainan Free Trade Port, global food and goods can reach us faster and more affordably.'
  }
]
},
tradeDispute: {
  type: 'comic',          // 新增类型标记
  title: 'TRADE DISPUTE',
  titleChinese: '一次贸易纠纷，如何找到公平的解决办法',
  lead:'',  // 可选项
  backgroundImage: './pictures/comic1.png',  // 标题背景图
  story: [                // 替代 introductions 和 knowledge
    {
      
      english: 'The little monkey picks a basket of coconuts and heads to the town market.',
      chinese: '小猴子摘了一篮椰子，来到小镇集市。'
    },
    {
      english:'He wants to trade for some bananas.',
      chinese: '它想换一些香蕉回去。'
    },
    {
      english:'He sees the little bear selling bananas and asks:',
      chinese: '它看到小熊在卖香蕉，就问：'
    },
    {
      image: './pictures/comic2.png',   // 可选项，没有就不显示图
      english:'"Can I trade tow coconuts for three bananas from you?"',
      chinese:'"我用两个椰子换你三根香蕉，好不好呀？“'
    },
    {
      english:'The little panda counts the bananas and says:',
      chinese: '小熊数了数说：'
    },
    {
      english:'"But my bananas are shipped from far away.Shipping costs are high.I would lose money if I give you three bananas."',
      chinese:'"可是我的香蕉是从很远的地方运来的，运费很贵呢。换三根的话，我要亏本啦。“'
    },
    {
      image: './pictures/comic3.png',
      english:'The little monkey grows anxious:"What can we do then?"',
      chinese:'小猴子有点急:"那怎么办呀?"'
    },
    {
      english:'A nearby little rabbit overhears them and walks over,saying:',
      chinese:'旁边的小兔子听到了，走过来说：'
    },
    {
      english:'"Take it ease.Let‘s talk about it first.',
      chinese:'"你们不要着急呀，可以商量一下呀。“'
    },
    {
      english:'The little monkey thinks for a moment and says:',
      chinese:'小猴子想了一下，说：'
    },
    {
      english:'"How about three coconuts for tow bananas?"',
      chinese:'"那我用三个椰子换两根香蕉，可以吗?"'
    },
    {
      image: './pictures/comic4.png',
      english:'“One more coconut-could you set one portion aside for me?"',
      chinese:'”再加一个椰子，你多帮我留一份？"'
    },
    {
      english:'The little panda smiles:',
      chinese:'小熊笑了：'
    },
    {
      english:'"Alright!Three coconuts for two bananas.It‘s a deal!"',
      chinese:'"好吧！三个椰子换两根香蕉，成交！"'
    },
    {
      english:'They shake hands happily.',
      chinese:'他们开心地握了握手。'
    },
    {
      english:'The little rabbit says:"Give a little,so everyone gets some fruit!"',
      chinese:'小兔子说：“互相让一步，大家都有水果吃啦！”'
    },
    {
      english:'Fair trade-An exchange where everyone wins!',
      chinese:'公平交易—大家都开心的交换！'
    }
    // ... 更多段落
  ]
}

}

showcaseScenes['hainan-backup'] = showcaseScenes.hainanbackup;
showcaseScenes['trade-dispute'] = showcaseScenes.tradeDispute;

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
  const scene= showcaseState.scene = getShowcaseScene();
 

  if(scene.type === 'comic') {
     container.innerHTML = `
      <section class="showcase-hero" data-reveal="hero" style="--showcase-hero-image: url('${scene.backgroundImage || './pictures/comic1.png'}')">
      <a class="showcase-back" href="index.html">← 返回首页</a>
      <div class="showcase-hero-content">
        <p class="showcase-eyebrow">Hainan Free Trade Port · Digital Handbook</p>
        <h1 class="showcase-title">${scene.title}<small>${scene.titleChinese}</small></h1>
        <p class="showcase-lead">${scene.lead}</p>
      </div>
    </section>

     <section class="showcase-section showcase-intro-section" aria-labelledby="story-heading">
        <div class="showcase-section-heading" data-reveal="section">
          <h2 id="story-heading">📖 故事开始</h2>
        </div>
        <div class="intro-list">
          ${scene.story.map((item, index) => `
            <article class="intro-block" data-reveal="intro" style="--showcase-delay: ${index * 150}ms">
            <p class="intro-chinese" data-reveal="chinese" style="--showcase-delay: ${index * 150 + 100}ms">${item.chinese}</p>
          <div data-reveal="english" style="--showcase-delay: ${index * 150 + 250}ms">
          ${renderSpeakableSentence(item.english, 'intro-english')}
          </div>
              ${item.image ? `<img src="${item.image}" class="story-image" data-reveal="image" style="--showcase-delay: ${index * 150 + 450}ms" loading="lazy" alt="">` : ''}
            </article>
          `).join('')}
        </div>
      </section>
    `;
  }
  else {
  container.innerHTML = `
    <section class="showcase-hero" data-reveal="hero" style="--showcase-hero-image: url('${scene.backgroundImage || './pictures/showcase1.png'}')">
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
