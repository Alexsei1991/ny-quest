(function () {
  let pcAnimId = null;

  const SKIES = [
    { id: 'sky1', label: '🌌 Ночной сапфир',  file: 'img/ny/papercut/sky1.png', fallback: 'radial-gradient(circle at 50% 35%, #1d4ed8 0%, #1e3a8a 55%, #0f172a 100%)' },
    { id: 'sky2', label: '🌲 Изумруд',        file: 'img/ny/papercut/sky2.png', fallback: 'radial-gradient(circle at 50% 35%, #0d9488 0%, #115e59 55%, #042f2e 100%)' },
    { id: 'sky3', label: '🍷 Бордовый бархат', file: 'img/ny/papercut/sky3.png', fallback: 'radial-gradient(circle at 50% 35%, #be123c 0%, #881337 55%, #4c0519 100%)' },
    { id: 'sky4', label: '❄️ Морозный рассвет',file: 'img/ny/papercut/sky4.png', fallback: 'radial-gradient(circle at 50% 35%, #38bdf8 0%, #0284c7 55%, #0c4a6e 100%)' }
  ];

  const BACK_LAYERS = [
    { id: 'back1', label: '🌕 Холмы и луна',   file: 'img/ny/papercut/back1.png' },
    { id: 'back2', label: '👼 Ангелочки',      file: 'img/ny/papercut/back2.png' },
    { id: 'back3', label: '🏔️ Зимние горы',    file: 'img/ny/papercut/back3.png' },
    { id: 'back4', label: '🏰 Сказочный замок',file: 'img/ny/papercut/back4.png' }
  ];

  const MID_LAYERS = [
    { id: 'mid1', label: '🦌 Санта и олени',   file: 'img/ny/papercut/mid1.png' },
    { id: 'mid2', label: '🐐 Козочка 2027',    file: 'img/ny/papercut/mid2.png' },
    { id: 'mid3', label: '🦌 Олень в лесу',    file: 'img/ny/papercut/mid3.png' },
    { id: 'mid4', label: '🌲 Оленята и лес',   file: 'img/ny/papercut/mid4.png' }
  ];

  // Изящные многослойные бумажные порталы с двойной золотой каймой
  const FRAMES = [
    {
      id: 'wave',
      label: '☁️ Облачное окно',
      svg: `<svg viewBox="0 0 280 274" preserveAspectRatio="none">
        <path fill-rule="evenodd" d="M0 0 H280 V274 H0 Z M22 24 C65 6 215 6 258 24 C272 58 272 216 258 250 C215 268 65 268 22 250 C8 216 8 58 22 24 Z" fill="#FAF6EE"/>
        <path d="M22 24 C65 6 215 6 258 24 C272 58 272 216 258 250 C215 268 65 268 22 250 C8 216 8 58 22 24 Z" fill="none" stroke="#D4AF37" stroke-width="3"/>
        <path d="M28 30 C68 13 212 13 252 30 C265 62 265 212 252 244 C212 261 68 261 28 244 C15 212 15 62 28 30 Z" fill="none" stroke="rgba(212,175,55,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/>
      </svg>`
    },
    {
      id: 'circle',
      label: '⭕ Круглый портал',
      svg: `<svg viewBox="0 0 280 274" preserveAspectRatio="none">
        <path fill-rule="evenodd" d="M0 0 H280 V274 H0 Z M140 14 A123 123 0 1 0 140 260 A123 123 0 1 0 140 14 Z" fill="#FAF6EE"/>
        <circle cx="140" cy="137" r="123" fill="none" stroke="#D4AF37" stroke-width="3.2"/>
        <circle cx="140" cy="137" r="117" fill="none" stroke="rgba(212,175,55,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/>
      </svg>`
    },
    {
      id: 'arch',
      label: '🏛️ Сказочная арка',
      svg: `<svg viewBox="0 0 280 274" preserveAspectRatio="none">
        <path fill-rule="evenodd" d="M0 0 H280 V274 H0 Z M18 258 V116 A122 102 0 0 1 262 116 V258 Z" fill="#FAF6EE"/>
        <path d="M18 258 V116 A122 102 0 0 1 262 116 V258 Z" fill="none" stroke="#D4AF37" stroke-width="3.2"/>
        <path d="M24 252 V118 A116 96 0 0 1 256 118 V252 Z" fill="none" stroke="rgba(212,175,55,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/>
      </svg>`
    },
    {
      id: 'heart',
      label: '❤️ Портал-сердце',
      svg: `<svg viewBox="0 0 280 274" preserveAspectRatio="none">
        <path fill-rule="evenodd" d="M0 0 H280 V274 H0 Z M140 252 C140 252 16 175 16 90 C16 45 48 18 84 18 C108 18 126 32 140 50 C154 32 172 18 196 18 C232 18 264 45 264 90 C264 175 140 252 140 252 Z" fill="#FFF7F7"/>
        <path d="M140 252 C140 252 16 175 16 90 C16 45 48 18 84 18 C108 18 126 32 140 50 C154 32 172 18 196 18 C232 18 264 45 264 90 C264 175 140 252 140 252 Z" fill="none" stroke="#D9383A" stroke-width="3.5"/>
      </svg>`
    }
  ];

  window.PaperCutScene = {
    skies: SKIES,
    backs: BACK_LAYERS,
    mids: MID_LAYERS,
    frames: FRAMES,
    renderHtml: function (slideData, isPlayer) {
      const sky = SKIES.find(x => x.id === (slideData.pcSky || 'sky1')) || SKIES[0];
      const back = BACK_LAYERS.find(x => x.id === (slideData.pcBack || 'back1')) || BACK_LAYERS[0];
      const mid = MID_LAYERS.find(x => x.id === (slideData.pcMid || 'mid1')) || MID_LAYERS[0];
      const frame = FRAMES.find(x => x.id === (slideData.pcFrame || 'wave')) || FRAMES[0];
      const wish = slideData.wishText || 'Пусть в 2027 году каждый день будет похож на добрую зимнюю сказку!';

      return `
        <div class="papercut-box" id="papercutBox" style="background:${sky.fallback};">
          <div class="pc-layer" data-speed="0.18">
            <img src="${sky.file}" alt="" onerror="this.style.display='none'" />
          </div>
          <div class="pc-layer pc-depth-1" data-speed="0.52">
            <img src="${back.file}" alt="" onerror="this.style.display='none'" />
          </div>
          <div class="pc-layer pc-depth-2" data-speed="0.98">
            <img src="${mid.file}" alt="" onerror="this.style.display='none'" />
          </div>
          <canvas id="pcSnowCanvas" class="pc-snow-canvas" width="280" height="274"></canvas>
          <div class="pc-layer pc-depth-3" style="z-index:6;" data-speed="1.28">${frame.svg}</div>
          <div class="pc-glass-glare" id="pcGlassGlare"></div>
          <div class="pc-tilt-hint" id="pcTiltHint">↻ Наклони или проведи</div>
        </div>
        <p class="papercut-caption">${escapeHtml(wish)}</p>
        ${isPlayer
          ? `<button type="button" class="btn btn-green full-w" onclick="nextStep()">Дальше →</button>`
          : `<button type="button" class="btn btn-green full-w" onclick="nextSlide()">Дальше →</button>`
        }
      `;
    },
    init: function () {
      cancelAnimationFrame(pcAnimId);
      const box = document.getElementById('papercutBox');
      if (!box) return;
      const layers = box.querySelectorAll('.pc-layer');
      const glare = document.getElementById('pcGlassGlare');
      const hint = document.getElementById('pcTiltHint');

      let isUserInteracting = false;
      let autoPhase = 0;

      function hideHint() {
        if (hint && hint.style.opacity !== '0') hint.style.opacity = '0';
      }

      function applyShift(nx, ny) {
        layers.forEach(layer => {
          const spd = parseFloat(layer.getAttribute('data-speed') || '0.5');
          const tx = Math.max(-13, Math.min(13, nx * 13 * spd));
          const ty = Math.max(-13, Math.min(13, ny * 13 * spd));
          layer.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        });
        if (glare) {
          glare.style.transform = `translate3d(${nx * 24}px, ${ny * 18}px, 0)`;
        }
      }

      box.onmouseenter = () => { isUserInteracting = true; hideHint(); };
      box.onmousemove = (e) => {
        isUserInteracting = true;
        hideHint();
        const r = box.getBoundingClientRect();
        applyShift(((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2);
      };
      box.onmouseleave = () => {
        isUserInteracting = false;
      };

      box.ontouchstart = () => { isUserInteracting = true; hideHint(); };
      box.ontouchmove = (e) => {
        isUserInteracting = true;
        hideHint();
        const r = box.getBoundingClientRect();
        const t = e.touches[0];
        applyShift(((t.clientX - r.left) / r.width - 0.5) * 2, ((t.clientY - r.top) / r.height - 0.5) * 2);
      };
      box.ontouchend = () => {
        isUserInteracting = false;
      };

      window.addEventListener('deviceorientation', (e) => {
        if (e.gamma !== null && e.beta !== null) {
          isUserInteracting = true;
          hideHint();
          applyShift(e.gamma / 30, (e.beta - 45) / 30);
        }
      });

      const canvas = document.getElementById('pcSnowCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;

      const flakes = Array.from({ length: 42 }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.0 + Math.random() * 1.8,
        vy: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        isGold: i % 3 === 0
      }));

      function loop() {
        ctx.clearRect(0, 0, W, H);
        if (!isUserInteracting) {
          autoPhase += 0.022;
          applyShift(Math.sin(autoPhase) * 0.48, Math.cos(autoPhase * 0.7) * 0.32);
        }

        flakes.forEach(f => {
          f.y += f.vy;
          f.phase += 0.03;
          f.x += Math.sin(f.phase) * 0.35;
          if (f.y > H) { f.y = -4; f.x = Math.random() * W; }

          ctx.fillStyle = f.isGold ? 'rgba(253, 224, 71, 0.88)' : 'rgba(255, 255, 255, 0.78)';
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        });
        pcAnimId = requestAnimationFrame(loop);
      }
      loop();
    }
  };
})();
