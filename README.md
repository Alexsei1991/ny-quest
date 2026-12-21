
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Статистика открыток — Админ-панель</title>
  <link href="https://googleapis.com" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; font-family: 'Nunito', sans-serif; }
    body { margin: 0; background: #f4f7f5; color: #1e293b; padding: 20px; }
    .wrap { max-width: 720px; margin: 0 auto; }
    .card { background: #fff; border-radius: 20px; padding: 22px; box-shadow: 0 10px 28px rgba(0,0,0,0.06); margin-bottom: 18px; }
    h1 { margin: 0 0 16px; font-size: 1.45rem; color: #1b4d3e; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    @media (min-width: 600px) { .grid { grid-template-columns: repeat(4, 1fr); } }
    .stat { background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 16px; padding: 14px; text-align: center; }
    .stat b { display: block; font-size: 1.7rem; color: #1b4d3e; margin-bottom: 2px; }
    .stat span { font-size: 0.78rem; font-weight: 800; color: #64748b; }
    .stat.paid b { color: #d9383a; }
    table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
    th, td { padding: 10px 8px; border-bottom: 1px solid #e2e8f0; text-align: left; }
    .badge-free { background: #e0f2fe; color: #0369a1; padding: 3px 8px; border-radius: 999px; font-weight: 800; font-size: 0.74rem; }
    .badge-paid { background: #fee2e2; color: #b91c1c; padding: 3px 8px; border-radius: 999px; font-weight: 800; font-size: 0.74rem; }
    input { padding: 10px 14px; border-radius: 12px; border: 1.5px solid #cbd5e1; font-size: 1rem; width: 100%; margin-bottom: 10px; }
    button { padding: 11px 18px; border-radius: 12px; border: none; background: #1b4d3e; color: #fff; font-weight: 800; cursor: pointer; width: 100%; }
  </style>
</head>
<body>
  <div class="wrap">
    <div id="loginBox" class="card" style="max-width:360px;margin:60px auto;">
      <h1>Вход в статистику 📊</h1>
      <input type="password" id="passInput" placeholder="Введи пароль владельца" />
      <button onclick="checkPass()">Открыть статистику</button>
    </div>

    <div id="dashBox" style="display:none;">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h1 style="margin:0;">Статистика сервиса 🎄</h1>
          <button style="width:auto;padding:8px 14px;font-size:0.82rem;" onclick="loadStats()">🔄 Обновить</button>
        </div>
        <div class="grid">
          <div class="stat"><b id="stTotal">0</b><span>Всего ссылок</span></div>
          <div class="stat"><b id="stFree">0</b><span>Бесплатных</span></div>
          <div class="stat paid"><b id="stPaid">0</b><span>Платных</span></div>
          <div class="stat paid"><b id="stMoney">0 BYN</b><span>Выручка</span></div>
        </div>
      </div>

      <div class="card">
        <h2 style="margin:0 0 12px;font-size:1.1rem;">Последние созданные открытки</h2>
        <table>
          <thead>
            <tr>
              <th>Код ссылки</th>
              <th>Тип</th>
              <th>Просмотры</th>
              <th>Дата создания</th>
            </tr>
          </thead>
          <tbody id="rowsBody"></tbody>
        </table>
      </div>
    </div>
  </div>

  <script src="js/db.js"></script>
  <script>
    const ADMIN_PASS = '2027';

    function checkPass() {
      if (document.getElementById('passInput').value === ADMIN_PASS) {
        document.getElementById('loginBox').style.display = 'none';
        document.getElementById('dashBox').style.display = 'block';
        loadStats();
      } else {
        alert('Неверный пароль');
      }
    }

    async function loadStats() {
      try {
        const rows = await CardDB.fetchAllStats();
        const total = rows.length;
        const paidRows = rows.filter(r => r.is_paid);
        const freeCount = total - paidRows.length;
        const money = paidRows.reduce((acc, r) => acc + Number(r.amount || 0), 0);

        document.getElementById('stTotal').textContent = total;
        document.getElementById('stFree').textContent = freeCount;
        document.getElementById('stPaid').textContent = paidRows.length;
        document.getElementById('stMoney').textContent = money + ' BYN';

        const tbody = document.getElementById('rowsBody');
        tbody.innerHTML = rows.slice(0, 30).map(r => {
          const dt = new Date(r.created_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
          const badge = r.is_paid
            ? `<span class="badge-paid">Платная (${r.amount} BYN)</span>`
            : `<span class="badge-free">Бесплатная</span>`;
          return `
            <tr>
              <td><a href="play.html?id=${r.id}" target="_blank" style="font-weight:800;color:#1b4d3e;">${r.id}</a></td>
              <td>${badge}</td>
              <td>👁 ${r.views || 0}</td>
              <td>${dt}</td>
            </tr>
          `;
        }).join('');
      } catch (e) {
        alert('Ошибка загрузки: ' + e.message);
      }
    }
  </script>
</body>
</html>

<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Тепло — Интерактивные новогодние открытки</title>
  <script>
    const f = document.createElement('link');
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis' + '.com/css2?family=Bad+Script&family=Caveat:wght@700&family=Nunito:wght@500;700;800;900&display=swap';
    document.head.appendChild(f);
  </script>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body class="ny-light">
  <canvas id="snowCanvas"></canvas>

  <!-- ШАПКА САЙТА -->
  <header class="topbar">
    <div class="brand" style="cursor:pointer;" onclick="showCatalog()">
      <span class="brand-icon">🎄</span>
      <div>
        <div class="brand-title">Тёплая Открытка</div>
        <div class="brand-sub">Интерактивные поздравления для близких</div>
      </div>
    </div>

    <div class="topbar-actions">
      <button type="button" id="backToCatalogBtn" class="btn btn-soft hidden" onclick="showCatalog()">
        ← На главную
      </button>
      <button type="button" id="topPayBtn" class="btn btn-red hidden" onclick="openShareModal()">
        Получить ссылку ✨
      </button>
    </div>
  </header>

  <!-- ЭКРАН 1: ГЛАВНАЯ ВИТРИНА С ОДНОЙ БОЛЬШОЙ КАРТОЧКОЙ ПО ЦЕНТРУ -->
  <section id="catalogScreen" class="catalog-wrap">
    <div class="hero-box">
      <div class="hero-pill">✨ Вместо обычной картинки в мессенджере</div>
      <h1>Создай живую новогоднюю открытку</h1>
      <p>Собери личное интерактивное поздравление за 2 минуты и отправь ссылкой в Telegram, Viber или Instagram</p>
    </div>

    <div class="single-card-center">
      <div class="occasion-card active-card featured-card" onclick="openStudio('ny')">
        <div class="card-ribbon">Новогодний выпуск 🎄</div>
        <div class="occ-art big-art" id="catTreeArt"></div>
        <h3>С Новым годом!</h3>
        <p>Уютная зимняя открытка с 3D-сказкой, фотоколлажем, письмом Деду Морозу и тёплым пожеланием</p>
        <div class="occ-footer">
          <span class="occ-price">Бесплатно</span>
          <span class="occ-cta">Создать открытку →</span>
        </div>
      </div>
    </div>
  </section>

  <!-- ЭКРАН 2: СТУДИЯ КОНСТРУКТОРА -->
  <main id="studioScreen" class="studio-layout hidden">
    <section class="preview-column">
      <div class="preview-hint">👆 Живой предпросмотр — так увидит получатель</div>

      <div class="phone-mockup">
        <div class="phone-notch"></div>
        <div class="phone-screen" id="phoneScreen"></div>
      </div>

      <div class="preview-nav">
        <button type="button" class="nav-pill" onclick="prevSlide()">← Назад</button>
        <span id="slideCounter" class="slide-counter">Экран 1 из 3</span>
        <button type="button" class="nav-pill" onclick="nextSlide()">Вперёд →</button>
      </div>
    </section>

    <section class="editor-column">
      <div class="editor-header">
        <h2>Настрой свою открытку</h2>
        <p>Выбирай экраны, меняй картинки и текст — всё сразу обновляется в телефоне</p>
      </div>

      <div class="slides-bar" id="slidesBar"></div>

      <div class="add-slide-box">
        <span class="add-label">+ Добавить экран:</span>
        <button type="button" class="chip-btn" onclick="addSlide('quiz')">🎭 3D-Сказка</button>
        <button type="button" class="chip-btn" onclick="addSlide('letter')">✉️ Письмо Деду Морозу</button>
        <button type="button" class="chip-btn" onclick="addSlide('scratch')">❄️ Растопить иней</button>
        <button type="button" class="chip-btn" onclick="addSlide('collage')">📸 Фотоколлаж</button>
        <button type="button" class="chip-btn" onclick="addSlide('runaway')">🌠 Звезда желаний</button>
        <button type="button" class="chip-btn" onclick="addSlide('globe')">🔮 Снежный шар</button>
        <button type="button" class="chip-btn" onclick="addSlide('fortune')">☕ Предсказание</button>
        <button type="button" class="chip-btn" onclick="addSlide('mood')">🎄 Сканер настроения</button>
        <button type="button" class="chip-btn" onclick="addSlide('candle')">🕯️ Задуй свечу</button>
        <button type="button" class="chip-btn" onclick="addSlide('clock')">🕰️ Без пяти двенадцать</button>
      </div>


      <div class="editor-card" id="slideEditor"></div>
    </section>
  </main>

  <!-- МОДАЛКА ГОТОВОЙ ССЫЛКИ И QR-КОДА -->
  <div id="payModal" class="modal-backdrop hidden">
    <div class="modal-card">
      <div class="modal-badge">🎄 Открытка готова!</div>
      <h3>Твоё поздравление собрано</h3>
      <p class="modal-desc">
        Отправь ссылку в мессенджер или скачай QR-код, чтобы распечатать и приклеить на подарок:
      </p>

      <!-- БЛОК QR-КОДА -->
      <div class="qr-box">
        <canvas id="qrCanvas"></canvas>
<button type="button" class="qr-download-btn" onclick="downloadQR()">
  📥 Скачать QR-код (PNG)
</button>

      </div>

      <!-- АККУРАТНАЯ КОМПАКТНАЯ СТРОКА ССЫЛКИ -->
      <div id="generatedLinkBox" class="link-box compact-link">https://...</div>

      <div id="shareActions">
        <button type="button" class="btn btn-green full-w" onclick="copyShareLink()">📋 Скопировать ссылку</button>
        <div class="share-row">
          <a id="tgShareBtn" class="btn btn-tg" target="_blank" rel="noopener">✈️ Telegram</a>
          <a id="viberShareBtn" class="btn btn-viber">💜 Viber</a>
        </div>
      </div>

      <button type="button" class="close-link" onclick="closePayModal()">Вернуться в конструктор</button>
    </div>
  </div>

  <script src="js/qr.js"></script>
  <script src="js/music.js"></script>
  <script src="js/snowglobe.js"></script>
  <script src="js/frost.js"></script>
  <script src="js/fortune.js"></script>
  <script src="js/finale.js"></script>
  <script src="js/star.js"></script>
  <script src="js/collage.js"></script>
  <script src="js/letter.js"></script>
  <script src="js/papercut.js"></script>
  <script src="js/mood.js"></script>
  <script src="js/candle.js"></script>
  <script src="js/clock.js"></script>
  <script src="js/db.js"></script>
  <script src="js/builder.js"></script>
</body>
</html>



<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Тебе новогодняя открытка 🎄</title>
  <script>
    const f = document.createElement('link');
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis' + '.com/css2?family=Bad+Script&family=Caveat:wght@700&family=Nunito:wght@500;700;800;900&display=swap';
    document.head.appendChild(f);
  </script>
  <link rel="stylesheet" href="css/style.css" />
  <style>
    body.play-page {
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .play-card {
      position: relative;
      z-index: 5;
      width: 100%;
      max-width: 410px;
      background: #ffffff;
      border: 2px solid #e2e8f0;
      border-radius: 28px;
      padding: 28px 22px;
      box-shadow: 0 20px 50px rgba(27, 77, 62, 0.14);
      text-align: center;
      animation: popIn 0.35s ease;
    }
    @keyframes popIn {
      from { opacity: 0; transform: translateY(10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .play-progress {
      font-size: 0.78rem;
      font-weight: 800;
      color: #64748b;
      margin-bottom: 10px;
    }
  </style>
</head>
<body class="ny-light play-page">
  <canvas id="snowCanvas"></canvas>

  <div class="play-card" id="playCard">
    <p style="color:#64748b; font-weight:700;">Загружаем открытку... 🎄</p>
  </div>

  <script src="js/music.js"></script>
  <script src="js/snowglobe.js"></script>
  <script src="js/frost.js"></script>
  <script src="js/fortune.js"></script>
  <script src="js/finale.js"></script>
  <script src="js/star.js"></script>
  <script src="js/collage.js"></script>
  <script src="js/letter.js"></script>
  <script src="js/papercut.js"></script>
  <script src="js/mood.js"></script>
  <script src="js/candle.js"></script>
  <script src="js/clock.js"></script>
  <script src="js/db.js"></script>
  <script src="js/player.js"></script>
</body>
</html>
