const ART = {
  tree: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://w3.org">
    <circle cx="60" cy="60" r="54" fill="#E8F3EE"/>
    <rect x="53" y="88" width="14" height="16" rx="3" fill="#7C4A2D"/>
    <path d="M60 18L28 54H44L22 76H40L18 94H102L80 76H98L76 54H92L60 18Z" fill="#1B4D3E"/>
    <path d="M60 18L44 54H60V18Z" fill="#256652"/>
    <circle cx="48" cy="64" r="4" fill="#D9383A"/>
    <circle cx="72" cy="70" r="4" fill="#F5B700"/>
    <circle cx="56" cy="82" r="4" fill="#38BDF8"/>
    <circle cx="76" cy="84" r="3.5" fill="#D9383A"/>
    <path d="M60 8L62.8 14.2L69.5 15L64.5 19.6L65.8 26.2L60 23L54.2 26.2L55.5 19.6L50.5 15L57.2 14.2L60 8Z" fill="#F5B700"/>
  </svg>`
};

const NY_STICKERS = [
  {
    id: 'ny/1',
    file: 'img/ny/1.png',
    emoji: '🎈',
    label: 'Шар 2027',
    phrase: 'Пусть 2027 год взлетит выше самых смелых мечтаний и принесёт лёгкость, радость и море ярких побед!'
  },
  {
    id: 'ny/2',
    file: 'img/ny/2.png',
    emoji: '🎄',
    label: 'Ёлочка',
    phrase: 'Пусть под твоей ёлкой в этом году найдутся не только подарки, но и настоящее новогоднее чудо!'
  },
  {
    id: 'ny/3',
    file: 'img/ny/3.png',
    emoji: '⛄',
    label: 'Снеговик',
    phrase: 'Пусть эта зима зажжёт в душе тёплые огоньки счастья, улыбок и беззаботного праздничного настроения!'
  },
  {
    id: 'ny/4',
    file: 'img/ny/4.png',
    emoji: '🎅',
    label: 'Дед Мороз',
    phrase: 'Дед Мороз уже в пути с целым мешком удачи, исполнения желаний и приятных сюрпризов для тебя!'
  },
  {
    id: 'ny/5',
    file: 'img/ny/5.png',
    emoji: '🧤',
    label: 'Варежки',
    phrase: 'Пусть рядом всегда будут люди, с которыми тепло в любой мороз, а каждый день согревает заботой!'
  },
  {
    id: 'ny/6',
    file: 'img/ny/6.png',
    emoji: '🔮',
    label: 'Еловый шар',
    phrase: 'Пусть новый год сияет, как самая красивая ёлочная игрушка, и каждый день дарит повод для гордости!'
  },
  {
    id: 'ny/7',
    file: 'img/ny/7.png',
    emoji: '🏠',
    label: 'Домик',
    phrase: 'Пусть в твоём доме всегда пахнет мандаринами, свежей выпечкой и царят мир, уют и любовь!'
  },
  {
    id: 'ny/8',
    file: 'img/ny/8.png',
    emoji: '☕',
    label: 'Какао',
    phrase: 'Желаю побольше уютных вечеров с тёплым какао, душевных разговоров и сладких моментов в новом году!'
  },
  {
    id: 'ny/9',
    file: 'img/ny/9.png',
    emoji: '🎁',
    label: 'Подарки',
    phrase: 'Пусть жизнь в 2027-м дарит тебе подарки каждый день — от внезапных приятных встреч до больших свершений!'
  },
  {
    id: 'ny/10',
    file: 'img/ny/10.png',
    emoji: '🎅',
    label: 'HO-HO-HO',
    phrase: 'Хо-хо-хо! Врываемся в новый год с отличным настроением, смехом и верой в лучшее!'
  },
  {
    id: 'ny/11',
    file: 'img/ny/11.png',
    emoji: '🥂',
    label: 'Бокалы',
    phrase: 'Поднимаем бокалы за твоё счастье, здоровье и самые смелые мечты! Пусть всё загаданное обязательно сбудется!'
  }
];

function renderArtHtml(artKey) {
  const key = String(artKey || '');
  if (key.startsWith('data:image/')) {
    return `<img src="${key}" alt="Картинка" />`;
  }
  const st = NY_STICKERS.find(x => x.id === key);
  if (st) {
    return `<img src="${st.file}" alt="${st.label}" onerror="this.outerHTML='<div class=\\'art-fallback\\'><span>${st.emoji}</span>${st.label}</div>'" />`;
  }
  if (key.includes('/')) {
    return `<img src="img/${key}.png" alt="Картинка" />`;
  }
  return ART[key] || ART.tree;
}

let slides = [
  {
    type: 'cover',
    art: 'ny/1',
    badge: 'Новогодняя открытка',
    title: 'С Новым Годом!',
    recipientName: '',
    text: NY_STICKERS[0].phrase,
    btnText: 'Открыть открытку'
  },
  {
    type: 'quiz',
    badge: 'Зимняя сказка',
    title: 'Волшебство 2027 года',
    pcSky: 'night',
    pcBack: 'moon',
    pcMid: 'sleigh',
    pcFrame: 'circle',
    wishText: 'Пусть в 2027 году каждый день будет похож на добрую зимнюю сказку!'
  },
  {
    type: 'final',
    art: 'ny/finale',
    badge: 'Финал',
    title: 'В добрый 2027 год!',
    text: 'Пусть эта сказка продолжается каждый день нового года ✨',
    gift: ''
  }
];


let currentIdx = 0;
let showProgress = true;
let enableMusic = true;
let musicTrack = 'jingle';
let cardFrame = 'none';
let currentPlayUrl = '';

function renderAll() {
  renderSlidesBar();
  renderEditor();
  renderPhonePreview();
  const counter = document.getElementById('slideCounter');
  if (counter) counter.textContent = `Экран ${currentIdx + 1} из ${slides.length}`;
}

function renderSlidesBar() {
  const bar = document.getElementById('slidesBar');
  if (!bar) return;
  const names = {
    cover: 'Обложка',
    quiz: '3D-Сказка',
    letter: 'Письмо',
    scratch: 'Растопить иней',
    collage: 'Фотоколлаж',
    fortune: 'Предсказание',
    runaway: 'Звезда желаний',
    globe: 'Снежный шар',
    mood: 'Сканер',
    candle: 'Свеча',
    clock: 'Куранты',
    final: 'Финал'
  };
  bar.innerHTML = slides.map((s, i) => `
    <button type="button" class="slide-tab ${i === currentIdx ? 'active' : ''}" onclick="selectSlide(${i})">
      ${i + 1}. ${names[s.type] || 'Экран'}
    </button>
  `).join('');
}

function selectSlide(i) {
  currentIdx = i;
  renderAll();
}

function prevSlide() {
  if (currentIdx > 0) {
    currentIdx--;
    renderAll();
  }
}

function nextSlide() {
  if (currentIdx === 0 && enableMusic && window.MusicBox) {
    MusicBox.start();
  }
  if (currentIdx < slides.length - 1) {
    currentIdx++;
    renderAll();
  }
}
function addSlide(type) {
  let newSlide;
  if (type === 'quiz') {
    newSlide = {
      type: 'quiz',
      badge: 'Зимняя сказка',
      title: 'Волшебство 2027 года',
      pcSky: 'night',
      pcBack: 'moon',
      pcMid: 'sleigh',
      pcFrame: 'circle',
      wishText: 'Пусть в 2027 году каждый день будет похож на добрую зимнюю сказку!'
    };

  } else if (type === 'scratch') {
    newSlide = {
      type: 'scratch',
      badge: 'Запотевшее окно',
      title: 'Ты супер!',
      secret: 'С Новым годом! ✨',
      deck: [{ id: 'f1' }, { id: 'f2' }]
    };

  } else if (type === 'letter') {
    newSlide = {
      type: 'letter',
      badge: 'Новогодняя почта',
      paperStyle: 'cream',
      greeting: 'Дорогой Дедушка Мороз!',
      placeholder: 'В 2027 году я очень хочу, чтобы...',
      confirmTitle: 'Письмо отправлено Деду Морозу!',
      confirmText: 'Твоё послание запечатано сургучом и уже мчится на северных оленях в новогоднюю ночь. Всё загаданное сбудется!'
    };

  } else if (type === 'collage') {
    newSlide = {
      type: 'collage',
      badge: 'Наши моменты',
      title: 'Самые тёплые кадры!',
      caption: 'С Новым 2027 годом!',
      template: 'bauble',
      photos: []
    };
  } else if (type === 'fortune') {
    newSlide = {
      type: 'fortune',
      badge: 'Тайна в чашке кофе',
      title: 'Загляни в чашку кофе!',
      customPrediction: ''
    };
  } else if (type === 'globe') {
    newSlide = {
      type: 'globe',
      figure: 'globe/6',
      plaque: '2027',
      badge: 'Волшебный шар',
      title: 'Загадай самое заветное желание',
      text: 'Покрути телефон или нажми на шар'
    };
    } else if (type === 'mood') {
    newSlide = {
      type: 'mood',
      badge: 'Сканер настроения',
      lowText: '⚠️ Диагноз: критически не хватает мандаринов в организме! Срочно съесть 5 штук и включить гирлянду 🍊',
      midText: '✨ Отличный зимний заряд! Осталось добавить ложку оливье и загадать желание под куранты 🎄',
      highText: '🔥 Максимальный новогодний вайб! Ты официально готов(а) врываться в 2027 год на полную! 🥂'
    };
      } else if (type === 'candle') {
    newSlide = {
      type: 'candle',
      title: 'Загадай желание на 2027 год!',
      wishText: 'Пусть всё, что ты загадал(а) в эту секунду, обязательно сбудется в новом году! ✨'
    }; 
      } else if (type === 'clock') {
    newSlide = {
      type: 'clock',
      title: 'Без пяти двенадцать!',
      wishText: 'Бьют куранты! Пусть 2027 год принесёт счастье, удачу и исполнение всех желаний!'
    };
 
  } else {
    newSlide = {
      type: 'runaway',
      title: 'Поймай падающую звезду! ✨',
      wishQueue: ['sw1'],
      customWishText: ''
    };
  }
  const insertPos = Math.max(1, slides.length - 1);
  slides.splice(insertPos, 0, newSlide);
  currentIdx = insertPos;
  renderAll();
}

function handleCollagePhoto(input, slotIdx) {
  const file = input.files && input.files[0];
  if (!file || !window.PhotoCollage) return;
  PhotoCollage.compressPhoto(file, function (dataUrl) {
    if (!slides[currentIdx].photos) slides[currentIdx].photos = [];
    slides[currentIdx].photos[slotIdx] = dataUrl;
    renderEditor();
    renderPhonePreview();
  });
}

function removeCurrentSlide() {
  if (slides.length <= 2) return;
  slides.splice(currentIdx, 1);
  if (currentIdx >= slides.length) currentIdx = slides.length - 1;
  renderAll();
}

function updateField(key, val) {
  slides[currentIdx][key] = val;
  renderPhonePreview();
}

function selectStickerArt(artId) {
  const s = slides[currentIdx];
  s.art = artId;
  const st = NY_STICKERS.find(x => x.id === artId);
  if (st && st.phrase && (s.type === 'cover' || s.type === 'final')) {
    s.text = st.phrase;
  }
  renderEditor();
  renderPhonePreview();
}

function updateOption(optIdx, val) {
  slides[currentIdx].options[optIdx] = val;
  renderPhonePreview();
}

function toggleProgress(checked) {
  showProgress = checked;
  renderPhonePreview();
}

function toggleMusic(checked) {
  enableMusic = checked;
  if (!enableMusic && window.MusicBox) MusicBox.stop();
  renderEditor();
  renderPhonePreview();
}

function setMusicTrack(trackId) {
  enableMusic = true;
  musicTrack = trackId;
  if (window.MusicBox) {
    MusicBox.setTrack(trackId, true);
  }
  renderEditor();
  renderPhonePreview();
}

function setFrame(f) {
  cardFrame = f;
  renderEditor();
  renderPhonePreview();
}

function handleCustomArtUpload(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    slides[currentIdx].art = e.target.result;
    renderEditor();
    renderPhonePreview();
  };
  reader.readAsDataURL(file);
}

function toggleStarWish(wishId) {
  const s = slides[currentIdx];
  if (!s.wishQueue) s.wishQueue = ['sw1'];
  const idx = s.wishQueue.indexOf(wishId);
  if (idx !== -1) {
    if (s.wishQueue.length > 1) {
      s.wishQueue.splice(idx, 1);
    }
  } else {
    s.wishQueue.push(wishId);
  }
  renderEditor();
  renderPhonePreview();
}

function toggleFrostDeckItem(itemId) {
  const s = slides[currentIdx];
  if (!s.deck) s.deck = [];
  const existIdx = s.deck.findIndex(x => x.id === itemId);

  if (existIdx !== -1) {
    if (s.deck.length > 1) {
      s.deck.splice(existIdx, 1);
    }
  } else {
    if (itemId === 'custom') {
      s.deck.push({ id: 'custom', customDrawing: s._savedDrawing || '' });
    } else {
      s.deck.push({ id: itemId });
    }
  }

  renderEditor();
  renderPhonePreview();
}

function clearFrostDrawPad() {
  const s = slides[currentIdx];
  s._savedDrawing = '';
  const target = (s.deck || []).find(x => x.id === 'custom');
  if (target) target.customDrawing = '';
  if (window.FrostWindow) {
    FrostWindow.initMiniPad('miniFrostPad', '', function (dataUrl) {
      s._savedDrawing = dataUrl;
      if (target) target.customDrawing = dataUrl;
      renderPhonePreview();
    });
  }
  renderPhonePreview();
}

function renderFrostCompactEditor() {
  const s = slides[currentIdx];
  if (!s.deck) s.deck = [{ id: 'f1' }, { id: 'f2' }];
  const items = window.FrostWindow ? FrostWindow.items : [];
  const customIndex = s.deck.findIndex(x => x.id === 'custom');

  return `
    <div class="field-group">
      <label>Собери колоду стёкол (нажми по порядку, повторно — убрать)</label>
      <div class="art-picker">
        ${items.map(it => {
          const deckPos = s.deck.findIndex(x => x.id === it.id);
          const isSelected = deckPos !== -1;
          return `
            <button type="button" class="art-choice ${isSelected ? 'active' : ''}" onclick="toggleFrostDeckItem('${it.id}')">
              ${isSelected ? `<span class="deck-num-badge">${deckPos + 1}</span>` : ''}
              <span class="frost-tile-icon">${it.mark}</span>
              <span class="frost-tile-text">${it.label}</span>
            </button>
          `;
        }).join('')}

        <button type="button" class="art-choice upload-tile ${customIndex !== -1 ? 'active' : ''}" onclick="toggleFrostDeckItem('custom')">
          ${customIndex !== -1 ? `<span class="deck-num-badge">${customIndex + 1}</span>` : ''}
          <span class="frost-tile-icon" style="color:#d9383a;">✎</span>
          <span class="frost-tile-text">Нарисуй сам</span>
        </button>
      </div>

      ${customIndex !== -1 ? `
        <div class="frost-draw-box">
          <div style="font-size:0.8rem;font-weight:800;color:#1e3a5f;margin-bottom:8px;">Нарисуй пальцем или мышкой (слой №${customIndex + 1}):</div>
          <canvas id="miniFrostPad" width="240" height="160"></canvas>
          <button type="button" class="frost-clear-btn" onclick="clearFrostDrawPad()">🗑 Очистить рисунок</button>
        </div>
      ` : ''}
    </div>
  `;
}
function renderEditor() {
  const box = document.getElementById('slideEditor');
  if (!box) return;
  const s = slides[currentIdx];
  const canDelete = s.type !== 'cover' && s.type !== 'final';

  const progressToggle = `
    <label class="toggle-row">
      <span>📊 Показывать шкалу прогресса сверху</span>
      <input type="checkbox" ${showProgress ? 'checked' : ''} onchange="toggleProgress(this.checked)" />
    </label>
  `;

  const musicToggle = `
    <label class="toggle-row">
      <span>🎵 Новогодняя мелодия (пластинка)</span>
      <input type="checkbox" ${enableMusic ? 'checked' : ''} onchange="toggleMusic(this.checked)" />
    </label>
  `;

  const musicPicker = enableMusic ? `
    <div class="field-group" style="margin-top:-6px;margin-bottom:14px;">
      <div class="frame-picker">
        <button type="button" class="frame-choice ${musicTrack === 'jingle' ? 'active' : ''}" onclick="setMusicTrack('jingle')">🔔 Jingle Bells</button>
        <button type="button" class="frame-choice ${musicTrack === 'yolochka' ? 'active' : ''}" onclick="setMusicTrack('yolochka')">🎄 Ёлочка</button>
        <button type="button" class="frame-choice ${musicTrack === 'sugarplum' ? 'active' : ''}" onclick="setMusicTrack('sugarplum')">✨ Фея Драже</button>
        <button type="button" class="frame-choice ${musicTrack === 'silent' ? 'active' : ''}" onclick="setMusicTrack('silent')">❄️ Тихая ночь</button>
      </div>
    </div>
  ` : '';

  const framePicker = `
    <div class="field-group">
      <label>🖼 Рамка открытки</label>
      <div class="frame-picker">
        <button type="button" class="frame-choice ${cardFrame === 'none' ? 'active' : ''}" onclick="setFrame('none')">Без рамки</button>
        <button type="button" class="frame-choice ${cardFrame === 'stamp' ? 'active' : ''}" onclick="setFrame('stamp')">📮 Марка</button>
        <button type="button" class="frame-choice ${cardFrame === 'wave' ? 'active' : ''}" onclick="setFrame('wave')">🌿 Кант</button>
        <button type="button" class="frame-choice ${cardFrame === 'gold' ? 'active' : ''}" onclick="setFrame('gold')">✨ Золото</button>
      </div>
    </div>
  `;

  const isCustomArt = String(s.art || '').startsWith('data:image/');
  const hideArtPicker = s.type === 'scratch' || s.type === 'quiz' || s.type === 'letter' || s.type === 'globe' || s.type === 'fortune' || s.type === 'final' || s.type === 'runaway' || s.type === 'mood' || s.type === 'candle' || s.type === 'clock' || s.type === 'collage';
  const artPicker = `
    <div class="field-group">
      <label>Картинка на экране (выбери или загрузи свою)</label>
      <div class="art-picker">
        ${NY_STICKERS.map(st => `
          <button type="button" class="art-choice ${String(s.art) === st.id ? 'active' : ''}" onclick="selectStickerArt('${st.id}')">
            <img src="${st.file}" alt="${st.label}" onerror="this.outerHTML='<div class=\\'art-fallback\\'><span>${st.emoji}</span>${st.label}</div>'" />
          </button>
        `).join('')}

        <label class="art-choice upload-tile ${isCustomArt ? 'active' : ''}" title="Загрузить своё фото или GIF">
          <input type="file" accept="image/png, image/jpeg, image/webp, image/gif" style="display:none;" onchange="handleCustomArtUpload(this)" />
          ${isCustomArt
            ? `<img src="${s.art}" alt="Свой файл" />`
            : `<div class="art-fallback"><span>➕</span>Своё фото / GIF</div>`
          }
        </label>
      </div>
    </div>
  `;

  let fieldsHtml = progressToggle + musicToggle + musicPicker + framePicker + (!hideArtPicker ? artPicker : '');

  if (s.type === 'cover') {
    const hasName = Boolean((s.recipientName || '').trim());
    fieldsHtml += `
      <div class="field-group">
        <label>Заголовок</label>
        <input type="text" value="${escapeHtml(s.title)}" oninput="updateField('title', this.value)" />
      </div>
      <div class="field-group">
        <label>Имя получателя <span style="color:#d9383a;">(впишите имя получателя)</span></label>
        <input type="text" class="${!hasName ? 'name-input-highlight' : ''}" placeholder="Впишите имя получателя" value="${escapeHtml(s.recipientName || '')}" oninput="updateField('recipientName', this.value); this.classList.toggle('name-input-highlight', !this.value.trim())" />
      </div>
      <div class="field-group">
        <label>Текст приветствия</label>
        <textarea oninput="updateField('text', this.value)">${escapeHtml(s.text)}</textarea>
      </div>
      <div class="field-group">
        <label>Текст на кнопке</label>
        <input type="text" value="${escapeHtml(s.btnText)}" oninput="updateField('btnText', this.value)" />
      </div>
    `;

  } else if (s.type === 'quiz') {
    const skies = window.PaperCutScene ? PaperCutScene.skies : [];
    const backs = window.PaperCutScene ? PaperCutScene.backs : [];
    const mids = window.PaperCutScene ? PaperCutScene.mids : [];
    const frames = window.PaperCutScene ? PaperCutScene.frames : [];

    fieldsHtml += `
      <div class="field-group">
        <label>1. Фон неба</label>
        <div class="frame-picker" style="grid-template-columns: repeat(2, 1fr);">
          ${skies.map(it => `<button type="button" class="frame-choice ${(s.pcSky || 'sky1') === it.id ? 'active' : ''}" onclick="updateField('pcSky','${it.id}');renderEditor()">${it.label}</button>`).join('')}
        </div>
      </div>
      <div class="field-group">
        <label>2. Дальний план</label>
        <div class="frame-picker" style="grid-template-columns: repeat(2, 1fr);">
          ${backs.map(it => `<button type="button" class="frame-choice ${(s.pcBack || 'back1') === it.id ? 'active' : ''}" onclick="updateField('pcBack','${it.id}');renderEditor()">${it.label}</button>`).join('')}
        </div>
      </div>
      <div class="field-group">
        <label>3. Главный сюжет (средний слой)</label>
        <div class="frame-picker" style="grid-template-columns: repeat(2, 1fr);">
          ${mids.map(it => `<button type="button" class="frame-choice ${(s.pcMid || 'mid1') === it.id ? 'active' : ''}" onclick="updateField('pcMid','${it.id}');renderEditor()">${it.label}</button>`).join('')}
        </div>
      </div>
      <div class="field-group">
        <label>4. Передняя бумажная рамка</label>
        <div class="frame-picker" style="grid-template-columns: repeat(2, 1fr);">
          ${frames.map(it => `<button type="button" class="frame-choice ${(s.pcFrame || 'wave') === it.id ? 'active' : ''}" onclick="updateField('pcFrame','${it.id}');renderEditor()">${it.label}</button>`).join('')}
        </div>
      </div>
      <div class="field-group">
        <label>Поздравление под 3D-сценой (выбери или напиши своё)</label>
        <div class="frame-picker" style="grid-template-columns: repeat(2, 1fr); margin-bottom: 8px;">
          <button type="button" class="frame-choice" onclick="updateField('wishText','Пусть в 2027 году каждый день будет похож на добрую зимнюю сказку!');renderEditor()">✨ Зимняя сказка</button>
          <button type="button" class="frame-choice" onclick="updateField('wishText','Пусть волшебство новогодней ночи останется с тобой на весь 2027 год!');renderEditor()">🎄 Новогоднее чудо</button>
          <button type="button" class="frame-choice" onclick="updateField('wishText','Пусть в твоём доме всегда живут тепло, уют, любовь и звонкий смех!');renderEditor()">🏡 Тепло и уют</button>
          <button type="button" class="frame-choice" onclick="updateField('wishText','Верь в чудеса — в новом году сбудутся самые заветные мечты!');renderEditor()">🦌 Вера в мечту</button>
        </div>
        <textarea oninput="updateField('wishText', this.value)">${escapeHtml(s.wishText || '')}</textarea>
      </div>
    `;

  } else if (s.type === 'scratch') {
    fieldsHtml += renderFrostCompactEditor();
  } else if (s.type === 'fortune') {
    fieldsHtml += `
      <div class="field-group">
        <label>Заголовок над кружкой</label>
        <input type="text" value="${escapeHtml(s.title)}" oninput="updateField('title', this.value)" />
      </div>
      <div class="field-group">
        <label>Текст предсказания (оставь пустым для случайного на 2027)</label>
        <textarea placeholder="🎲 Сейчас включено случайное доброе предсказание на 2027 год..." oninput="updateField('customPrediction', this.value)">${escapeHtml(s.customPrediction || '')}</textarea>
      </div>
    `;
  } else if (s.type === 'globe') {
    const figs = [
      { id: 'globe/6', label: '⛸ Фигуристка' },
      { id: 'globe/1', label: '🎅 Дед Мороз' },
      { id: 'globe/2', label: '🎄 Ёлочка' },
      { id: 'globe/3', label: '⛄ Снеговик' },
      { id: 'globe/4', label: '🏠 Домик' },
      { id: 'globe/5', label: '🐐 Коза' }
    ];
    fieldsHtml += `
      <div class="field-group">
        <label>Фигурка внутри шара</label>
        <div class="frame-picker" style="grid-template-columns: repeat(3, 1fr);">
          ${figs.map(f => `
            <button type="button" class="frame-choice ${s.figure === f.id ? 'active' : ''}" onclick="updateField('figure','${f.id}');renderEditor()">${f.label}</button>
          `).join('')}
        </div>
      </div>
      <div class="field-group">
        <label>Заголовок над шаром</label>
        <input type="text" value="${escapeHtml(s.title)}" oninput="updateField('title', this.value)" />
      </div>
      <div class="field-group">
        <label>Надпись на табличке шара</label>
        <input type="text" maxlength="16" value="${escapeHtml(s.plaque || '2027')}" oninput="updateField('plaque', this.value)" />
      </div>
    `;
  } else if (s.type === 'runaway') {
    const wishes = window.StarCatch ? StarCatch.wishes : [];
    if (!s.wishQueue) s.wishQueue = ['sw1'];
    const customPos = s.wishQueue.indexOf('custom');

    fieldsHtml += `
      <div class="field-group">
        <label>Заголовок над звёздным небом</label>
        <input type="text" value="${escapeHtml(s.title)}" oninput="updateField('title', this.value)" />
      </div>
      <div class="field-group">
        <label>Выбери поздравления по порядку (нажми, чтобы добавить/убрать)</label>
        <div class="frame-picker" style="grid-template-columns: repeat(2, 1fr);">
          ${wishes.map(w => {
            const pos = s.wishQueue.indexOf(w.id);
            const active = pos !== -1;
            return `
              <button type="button" class="frame-choice ${active ? 'active' : ''}" style="position:relative;padding-right:26px;" onclick="toggleStarWish('${w.id}')">
                ${w.label}
                ${active ? `<span class="deck-num-badge" style="top:50%;transform:translateY(-50%);right:6px;width:18px;height:18px;font-size:0.68rem;">${pos + 1}</span>` : ''}
              </button>
            `;
          }).join('')}
          <button type="button" class="frame-choice ${customPos !== -1 ? 'active' : ''}" style="position:relative;padding-right:26px;" onclick="toggleStarWish('custom')">
            ✏️ Свой текст
            ${customPos !== -1 ? `<span class="deck-num-badge" style="top:50%;transform:translateY(-50%);right:6px;width:18px;height:18px;font-size:0.68rem;">${customPos + 1}</span>` : ''}
          </button>
        </div>
      </div>
      ${customPos !== -1 ? `
        <div class="field-group">
          <label>Твоё личное поздравление (звезда №${customPos + 1})</label>
          <textarea placeholder="Напиши своё пожелание..." oninput="updateField('customWishText', this.value)">${escapeHtml(s.customWishText || '')}</textarea>
        </div>
      ` : ''}
    `;

  } else if (s.type === 'collage') {
    const tpls = window.PhotoCollage ? PhotoCollage.templates : [];
    const curTpl = tpls.find(t => t.id === (s.template || 'bauble')) || tpls[0];
    const count = curTpl ? curTpl.count : 1;
    const photos = s.photos || [];

    fieldsHtml += `
      <div class="field-group">
        <label>Выбери шаблон (от 1 до 4 фото)</label>
        <div class="frame-picker" style="grid-template-columns: repeat(2, 1fr);">
          ${tpls.map(t => `
            <button type="button" class="frame-choice ${(s.template || 'bauble') === t.id ? 'active' : ''}" onclick="updateField('template','${t.id}');renderEditor()">${t.label}</button>
          `).join('')}
        </div>
      </div>
      <div class="field-group">
        <label>Загрузи фото в окошки (${count} шт.)</label>
        <div class="photo-slots-row">
          ${Array.from({ length: count }, (_, idx) => `
            <label class="photo-upload-btn ${photos[idx] ? 'has-img' : ''}">
              <input type="file" accept="image/*" style="display:none;" onchange="handleCollagePhoto(this, ${idx})" />
              ${photos[idx] ? `<img src="${photos[idx]}" alt="" />` : `<span>📷</span>`}
              <span>${photos[idx] ? `Заменить фото ${idx + 1}` : `Загрузить фото ${idx + 1}`}</span>
            </label>
          `).join('')}
        </div>
      </div>
      <div class="field-group">
        <label>Заголовок сверху</label>
        <input type="text" value="${escapeHtml(s.title)}" oninput="updateField('title', this.value)" />
      </div>
      <div class="field-group">
        <label>Подпись под коллажем</label>
        <input type="text" value="${escapeHtml(s.caption || '')}" oninput="updateField('caption', this.value)" />
      </div>
    `;

  } else if (s.type === 'letter') {
    fieldsHtml += `
      <div class="field-group">
        <label>Стиль почтового бланка</label>
        <div class="frame-picker" style="grid-template-columns: repeat(2, 1fr);">
          <button type="button" class="frame-choice ${(s.paperStyle || 'cream') === 'cream' ? 'active' : ''}" onclick="updateField('paperStyle','cream');renderEditor()">📜 Винтажный крем</button>
          <button type="button" class="frame-choice ${s.paperStyle === 'red' ? 'active' : ''}" onclick="updateField('paperStyle','red');renderEditor()">📮 Красная почта</button>
        </div>
      </div>
      <div class="field-group">
        <label>Обращение в начале письма</label>
        <input type="text" value="${escapeHtml(s.greeting || 'Дорогой Дедушка Мороз!')}" oninput="updateField('greeting', this.value)" />
      </div>
      <div class="field-group">
        <label>Подсказка внутри строк</label>
        <input type="text" value="${escapeHtml(s.placeholder || '')}" oninput="updateField('placeholder', this.value)" />
      </div>
      <div class="field-group">
        <label>Заголовок после отправки</label>
        <input type="text" value="${escapeHtml(s.confirmTitle || '')}" oninput="updateField('confirmTitle', this.value)" />
      </div>
      <div class="field-group">
        <label>Текст подтверждения от Вселенной</label>
        <textarea oninput="updateField('confirmText', this.value)">${escapeHtml(s.confirmText || '')}</textarea>
      </div>
    `;

    } else if (s.type === 'mood') {
    fieldsHtml += `
      <div class="field-group">
        <label>Вердикт при низком заряде (45–64%)</label>
        <textarea oninput="updateField('lowText', this.value)">${escapeHtml(s.lowText || '')}</textarea>
      </div>
      <div class="field-group">
        <label>Вердикт при среднем заряде (65–89%)</label>
        <textarea oninput="updateField('midText', this.value)">${escapeHtml(s.midText || '')}</textarea>
      </div>
      <div class="field-group">
        <label>Вердикт при максимальном заряде (90–100%)</label>
        <textarea oninput="updateField('highText', this.value)">${escapeHtml(s.highText || '')}</textarea>
      </div>
    `;
      } else if (s.type === 'candle') {
    fieldsHtml += `
      <div class="field-group">
        <label>Призыв перед задуванием</label>
        <input type="text" value="${escapeHtml(s.title)}" oninput="updateField('title', this.value)" />
      </div>
      <div class="field-group">
        <label>Пожелание, которое появится в дымке</label>
        <textarea oninput="updateField('wishText', this.value)">${escapeHtml(s.wishText || '')}</textarea>
      </div>
    `;

  } else if (s.type === 'clock') {
    fieldsHtml += `
      <div class="field-group">
        <label>Заголовок над часами</label>
        <input type="text" value="${escapeHtml(s.title)}" oninput="updateField('title', this.value)" />
      </div>
      <div class="field-group">
        <label>Поздравление под бой курантов (в 00:00)</label>
        <textarea oninput="updateField('wishText', this.value)">${escapeHtml(s.wishText || '')}</textarea>
      </div>
    `;

  
  } else if (s.type === 'final') {
    const finaleScenes = [
      { id: 'ny/finale',  file: 'img/ny/finale.png',  label: 'Ночной полёт',        title: 'В добрый 2027 год!' },
      { id: 'ny/finale2', file: 'img/ny/finale2.png', label: 'Сказочный домик',    title: 'Тепла и уюта в 2027!' },
      { id: 'ny/finale3', file: 'img/ny/finale3.png', label: 'Праздничный салют',  title: 'С Новым 2027 годом!' },
      { id: 'ny/finale4', file: 'img/ny/finale4.png', label: 'Северное сияние',    title: 'Пусть всё сбудется!' }
    ];
    const currentFinale = s.art || 'ny/finale';

    fieldsHtml += `
      <div class="field-group">
        <label>Выбери финальную сцену (4 варианта)</label>
        <div class="finale-picker-grid">
          ${finaleScenes.map(sc => `
            <button type="button" class="finale-choice-card ${currentFinale === sc.id ? 'active' : ''}" onclick="updateField('art','${sc.id}');renderEditor()">
              <img src="${sc.file}" alt="${sc.label}" onerror="this.style.display='none'" />
              <div class="finale-choice-label">${sc.label}</div>
            </button>
          `).join('')}
        </div>
      </div>
      <div class="field-group">
        <label>Финальный заголовок</label>
        <input type="text" value="${escapeHtml(s.title)}" oninput="updateField('title', this.value)" />
      </div>
      <div class="field-group">
        <label>Новогоднее пожелание</label>
        <textarea oninput="updateField('text', this.value)">${escapeHtml(s.text)}</textarea>
      </div>
      <div class="field-group">
        <label>Секретный подарок / подсказка (необязательно)</label>
        <input type="text" value="${escapeHtml(s.gift || '')}" oninput="updateField('gift', this.value)" />
      </div>
    `;
  }

  if (canDelete) {
    fieldsHtml += `<button type="button" class="btn btn-soft full-w" style="margin-top:12px;color:#b91c1c;" onclick="removeCurrentSlide()">🗑 Удалить этот экран</button>`;
  }

  box.innerHTML = fieldsHtml;

  if (s.type === 'scratch' && (s.deck || []).some(x => x.id === 'custom') && window.FrostWindow) {
    const customEntry = s.deck.find(x => x.id === 'custom');
    FrostWindow.initMiniPad('miniFrostPad', customEntry ? customEntry.customDrawing : '', function (dataUrl) {
      s._savedDrawing = dataUrl;
      const target = s.deck.find(x => x.id === 'custom');
      if (target) target.customDrawing = dataUrl;
      renderPhonePreview();
    });
  }
}

function renderPhonePreview() {
  const screen = document.getElementById('phoneScreen');
  if (!screen) return;
  const s = slides[currentIdx];
  if (!s) return;
  const artSvg = renderArtHtml(s.art);

  const pct = Math.round(((currentIdx + 1) / slides.length) * 100);
  const progressBar = showProgress
    ? `<div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>`
    : '';
  const musicWidget = (enableMusic && window.MusicBox) ? MusicBox.renderWidget() : '';

  if (s.type === 'cover') {
    const fullTitle = s.recipientName && s.recipientName.trim()
      ? `${s.title} ${s.recipientName.trim()}`
      : s.title;
    screen.innerHTML = `
      ${musicWidget}
      <div class="p-card frame-${cardFrame}">
        ${progressBar}
        <span class="p-badge">${escapeHtml(s.badge)}</span>
        <div class="p-art">${artSvg}</div>
        <h3 class="p-title">${escapeHtml(fullTitle)}</h3>
        <p class="p-text">${escapeHtml(s.text)}</p>
        <button type="button" class="btn btn-red full-w" onclick="nextSlide()">${escapeHtml(s.btnText)}</button>
      </div>
    `;
  } else if (s.type === 'quiz') {
    screen.innerHTML = `
      ${musicWidget}
      <div class="p-card frame-${cardFrame}">
        ${progressBar}
        <span class="p-badge">${escapeHtml(s.badge)}</span>
        ${window.PaperCutScene ? PaperCutScene.renderHtml(s, false) : ''}
      </div>
    `;
    if (window.PaperCutScene) PaperCutScene.init();
  } else if (s.type === 'scratch') {
    screen.innerHTML = `<div class="p-card frame-${cardFrame} frost-mode">${FrostWindow.renderFullScreenCard(s, progressBar, musicWidget, false)}</div>`;
    FrostWindow.init(s, null);
  } else if (s.type === 'fortune') {
    screen.innerHTML = `
      ${musicWidget}
      <div class="p-card frame-${cardFrame}">
        ${progressBar}
        <span class="p-badge">${escapeHtml(s.badge)}</span>
        <h3 class="p-title">${escapeHtml(s.title)}</h3>
        ${window.FortuneCookie ? FortuneCookie.renderHtml(s.customPrediction || '', false) : ''}
      </div>
    `;
    if (window.FortuneCookie) FortuneCookie.init(false);
  } else if (s.type === 'globe') {
    screen.innerHTML = `
      ${musicWidget}
      <div class="p-card frame-${cardFrame}">
        ${progressBar}
        <span class="p-badge">${escapeHtml(s.badge)}</span>
        <h3 class="p-title">${escapeHtml(s.title)}</h3>
        ${window.SnowGlobe ? SnowGlobe.renderHtml(s.figure, escapeHtml(s.plaque), false) : ''}
        <button type="button" class="btn btn-green full-w" onclick="nextSlide()">Дальше →</button>
      </div>
    `;
    if (window.SnowGlobe) SnowGlobe.init();
  } else if (s.type === 'collage') {
    screen.innerHTML = `
      ${musicWidget}
      <div class="p-card frame-${cardFrame}">
        ${progressBar}
        <span class="p-badge">${escapeHtml(s.badge)}</span>
        <h3 class="p-title">${escapeHtml(s.title)}</h3>
        ${window.PhotoCollage ? PhotoCollage.renderHtml(s) : ''}
        <button type="button" class="btn btn-green full-w" onclick="nextSlide()">Дальше →</button>
      </div>
    `;
  } else if (s.type === 'letter') {
    screen.innerHTML = `
      ${musicWidget}
      <div class="p-card frame-${cardFrame}">
        ${progressBar}
        <span class="p-badge">${escapeHtml(s.badge)}</span>
        ${window.SantaLetter ? SantaLetter.renderHtml(s, false) : ''}
      </div>
    `;

  } else if (s.type === 'mood') {
    screen.innerHTML = `
      ${musicWidget}
      <div class="p-card frame-${cardFrame}">
        ${progressBar}
        <span class="p-badge">${escapeHtml(s.badge)}</span>
        ${window.MoodScanner ? MoodScanner.renderHtml(s, false) : ''}
      </div>
    `;
    if (window.MoodScanner) MoodScanner.init(s);
  
  } else if (s.type === 'candle') {
    screen.innerHTML = `<div class="p-card frame-${cardFrame} candle-mode">${window.WishCandle ? WishCandle.renderFullScreenCard(s, progressBar, musicWidget, false) : ''}</div>`;
  
  } else if (s.type === 'clock') {
    screen.innerHTML = `<div class="p-card frame-${cardFrame} clock-mode">${window.NewYearClock ? NewYearClock.renderFullScreenCard(s, progressBar, musicWidget, false) : ''}</div>`;
    if (window.NewYearClock) NewYearClock.init(false);
  

  } else if (s.type === 'runaway') {
    screen.innerHTML = `<div class="p-card frame-${cardFrame} star-mode">${window.StarCatch ? StarCatch.renderFullScreenCard(s, progressBar, musicWidget, false) : ''}</div>`;
    if (window.StarCatch) StarCatch.init(s, false);
  } else if (s.type === 'final') {
    screen.innerHTML = `<div class="p-card frame-${cardFrame} finale-mode">${window.FinaleSleigh ? FinaleSleigh.renderHtml(s.title, s.text, s.gift, false, progressBar, musicWidget, s.art) : ''}</div>`;
    if (window.FinaleSleigh) FinaleSleigh.init();
  }
}


function testQuizAnswer(idx) {
  const s = slides[currentIdx];
  const msg = document.getElementById('previewQuizMsg');
  if (idx === s.correct) {
    msg.style.color = '#15803d';
    msg.textContent = 'Верно! Переходим дальше...';
    setTimeout(() => nextSlide(), 500);
  } else {
    msg.style.color = '#b91c1c';
    msg.textContent = 'Попробуй другой вариант 😉';
  }
}

function encodeData(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach(b => bin += String.fromCharCode(b));
  return btoa(bin).split('+').join('-').split('/').join('_').replace(/=+$/, '');
}








async function openShareModal() {
  const modal = document.getElementById('payModal');
  if (!modal) return;

  const remaining = window.CardDB ? CardDB.getRemainingFree() : 3;

  if (remaining <= 0 && !window._paidConfirmedOnce) {
    const linkBox = document.getElementById('generatedLinkBox');
    if (linkBox) {
      linkBox.innerHTML = `
        <div style="text-align:center;padding:8px 4px;">
          <div style="font-size:0.95rem;font-weight:900;color:#b91c1c;margin-bottom:6px;">
            Бесплатный лимит (3 открытки) исчерпан 🎄
          </div>
          <div style="font-size:0.84rem;color:#334155;margin-bottom:12px;">
            Стоимость следующей открытки — <b>1 BYN</b>. После оплаты ссылка и QR-код откроются мгновенно!
          </div>
          <button type="button" class="btn btn-red full-w" onclick="confirmTestPayment()">
            💳 Оплатить 1 BYN и получить ссылку
          </button>
        </div>
      `;
    }
    modal.classList.remove('hidden');
    return;
  }

  await finishGenerateAndShowModal(Boolean(window._paidConfirmedOnce));
  window._paidConfirmedOnce = false;
}

async function confirmTestPayment() {
  window._paidConfirmedOnce = true;
  await openShareModal();
}

async function finishGenerateAndShowModal(isPaid) {
  const modal = document.getElementById('payModal');
  const linkBox = document.getElementById('generatedLinkBox');
  if (linkBox) linkBox.textContent = 'Создаём короткую ссылку и QR-код... ⏳';
  if (modal) modal.classList.remove('hidden');

  const payload = {
    slides: slides,
    showProgress: showProgress,
    enableMusic: enableMusic,
    musicTrack: musicTrack,
    cardFrame: cardFrame
  };

  const rawUrl = window.location.href.split('?')[0];
  const base = rawUrl.endsWith('index.html') ? rawUrl.slice(0, -10) : rawUrl;
  const sep = base.endsWith('/') ? '' : '/';

  try {
    if (!window.CardDB) throw new Error('Не подключён файл js/db.js');
    const shortId = await CardDB.saveCard(payload, isPaid);
    currentPlayUrl = `${base}${sep}play.html?id=${shortId}`;
  } catch (e) {
    if (linkBox) {
      linkBox.innerHTML = `<div style="color:#b91c1c;font-weight:800;font-size:0.85rem;">Ошибка базы: ${escapeHtml(e.message)}</div>`;
    }
    return;
  }

  const remAfter = window.CardDB ? CardDB.getRemainingFree() : 0;
  if (linkBox) {
    linkBox.innerHTML = `
      <div style="word-break:break-all;font-weight:800;color:#1b4d3e;margin-bottom:6px;">${currentPlayUrl}</div>
      <div style="font-size:0.75rem;color:#64748b;">
        ${isPaid ? '✅ Оплачено (1 BYN)' : `🎁 Осталось бесплатных открыток: ${remAfter} из 3`}
      </div>
    `;
  }

  if (window.QRious) {
    new QRious({
      element: document.getElementById('qrCanvas'),
      value: currentPlayUrl,
      size: 400,
      level: 'M',
      foreground: '#1b4d3e',
      background: '#ffffff'
    });
  }

  const text = 'Тебе новогодняя интерактивная открытка 🎄';
  const tgBase = 'https://t.me' + '/share/url?url=';
  const tgBtn = document.getElementById('tgShareBtn');
  if (tgBtn) tgBtn.href = tgBase + encodeURIComponent(currentPlayUrl) + '&text=' + encodeURIComponent(text);

  const viberBtn = document.getElementById('viberShareBtn');
  if (viberBtn) viberBtn.href = 'viber://forward?text=' + encodeURIComponent(text + ' ' + currentPlayUrl);
}







function closePayModal() {
  const modal = document.getElementById('payModal');
  if (modal) modal.classList.add('hidden');
}

function downloadQR() {
  const canvas = document.getElementById('qrCanvas');
  if (!canvas) return;
  const link = document.createElement('a');
  link.download = 'novogodnyaya-otkrytka-qr.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function copyShareLink() {
  const text = currentPlayUrl || document.getElementById('generatedLinkBox').textContent;
  navigator.clipboard.writeText(text).then(() => {
    alert('Ссылка скопирована! Теперь отправь её в любой чат.');
  });
}

function openStudio() {
  document.getElementById('catalogScreen').classList.add('hidden');
  document.getElementById('studioScreen').classList.remove('hidden');
  document.getElementById('backToCatalogBtn').classList.remove('hidden');
  document.getElementById('topPayBtn').classList.remove('hidden');
  renderAll();
}

function showCatalog() {
  document.getElementById('studioScreen').classList.add('hidden');
  document.getElementById('catalogScreen').classList.remove('hidden');
  document.getElementById('backToCatalogBtn').classList.add('hidden');
  document.getElementById('topPayBtn').classList.add('hidden');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

(function initSnow() {
  const canvas = document.getElementById('snowCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const colors = [
    'rgba(245, 183, 0, 0.28)',
    'rgba(217, 56, 58, 0.22)',
    'rgba(27, 77, 62, 0.22)',
    'rgba(56, 189, 248, 0.24)'
  ];

  const flakes = Array.from({ length: 42 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    size: 5 + Math.random() * 5,
    speedY: 0.5 + Math.random() * 0.9,
    speedX: (Math.random() - 0.5) * 0.4,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.03,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);
    flakes.forEach(f => {
      f.y += f.speedY;
      f.x += f.speedX;
      f.angle += f.spin;
      if (f.y > h + 10) {
        f.y = -10;
        f.x = Math.random() * w;
      }
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.fillStyle = f.color;
      ctx.fillRect(-f.size / 2, -f.size / 2, f.size, f.size);
      ctx.restore();
    });
    requestAnimationFrame(tick);
  }
  tick();
})();

const catArt = document.getElementById('catTreeArt');
if (catArt) {
  catArt.style.width = '240px';
  catArt.style.height = '240px';
  catArt.innerHTML = `<img src="img/globe/2.png" alt="С Новым годом!" style="width:240px;height:240px;object-fit:contain;margin:0 auto;display:block;" />`;
}
