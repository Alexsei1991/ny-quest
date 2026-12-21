(function () {
  let starAnimId = null;

  const STAR_WISHES = [
    { id: 'sw1',  label: 'Самое заветное',     text: 'Загадай желание — в 2027 году оно обязательно сбудется!' },
    { id: 'sw2',  label: 'Счастье и любовь',    text: 'Пусть каждый день нового года будет наполнен любовью и теплом!' },
    { id: 'sw3',  label: 'Удача и победы',      text: 'Лови удачу за хвост! 2027 год принесёт грандиозные победы!' },
    { id: 'sw4',  label: 'Путешествия',         text: 'Впереди год невероятных открытий, дорог и ярких впечатлений!' },
    { id: 'sw5',  label: 'Волшебство рядом',    text: 'Пусть чудеса случаются с тобой каждый день нового года!' },
    { id: 'sw6',  label: 'Финансовый успех',    text: 'Пусть 2027 год принесёт лёгкость, достаток и исполнение планов!' },
    { id: 'sw7',  label: 'Здоровье и энергия',  text: 'Крепкого здоровья, бодрости и неиссякаемого вдохновения!' },
    { id: 'sw8',  label: 'Верные друзья',       text: 'Пусть рядом всегда будут самые тёплые, надёжные и близкие люди!' },
    { id: 'sw9',  label: 'Яркие эмоции',        text: 'Пусть 2027-й подарит море поводов для искренней улыбки и смеха!' },
    { id: 'sw10', label: 'Уют в доме',          text: 'Мира, гармонии, тепла и волшебного уюта в твоём доме!' },
    { id: 'sw11', label: 'Смелые мечты',        text: 'Не бойся мечтать масштабно — звёзды в 2027 году на твоей стороне!' },
    { id: 'sw12', label: 'С Новым 2027 годом',  text: 'С Новым годом! Пусть он станет самым счастливым в твоей жизни!' }
  ];

  window.StarCatch = {
    wishes: STAR_WISHES,
    renderFullScreenCard: function (slideData, progressHtml, musicHtml, isPlayer) {
      const queue = (slideData.wishQueue && slideData.wishQueue.length)
        ? slideData.wishQueue
        : ['sw1'];
      const cleanTitle = (slideData.title || 'Поймай падающую звезду!').replace(/✨/g, '').trim();

      return `
        ${musicHtml || ''}
        <div class="star-top-ui">
          ${progressHtml || ''}
          <div id="starHintText" class="star-title-hint" style="font-size:1rem;">${escapeHtml(cleanTitle)}</div>
          <div id="starCounterBadge" style="text-align:center;font-size:0.74rem;font-weight:800;color:#93c5fd;margin-top:4px;">
            Звезда 1 из ${queue.length}
          </div>
        </div>

        <canvas id="starCatchCanvas" class="star-full-canvas" width="290" height="510"></canvas>

        <div id="starWishBox" class="star-wish-reveal">
          <span class="star-wish-badge" id="starWishBadge">Звезда 1 из ${queue.length}</span>
          <div class="star-wish-phrase" id="starWishPhrase"></div>
        </div>

        <div class="star-bottom-ui">
          ${isPlayer
            ? `<button type="button" id="starNextBtn" class="btn btn-green full-w hidden" onclick="nextStep()">Дальше →</button>`
            : `<button type="button" class="btn btn-green full-w" onclick="nextSlide()">Дальше →</button>`
          }
        </div>
      `;
    },
    init: function (slideData, isPlayer) {
      cancelAnimationFrame(starAnimId);
      const canvas = document.getElementById('starCatchCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;

      const queueIds = (slideData && slideData.wishQueue && slideData.wishQueue.length)
        ? slideData.wishQueue
        : ['sw1'];

      const phrases = queueIds.map(id => {
        if (id === 'custom' && slideData.customWishText) return slideData.customWishText;
        const found = STAR_WISHES.find(w => w.id === id);
        return found ? found.text : STAR_WISHES[0].text;
      });

      let currentStarIdx = 0;

      const bgStars = Array.from({ length: 75 }, () => ({
        x: Math.random() * W,
        y: Math.random() * (H * 0.85),
        r: 0.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.035,
        isCross: Math.random() > 0.82
      }));

      const constellations = [
        { pts: [[34, 118], [58, 104], [88, 120], [114, 144], [116, 180], [154, 182], [162, 148], [114, 144]] },
        { pts: [[252, 92], [228, 110], [208, 134], [194, 160], [168, 168], [174, 192], [200, 185], [194, 160]] },
        { pts: [[48, 325], [76, 358], [108, 336], [138, 368], [168, 332]] }
      ];

      let comet = {
        x: W * 0.25,
        y: H * 0.28,
        vx: 2.3,
        vy: 1.9,
        r: 14,
        cooldown: false,
        allDone: false
      };

      let tail = [];
      let burstParticles = [];
      let tick = 0;

      function drawHorizon() {
        // Дальний горный хребет
        ctx.fillStyle = '#071226';
        ctx.beginPath();
        ctx.moveTo(0, H * 0.84);
        ctx.quadraticCurveTo(W * 0.28, H * 0.76, W * 0.56, H * 0.83);
        ctx.quadraticCurveTo(W * 0.82, H * 0.77, W, H * 0.82);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.fill();

        // Тёмные силуэты елей по нижнему краю
        ctx.fillStyle = '#030814';
        const trees = [
          [18, H * 0.92, 68, 28], [44, H * 0.94, 52, 22], [72, H * 0.95, 38, 18],
          [W - 18, H * 0.92, 72, 30], [W - 46, H * 0.94, 50, 22], [W - 74, H * 0.95, 36, 16]
        ];
        trees.forEach(([tx, baseY, h, w]) => {
          for (let i = 0; i < 3; i++) {
            const topY = baseY - h + i * (h * 0.25);
            const botY = topY + h * 0.42;
            const hw = w * 0.35 + i * (w * 0.22);
            ctx.beginPath();
            ctx.moveTo(tx, topY);
            ctx.lineTo(tx - hw, botY);
            ctx.lineTo(tx + hw, botY);
            ctx.closePath();
            ctx.fill();
          }
        });
        ctx.fillRect(0, H * 0.91, W, H * 0.09);
      }

      function drawStarShape(cx, cy, spikes, outerR, innerR, rot) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const a = (i * Math.PI) / spikes;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      function catchStar() {
        if (comet.cooldown || comet.allDone) return;
        comet.cooldown = true;

        if (navigator.vibrate) navigator.vibrate([45, 30, 70]);

        const colors = ['#fde047', '#ffffff', '#fbbf24', '#38bdf8', '#f472b6'];
        for (let i = 0; i < 75; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 1.4 + Math.random() * 5.2;
          burstParticles.push({
            x: comet.x,
            y: comet.y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 2 + Math.random() * 3.2,
            life: 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            isStar: i % 4 === 0
          });
        }

        const bounceAngle = Math.atan2(-comet.vy, -comet.vx) + (Math.random() - 0.5) * 1.1;
        const speed = 3.6;
        comet.vx = Math.cos(bounceAngle) * speed;
        comet.vy = Math.sin(bounceAngle) * speed;

        const wishBox = document.getElementById('starWishBox');
        const wishBadge = document.getElementById('starWishBadge');
        const wishPhrase = document.getElementById('starWishPhrase');

        if (wishBadge) wishBadge.textContent = `Звезда ${currentStarIdx + 1} из ${phrases.length}`;
        if (wishPhrase) wishPhrase.textContent = phrases[currentStarIdx];
        if (wishBox) {
          wishBox.classList.remove('visible');
          void wishBox.offsetWidth;
          wishBox.classList.add('visible');
        }

        currentStarIdx++;

        if (currentStarIdx < phrases.length) {
          const counterEl = document.getElementById('starCounterBadge');
          if (counterEl) counterEl.textContent = `Звезда ${currentStarIdx + 1} из ${phrases.length}`;

          setTimeout(() => {
            if (wishBox) wishBox.classList.remove('visible');
            comet.vx *= 0.72;
            comet.vy *= 0.72;
            comet.cooldown = false;
          }, 1900);
        } else {
          comet.allDone = true;
          comet.vx *= 1.8;
          comet.vy *= 1.8;

          const hint = document.getElementById('starHintText');
          const counterEl = document.getElementById('starCounterBadge');
          if (hint) hint.style.opacity = '0';
          if (counterEl) counterEl.style.opacity = '0';

          if (isPlayer) {
            const btn = document.getElementById('starNextBtn');
            if (btn) setTimeout(() => btn.classList.remove('hidden'), 650);
          }
        }
      }

      function handlePointer(e) {
        if (comet.cooldown || comet.allDone) return;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        const px = (clientX - rect.left) * (W / rect.width);
        const py = (clientY - rect.top) * (H / rect.height);

        const dist = Math.hypot(px - comet.x, py - comet.y);
        if (dist <= 48) {
          catchStar();
        }
      }

      canvas.onmousedown = handlePointer;
      canvas.ontouchstart = (e) => {
        e.preventDefault();
        handlePointer(e);
      };

      function loop() {
        ctx.clearRect(0, 0, W, H);
        tick++;

        // 1. Мерцающие звёзды и сияющие крестообразные звёздочки
        bgStars.forEach(s => {
          s.phase += s.speed;
          const alpha = 0.25 + (Math.sin(s.phase) + 1) * 0.37;
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          if (s.isCross) {
            drawStarShape(s.x, s.y, 4, s.r * 2.5, s.r * 0.5, 0);
          } else {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // 2. Созвездия с мягким голубым свечением
        constellations.forEach(c => {
          ctx.save();
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.34)';
          ctx.lineWidth = 1.2;
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 6;
          ctx.beginPath();
          c.pts.forEach(([x, y], idx) => {
            if (idx === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });
          ctx.stroke();

          c.pts.forEach(([x, y]) => {
            ctx.fillStyle = '#e0f2fe';
            ctx.beginPath();
            ctx.arc(x, y, 2.4, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
        });

        // 3. Горный горизонт и ели внизу
        drawHorizon();

        // 4. Движение и рикошет падающей звезды
        comet.x += comet.vx;
        comet.y += comet.vy;

        if (!comet.allDone) {
          const padX = 24;
          const padTop = 85;
          const padBot = 95;

          if (comet.x <= padX || comet.x >= W - padX) {
            comet.vx *= -1;
            comet.x = Math.max(padX, Math.min(W - padX, comet.x));
          }
          if (comet.y <= padTop || comet.y >= H - padBot) {
            comet.vy *= -1;
            comet.y = Math.max(padTop, Math.min(H - padBot, comet.y));
          }
        }

        const isVisible = comet.x > -40 && comet.x < W + 40 && comet.y > -40 && comet.y < H + 40;
        if (isVisible) {
          tail.push({
            x: comet.x,
            y: comet.y,
            ox: (Math.random() - 0.5) * 6,
            oy: (Math.random() - 0.5) * 6,
            life: 1
          });
        }

        // Искрящийся шлейф кометы
        for (let i = tail.length - 1; i >= 0; i--) {
          const t = tail[i];
          t.life -= 0.036;
          if (t.life <= 0) {
            tail.splice(i, 1);
            continue;
          }
          ctx.fillStyle = `rgba(253, 224, 71, ${t.life * 0.5})`;
          ctx.beginPath();
          ctx.arc(t.x, t.y, comet.r * 0.72 * t.life, 0, Math.PI * 2);
          ctx.fill();

          if (i % 2 === 0) {
            ctx.fillStyle = `rgba(255, 255, 255, ${t.life * 0.85})`;
            ctx.beginPath();
            ctx.arc(t.x + t.ox, t.y + t.oy, 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        if (isVisible) {
          const halo = ctx.createRadialGradient(comet.x, comet.y, 2, comet.x, comet.y, 34);
          halo.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
          halo.addColorStop(0.4, 'rgba(253, 224, 71, 0.6)');
          halo.addColorStop(1, 'rgba(253, 224, 71, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(comet.x, comet.y, 34, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#fef9c3';
          drawStarShape(comet.x, comet.y, 5, 13.5, 5.5, tick * 0.04);
        }

        // 5. Искры взрыва при поимке
        for (let i = burstParticles.length - 1; i >= 0; i--) {
          const p = burstParticles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy = p.vy * 0.96 + 0.04;
          p.life -= 0.016;
          if (p.life <= 0) {
            burstParticles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          if (p.isStar) {
            drawStarShape(p.x, p.y, 4, p.r * 2.2, p.r * 0.8, tick * 0.05);
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        starAnimId = requestAnimationFrame(loop);
      }

      loop();
    }
  };
})();
