(function () {
  let frostSparkId = null;

  const FROST_ITEMS = [
    { id: 'f1',  mark: '✦', label: 'Всё сбудется',     text: 'Всё сбудется!' },
    { id: 'f2',  mark: '★', label: 'Полный джингл белс', text: 'Полный джингл белс!' },
    { id: 'f3',  mark: '❄', label: 'HO-HO-HO!',        text: 'HO-HO-HO!' },
    { id: 'f4',  mark: '♥', label: 'Верю в Деда Мороза', text: 'Верю в Деда Мороза' },
    { id: 'f5',  mark: '♡', label: 'Обнимаю',          text: 'Обнимаю!' },
    { id: 'f6',  mark: '✧', label: 'С НГ, крч!',        text: 'С НГ, крч!' },
    { id: 'f7',  mark: '★', label: 'Счастья в новом году', text: 'Счастья в новом году!' },
    { id: 'f8',  mark: '❄', label: 'Год был трындец...', text: 'Год был трындец...' },
    { id: 'f9',  mark: '✦', label: 'С Новым 2027 годом', text: 'С Новым 2027 годом!' },
    { id: 'f10', mark: '★', label: 'Загадай желание',  text: 'Загадай желание!' },
    { id: 'f11', mark: '✧', label: 'Магия уже близко', text: 'Магия уже близко!' },
    { id: 'f12', mark: '❄', label: 'Пусть 2027 удивит', text: 'Пусть 2027 удивит!' },
    { id: 'f13', mark: '♥', label: 'Чудес и мандаринов', text: 'Чудес и мандаринов!' },
    { id: 'f14', mark: '★', label: 'За нас в 2027',     text: 'За нас в 2027!' },
    { id: 'f15', mark: '♡', label: 'Тепла и уюта',     text: 'Тепла и уюта!' },
    { id: 'f16', mark: '✦', label: 'Время сиять',      text: 'Время сиять!' },
    { id: 'f17', mark: '♡', label: 'Главное чудо года', text: 'Главное чудо года!' },
    { id: 'f18', mark: '★', label: 'Пора за подарками', text: 'Пора за подарками!' },
    { id: 'f19', mark: '❄', label: 'Новогодний вайб',  text: 'Новогодний вайб!' },
    { id: 'f20', mark: '✧', label: 'Удачи на весь 2027', text: 'Удачи на весь 2027!' },
    { id: 'f21', mark: '♡', label: 'Happy Holidays!',  text: 'Happy Holidays!' },
    { id: 'f22', mark: '❄', label: 'Мира и радости дому', text: 'Мира и радости дому!' },
    { id: 'f23', mark: '★', label: 'Загадывай — сбудется', text: 'Загадывай — сбудется!' }
  ];

  // Рисуем ажурные морозные узоры по углам стекла
  function drawCornerFrost(ctx, W, H) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineCap = 'round';

    const corners = [
      [0, 0, 1, 1],
      [W, 0, -1, 1],
      [0, H, 1, -1],
      [W, H, -1, -1]
    ];

    corners.forEach(([cx, cy, dx, dy]) => {
      for (let b = 0; b < 5; b++) {
        const angle = (b * 0.34) + 0.12;
        const len = 62 + (b % 2) * 28;
        const ex = cx + Math.cos(angle) * len * dx;
        const ey = cy + Math.sin(angle) * len * dy;

        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(cx + Math.cos(angle + 0.15) * (len * 0.55) * dx, cy + Math.sin(angle - 0.15) * (len * 0.55) * dy, ex, ey);
        ctx.stroke();

        // Мелкие ледяные веточки на узоре
        for (let t = 0.3; t <= 0.85; t += 0.25) {
          const bx = cx + (ex - cx) * t;
          const by = cy + (ey - cy) * t;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(angle + 0.55) * 14 * dx, by + Math.sin(angle + 0.55) * 14 * dy);
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(angle - 0.55) * 14 * dx, by + Math.sin(angle - 0.55) * 14 * dy);
          ctx.stroke();
        }
      }
    });
    ctx.restore();
  }

  window.FrostWindow = {
    items: FROST_ITEMS,
    initMiniPad: function (canvasId, savedDataUrl, onSave) {
      const pad = document.getElementById(canvasId);
      if (!pad) return;
      const ctx = pad.getContext('2d');
      ctx.clearRect(0, 0, pad.width, pad.height);
      ctx.strokeStyle = '#1b4d3e';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (savedDataUrl) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0, pad.width, pad.height);
        img.src = savedDataUrl;
      }

      let drawing = false;
      function getPos(e) {
        const r = pad.getBoundingClientRect();
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        const cy = e.touches ? e.touches[0].clientY : e.clientY;
        return {
          x: (cx - r.left) * (pad.width / r.width),
          y: (cy - r.top) * (pad.height / r.height)
        };
      }

      pad.onmousedown = (e) => {
        drawing = true;
        const p = getPos(e);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
      };
      pad.onmousemove = (e) => {
        if (!drawing) return;
        const p = getPos(e);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      };
      window.addEventListener('mouseup', () => {
        if (drawing) {
          drawing = false;
          if (onSave) onSave(pad.toDataURL('image/png'));
        }
      });

      pad.ontouchstart = (e) => {
        e.preventDefault();
        drawing = true;
        const p = getPos(e);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
      };
      pad.ontouchmove = (e) => {
        if (!drawing) return;
        e.preventDefault();
        const p = getPos(e);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      };
      pad.ontouchend = () => {
        if (drawing) {
          drawing = false;
          if (onSave) onSave(pad.toDataURL('image/png'));
        }
      };
    },
    renderFullScreenCard: function (slideData, progressHtml, musicHtml, isPlayer) {
      const deck = (slideData.deck && slideData.deck.length)
        ? slideData.deck
        : [{ id: 'f1' }, { id: 'f2' }];

      return `
        ${musicHtml || ''}
        <div style="position:relative;z-index:20;padding:14px 16px 0;">
          ${progressHtml || ''}
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:26px;">
            <span id="frostDeckCounter" style="font-size:0.74rem;font-weight:800;color:#e0f2fe;background:rgba(15,23,42,0.45);padding:3px 10px;border-radius:999px;">
              Стекло 1 из ${deck.length}
            </span>
            <button type="button" onclick="FrostWindow.clearInstant()" style="font-size:0.72rem;font-weight:800;color:#fef9c3;background:rgba(15,23,42,0.45);border:1px solid rgba(254,249,195,0.35);padding:3px 10px;border-radius:999px;cursor:pointer;">
              ✨ Стереть всё
            </button>
          </div>
        </div>

        <div id="frostGlassWrap" style="position:relative;flex:1;display:flex;align-items:center;justify-content:center;padding:16px;transition:transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease;">
          <div id="frostSecretLayer" style="text-align:center;z-index:2;pointer-events:none;padding:12px;"></div>
        </div>

        <canvas id="frostTopCanvas" width="290" height="510" style="position:absolute;inset:0;width:100%;height:100%;z-index:10;touch-action:none;cursor:pointer;"></canvas>
        <canvas id="frostSparkCanvas" width="290" height="510" style="position:absolute;inset:0;width:100%;height:100%;z-index:12;pointer-events:none;"></canvas>

        <div style="position:relative;z-index:20;padding:0 16px 18px;">
          <div style="width:100%;height:5px;background:rgba(255,255,255,0.22);border-radius:99px;overflow:hidden;margin-bottom:6px;">
            <div id="frostClearBar" style="width:0%;height:100%;background:linear-gradient(90deg,#38bdf8,#fde047);transition:width 0.15s ease;"></div>
          </div>
          <div id="frostHintLabel" style="text-align:center;font-size:0.76rem;font-weight:800;color:#ffffff;text-shadow:0 1px 6px rgba(0,0,0,0.6);margin-bottom:8px;">
            Растопи иней пальцем (0%)
          </div>
          ${isPlayer
            ? `<button type="button" id="frostNextBtn" class="btn btn-green full-w hidden" onclick="nextStep()">Дальше →</button>`
            : `<button type="button" class="btn btn-green full-w" onclick="nextSlide()">Дальше →</button>`
          }
        </div>
      `;
    },
    init: function (slideData, onComplete) {
      cancelAnimationFrame(frostSparkId);
      const topCanvas = document.getElementById('frostTopCanvas');
      const sparkCanvas = document.getElementById('frostSparkCanvas');
      const secretLayer = document.getElementById('frostSecretLayer');
      if (!topCanvas || !secretLayer) return;

      const ctx = topCanvas.getContext('2d');
      const sCtx = sparkCanvas ? sparkCanvas.getContext('2d') : null;
      const W = topCanvas.width;
      const H = topCanvas.height;

      const deck = (slideData.deck && slideData.deck.length)
        ? slideData.deck
        : [{ id: 'f1' }, { id: 'f2' }];

      let layerIdx = 0;
      let isTransitioning = false;
      let sparks = [];

      function spawnIceSparks(x, y) {
        for (let i = 0; i < 6; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 0.8 + Math.random() * 2.4;
          sparks.push({
            x, y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 0.5,
            r: 1.5 + Math.random() * 2.2,
            life: 1,
            isDrop: i % 2 === 0
          });
        }
      }

      function animSparks() {
        if (sCtx) {
          sCtx.clearRect(0, 0, W, H);
          for (let i = sparks.length - 1; i >= 0; i--) {
            const p = sparks[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.08;
            p.life -= 0.035;
            if (p.life <= 0) {
              sparks.splice(i, 1);
              continue;
            }
            sCtx.save();
            sCtx.globalAlpha = Math.max(0, p.life);
            sCtx.fillStyle = p.isDrop ? '#bae6fd' : '#ffffff';
            sCtx.beginPath();
            sCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            sCtx.fill();
            sCtx.restore();
          }
        }
        frostSparkId = requestAnimationFrame(animSparks);
      }
      animSparks();

      function setupCurrentGlass() {
        isTransitioning = false;
        const item = deck[layerIdx];
        const counter = document.getElementById('frostDeckCounter');
        const bar = document.getElementById('frostClearBar');
        const hint = document.getElementById('frostHintLabel');
        const wrap = document.getElementById('frostGlassWrap');

        if (wrap) {
          wrap.style.transform = 'translateY(0)';
          wrap.style.opacity = '1';
        }
        if (counter) counter.textContent = `Стекло ${layerIdx + 1} из ${deck.length}`;
        if (bar) bar.style.width = '0%';
        if (hint) hint.textContent = 'Растопи иней пальцем (0%)';

        // Рисуем тайное послание под слоем инея
        if (item.id === 'custom' && item.customDrawing) {
          secretLayer.innerHTML = `<img src="${item.customDrawing}" alt="Рисунок" style="max-width:230px;max-height:230px;filter:drop-shadow(0 4px 12px rgba(255,255,255,0.6));" />`;
        } else {
          const found = FROST_ITEMS.find(x => x.id === item.id) || FROST_ITEMS[0];
          secretLayer.innerHTML = `
            <div style="font-family:'Bad Script',cursive;font-size:2.1rem;color:#ffffff;line-height:1.2;text-shadow:0 3px 14px rgba(15,23,42,0.55);">
              ${escapeHtml(found.text)}
            </div>
          `;
        }

        // Заливаем стекло плотным морозным инеем + узоры по углам
        ctx.globalCompositeOperation = 'source-over';
        const grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, 'rgba(224, 242, 254, 0.94)');
        grad.addColorStop(0.5, 'rgba(186, 230, 253, 0.92)');
        grad.addColorStop(1, 'rgba(240, 249, 255, 0.95)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Зернистость инея
        for (let i = 0; i < 650; i++) {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.55)' : 'rgba(148,163,184,0.22)';
          ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
        }

        drawCornerFrost(ctx, W, H);
      }

      function advanceGlass() {
        if (isTransitioning) return;
        isTransitioning = true;

        if (navigator.vibrate) navigator.vibrate([35, 30, 55]);
        ctx.clearRect(0, 0, W, H);

        const bar = document.getElementById('frostClearBar');
        const hint = document.getElementById('frostHintLabel');
        if (bar) bar.style.width = '100%';
        if (hint) hint.textContent = 'Стекло растоплено! ✨';

        setTimeout(() => {
          if (layerIdx < deck.length - 1) {
            const wrap = document.getElementById('frostGlassWrap');
            if (wrap) {
              wrap.style.transform = 'translateY(-45px)';
              wrap.style.opacity = '0';
            }
            setTimeout(() => {
              layerIdx++;
              setupCurrentGlass();
            }, 420);
          } else {
            const nextBtn = document.getElementById('frostNextBtn');
            if (nextBtn) nextBtn.classList.remove('hidden');
            if (hint) hint.textContent = 'Все стёкла растоплены! 🎉';
          }
        }, 700);
      }

      this.clearInstant = function () {
        advanceGlass();
      };

      function checkClearedPercent() {
        if (isTransitioning) return;
        const imgData = ctx.getImageData(0, 0, W, H).data;
        let cleared = 0;
        let total = 0;
        for (let i = 3; i < imgData.length; i += 64) {
          total++;
          if (imgData[i] < 60) cleared++;
        }
        const pct = Math.min(100, Math.round((cleared / total) * 100));
        const bar = document.getElementById('frostClearBar');
        const hint = document.getElementById('frostHintLabel');
        if (bar) bar.style.width = pct + '%';
        if (hint) hint.textContent = `Растопи иней пальцем (${pct}%)`;

        if (pct >= 30) {
          advanceGlass();
        }
      }

      let erasing = false;
      let moveCount = 0;

      function scratchAt(clientX, clientY) {
        if (isTransitioning) return;
        const r = topCanvas.getBoundingClientRect();
        const x = (clientX - r.left) * (W / r.width);
        const y = (clientY - r.top) * (H / r.height);

        ctx.globalCompositeOperation = 'destination-out';
        const rad = ctx.createRadialGradient(x, y, 4, x, y, 28);
        rad.addColorStop(0, 'rgba(0,0,0,1)');
        rad.addColorStop(0.7, 'rgba(0,0,0,0.85)');
        rad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(x, y, 28, 0, Math.PI * 2);
        ctx.fill();

        spawnIceSparks(x, y);
        moveCount++;
        if (moveCount % 6 === 0) checkClearedPercent();
      }

      topCanvas.onmousedown = (e) => { erasing = true; scratchAt(e.clientX, e.clientY); };
      topCanvas.onmousemove = (e) => { if (erasing) scratchAt(e.clientX, e.clientY); };
      window.addEventListener('mouseup', () => { erasing = false; });

      topCanvas.ontouchstart = (e) => {
        e.preventDefault();
        erasing = true;
        scratchAt(e.touches[0].clientX, e.touches[0].clientY);
      };
      topCanvas.ontouchmove = (e) => {
        if (!erasing) return;
        e.preventDefault();
        scratchAt(e.touches[0].clientX, e.touches[0].clientY);
      };
      topCanvas.ontouchend = () => { erasing = false; };

      setupCurrentGlass();
    }
  };
})();
