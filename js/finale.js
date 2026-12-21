(function () {
  let finaleAnimId = null;

  window.FinaleSleigh = {
    renderHtml: function (titleText, bodyText, giftText, isPlayer, progressHtml, musicHtml, bgArt) {
      const sceneId = bgArt || 'ny/finale';
      const imgPath = 'img/' + sceneId + '.png';
      return `
        ${musicHtml || ''}
        <div style="position:relative;z-index:20;padding:14px 16px 0;">${progressHtml || ''}</div>

        <div style="position:absolute;inset:0;overflow:hidden;z-index:1;pointer-events:none;">
          <img src="${imgPath}" alt="Финал" style="width:100%;height:100%;object-fit:cover;animation:finaleKenBurns 14s ease-in-out infinite alternate;" />
        </div>

        <canvas id="finaleCanvas" data-scene="${sceneId}" class="finale-full-canvas" width="290" height="520" style="z-index:2;"></canvas>

        <div class="finale-overlay-bottom" style="z-index:10;">
          <h3 class="finale-handwritten-title">${escapeHtml(titleText || 'В добрый 2027 год!')}</h3>
          <p class="finale-subtext">${escapeHtml(bodyText || '')}</p>
          ${giftText ? `<div class="p-gift" style="background:rgba(255,255,255,0.94);margin-bottom:8px;"><small>🎁 СЮРПРИЗ</small><div>${escapeHtml(giftText)}</div></div>` : ''}
          ${isPlayer ? `<a href="index.html" class="btn btn-soft full-w">✨ Создать свою открытку</a>` : ''}
        </div>
      `;
    },
    init: function () {
      cancelAnimationFrame(finaleAnimId);
      const canvas = document.getElementById('finaleCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;
      const scene = canvas.getAttribute('data-scene') || 'ny/finale';

      let tick = 0;

      // 1. ДАННЫЕ ДЛЯ СЦЕНЫ «НОЧНОЙ ПОЛЁТ» (ny/finale)
      const stars = Array.from({ length: 45 }, () => ({
        x: Math.random() * W,
        y: Math.random() * (H * 0.62),
        r: 0.8 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.03 + Math.random() * 0.04
      }));
      let shootingStars = [];

      // 2. ДАННЫЕ ДЛЯ СЦЕНЫ «СКАЗОЧНЫЙ ДОМИК» (ny/finale2) — снег + дымок из трубы
      const cabinSnow = Array.from({ length: 75 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.2 + Math.random() * 2.4,
        vy: 0.45 + Math.random() * 0.75,
        phase: Math.random() * Math.PI * 2
      }));
      const smokePuffs = Array.from({ length: 14 }, (_, i) => ({
        x: W * 0.62,
        y: H * 0.25,
        r: 5 + Math.random() * 7,
        life: i / 14
      }));

      // 3. ДАННЫЕ ДЛЯ СЦЕНЫ «ПРАЗДНИЧНАЯ ПЛОЩАДЬ» (ny/finale3) — живые залпы салюта
      let fireworks = [];
      const fwColors = ['#fde047', '#f43f5e', '#38bdf8', '#a78bfa', '#34d399'];

      function launchFw() {
        const fx = 40 + Math.random() * (W - 80);
        const fy = 45 + Math.random() * (H * 0.32);
        const col = fwColors[Math.floor(Math.random() * fwColors.length)];
        for (let i = 0; i < 28; i++) {
          const ang = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.2;
          const spd = 1.1 + Math.random() * 2.4;
          fireworks.push({
            x: fx, y: fy,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            life: 1,
            color: col
          });
        }
      }
      if (scene === 'ny/finale3') launchFw();

      // 4. ДАННЫЕ ДЛЯ СЦЕНЫ «СЕВЕРНОЕ СИЯНИЕ» (ny/finale4) — волны сияния + снежинки
      const auroraFlakes = Array.from({ length: 45 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.0 + Math.random() * 2.0,
        vy: 0.3 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2
      }));

      function loop() {
        ctx.clearRect(0, 0, W, H);
        tick++;

        if (scene === 'ny/finale2') {
          // СЦЕНА 2: Мягкий дымок ровно из трубы домика + снегопад
          smokePuffs.forEach(p => {
            p.life += 0.007;
            if (p.life >= 1) p.life = 0;
            const sy = H * 0.30 - p.life * 95;
            const sx = W * 0.75 + Math.sin(p.life * 5 + tick * 0.02) * 10 + p.life * 14;
            const alpha = Math.sin(p.life * Math.PI) * 0.25;
            const grad = ctx.createRadialGradient(sx, sy, 1, sx, sy, p.r + p.life * 14);
            grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
            grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(sx, sy, p.r + p.life * 14, 0, Math.PI * 2);
            ctx.fill();
          });

          cabinSnow.forEach(f => {
            f.y += f.vy;
            f.phase += 0.025;
            f.x += Math.sin(f.phase) * 0.45;
            if (f.y > H) { f.y = -6; f.x = Math.random() * W; }
            ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
          });

        } else if (scene === 'ny/finale3') {
          // СЦЕНА 3: Праздничные залпы салюта над ёлкой
          if (tick % 75 === 0) launchFw();

          for (let i = fireworks.length - 1; i >= 0; i--) {
            const p = fireworks[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.96;
            p.vy = p.vy * 0.96 + 0.035;
            p.life -= 0.018;
            if (p.life <= 0) {
              fireworks.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

        } else if (scene === 'ny/finale4') {
          // СЦЕНА 4: Переливающиеся волны северного сияния + искрящийся снег
          for (let w = 0; w < 3; w++) {
            const waveY = H * (0.16 + w * 0.08) + Math.sin(tick * 0.018 + w * 1.5) * 14;
            const grad = ctx.createLinearGradient(0, waveY - 35, 0, waveY + 45);
            grad.addColorStop(0, 'rgba(52, 211, 153, 0)');
            grad.addColorStop(0.5, w % 2 === 0 ? 'rgba(52, 211, 153, 0.22)' : 'rgba(167, 139, 250, 0.18)');
            grad.addColorStop(1, 'rgba(52, 211, 153, 0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, waveY - 35, W, 80);
          }

          auroraFlakes.forEach(f => {
            f.y += f.vy;
            f.phase += 0.03;
            f.x += Math.sin(f.phase) * 0.35;
            if (f.y > H) { f.y = -5; f.x = Math.random() * W; }
            ctx.fillStyle = 'rgba(224, 242, 254, 0.65)';
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
          });

        } else {
          // СЦЕНА 1 (по умолчанию): Ночной полёт у луны — звёзды, болиды и золотая пыльца
          if (tick % 130 === 20) {
            shootingStars.push({
              x: W * (0.2 + Math.random() * 0.6),
              y: H * (0.08 + Math.random() * 0.22),
              vx: 3.2 + Math.random() * 1.8,
              vy: 1.4 + Math.random() * 0.8,
              life: 1
            });
          }
          if (tick % 6 === 0) {
            shootingStars.push({
              x: W * 0.34 + (Math.random() - 0.5) * 24,
              y: H * 0.44 + (Math.random() - 0.5) * 16,
              vx: -0.6 - Math.random() * 0.8,
              vy: 0.2 + Math.random() * 0.5,
              life: 0.9,
              isDust: true
            });
          }

          stars.forEach(s => {
            s.phase += s.speed;
            const alpha = 0.15 + (Math.sin(s.phase) + 1) * 0.42;
            ctx.fillStyle = `rgba(254, 249, 195, ${alpha})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
          });

          for (let i = shootingStars.length - 1; i >= 0; i--) {
            const s = shootingStars[i];
            s.x += s.vx;
            s.y += s.vy;
            s.life -= s.isDust ? 0.025 : 0.03;
            if (s.life <= 0) {
              shootingStars.splice(i, 1);
              continue;
            }
            if (s.isDust) {
              ctx.fillStyle = `rgba(253, 224, 71, ${s.life * 0.85})`;
              ctx.beginPath();
              ctx.arc(s.x, s.y, 1.8, 0, Math.PI * 2);
              ctx.fill();
            } else {
              ctx.strokeStyle = `rgba(254, 249, 195, ${s.life})`;
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(s.x, s.y);
              ctx.lineTo(s.x - s.vx * 5, s.y - s.vy * 5);
              ctx.stroke();
            }
          }
        }

        finaleAnimId = requestAnimationFrame(loop);
      }

      loop();
    }
  };
})();
