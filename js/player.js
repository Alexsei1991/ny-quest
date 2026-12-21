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

function renderArtHtml(artKey) {
  const key = String(artKey || '');
  if (key.startsWith('data:image/')) {
    return `<img src="${key}" alt="Открытка" />`;
  }
  if (key.includes('/')) {
    return `<img src="img/${key}.png" alt="Открытка" />`;
  }
  return ART[key] || ART.tree;
}

let slides = [];
let step = 0;
let showProgress = true;
let enableMusic = true;
let cardFrame = 'none';

function decodeData(str) {
  let b64 = str.split('-').join('+').split('_').join('/');
  while (b64.length % 4) b64 += '=';
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return JSON.parse(new TextDecoder().decode(bytes));
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSlide() {
  const card = document.getElementById('playCard');
  const s = slides[step];
  if (!s) return;

  card.classList.remove('frost-mode', 'finale-mode', 'star-mode', 'candle-mode', 'clock-mode');

  const artSvg = renderArtHtml(s.art);
  const pct = Math.round(((step + 1) / slides.length) * 100);
  const progress = showProgress
    ? `<div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>`
    : '';
  const musicWidget = (enableMusic && window.MusicBox) ? MusicBox.renderWidget() : '';

  if (s.type === 'cover') {
    const fullTitle = s.recipientName && s.recipientName.trim()
      ? `${s.title} ${s.recipientName.trim()}`
      : s.title;
    card.innerHTML = `
      ${musicWidget}
      ${progress}
      <span class="p-badge">${escapeHtml(s.badge)}</span>
      <div class="p-art">${artSvg}</div>
      <h2 class="p-title" style="font-size:1.5rem;">${escapeHtml(fullTitle)}</h2>
      <p class="p-text" style="font-size:1rem;">${escapeHtml(s.text)}</p>
      <button type="button" class="btn btn-red full-w" onclick="nextStep()">${escapeHtml(s.btnText || 'Открыть открытку')}</button>
    `;
  } else if (s.type === 'quiz') {
    card.innerHTML = `
      ${musicWidget}
      ${progress}
      <span class="p-badge">${escapeHtml(s.badge)}</span>
      ${window.PaperCutScene ? PaperCutScene.renderHtml(s, true) : ''}
    `;
    if (window.PaperCutScene) PaperCutScene.init();
  } else if (s.type === 'scratch') {
    card.classList.add('frost-mode');
    card.innerHTML = window.FrostWindow
      ? FrostWindow.renderFullScreenCard(s, progress, musicWidget, true)
      : '';
    if (window.FrostWindow) {
      FrostWindow.init(s, function () {
        nextStep();
      });
    }
  } else if (s.type === 'fortune') {
    card.innerHTML = `
      ${musicWidget}
      ${progress}
      <span class="p-badge">${escapeHtml(s.badge)}</span>
      <h2 class="p-title">${escapeHtml(s.title)}</h2>
      ${window.FortuneCookie ? FortuneCookie.renderHtml(s.customPrediction || '', true) : ''}
    `;
    if (window.FortuneCookie) FortuneCookie.init(true);
  } else if (s.type === 'globe') {
    card.innerHTML = `
      ${musicWidget}
      ${progress}
      <span class="p-badge">${escapeHtml(s.badge)}</span>
      <h2 class="p-title">${escapeHtml(s.title)}</h2>
      ${window.SnowGlobe ? SnowGlobe.renderHtml(s.figure, escapeHtml(s.plaque), true) : ''}
    `;
    if (window.SnowGlobe) SnowGlobe.init();
  } else if (s.type === 'collage') {
    card.innerHTML = `
      ${musicWidget}
      ${progress}
      <span class="p-badge">${escapeHtml(s.badge)}</span>
      <h2 class="p-title">${escapeHtml(s.title)}</h2>
      ${window.PhotoCollage ? PhotoCollage.renderHtml(s) : ''}
      <button type="button" class="btn btn-green full-w" onclick="nextStep()">Дальше →</button>
    `;
  } else if (s.type === 'letter') {
    card.innerHTML = `
      ${musicWidget}
      ${progress}
      <span class="p-badge">${escapeHtml(s.badge)}</span>
      ${window.SantaLetter ? SantaLetter.renderHtml(s, true) : ''}
    `;
  } else if (s.type === 'mood') {
    card.innerHTML = `
      ${musicWidget}
      ${progress}
      <span class="p-badge">${escapeHtml(s.badge)}</span>
      ${window.MoodScanner ? MoodScanner.renderHtml(s, true) : ''}
    `;
    if (window.MoodScanner) MoodScanner.init(s);

  } else if (s.type === 'candle') {
    card.classList.add('candle-mode');
    card.innerHTML = window.WishCandle ? WishCandle.renderFullScreenCard(s, progress, musicWidget, true) : '';
  
  } else if (s.type === 'runaway') {
    card.classList.add('star-mode');
    card.innerHTML = window.StarCatch ? StarCatch.renderFullScreenCard(s, progress, musicWidget, true) : '';
    if (window.StarCatch) StarCatch.init(s, true);

  } else if (s.type === 'clock') {
    card.classList.add('clock-mode');
    card.innerHTML = window.NewYearClock ? NewYearClock.renderFullScreenCard(s, progress, musicWidget, true) : '';
    if (window.NewYearClock) NewYearClock.init(true);
  

  } else if (s.type === 'final') {
    card.classList.add('finale-mode');
    card.innerHTML = window.FinaleSleigh ? FinaleSleigh.renderHtml(s.title, s.text, s.gift, true, progress, musicWidget, s.art) : '';
    if (window.FinaleSleigh) FinaleSleigh.init();
  }
}
function nextStep() {
  if (step === 0 && enableMusic && window.MusicBox) {
    MusicBox.start();
  }
  if (step < slides.length - 1) {
    step++;
    renderSlide();
  }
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
      if (f.y > h + 10) { f.y = -10; f.x = Math.random() * w; }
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

(async function start() {
  const card = document.getElementById('playCard');
  const params = new URLSearchParams(window.location.search);
  const shortId = params.get('id');
  const raw = params.get('d');

  if (!shortId && !raw) {
    card.innerHTML = `<h3 class="p-title">Открытка не найдена</h3><p class="p-text">Похоже, ссылка неполная.</p><a href="index.html" class="btn btn-red full-w">Создать новую открытку</a>`;
    return;
  }

  try {
    let parsed = null;
    if (shortId && window.CardDB) {
      parsed = await CardDB.loadCard(shortId);
    } else if (raw) {
      parsed = decodeData(raw);
    }

    if (!parsed) throw new Error('not_found');

    slides = parsed.slides || [];
    showProgress = parsed.showProgress !== false;
    enableMusic = parsed.enableMusic !== false;
    if (parsed.musicTrack && window.MusicBox) {
      MusicBox.setTrack(parsed.musicTrack, false);
    }
    cardFrame = parsed.cardFrame || 'none';
    card.classList.add('frame-' + cardFrame);
    if (!slides.length) throw new Error('empty');
    renderSlide();
  } catch (e) {
    card.innerHTML = `<h3 class="p-title">Открытка не найдена</h3><p class="p-text">Возможно, ссылка устарела или введена с ошибкой.</p><a href="index.html" class="btn btn-red full-w">Собрать новую открытку</a>`;
  }
})();

