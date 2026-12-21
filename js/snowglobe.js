(function () {
  const GLOBE_ITEMS = {
    'globe/6': 'img/globe/6.png',
    'globe/1': 'img/globe/1.png',
    'globe/2': 'img/globe/2.png',
    'globe/3': 'img/globe/3.png',
    'globe/4': 'img/globe/4.png',
    'globe/5': 'img/globe/5.png'
  };

  let animId = null;

  window.SnowGlobe = {
    renderHtml: function (figKey, plaqueText, showNextBtn) {
      let src = '';
      if (String(figKey || '').startsWith('data:image/')) {
        src = figKey;
      } else if (GLOBE_ITEMS[figKey]) {
        src = GLOBE_ITEMS[figKey];
      } else if (String(figKey || '').includes('/')) {
        src = 'img/' + figKey + '.png';
      } else {
        src = 'img/globe/6.png';
      }

      const skaterClass = figKey === 'globe/6' ? ' skater' : '';

      return `
        <div class="globe-stage">
          <div class="globe-body" id="globeBody">
            <div class="globe-sphere" id="globeSphere" onclick="SnowGlobe.shake()" title="Нажми или потряси телефон">
              <div class="globe-figure${skaterClass}">
                <img src="${src}" alt="Снежный шар" onerror="this.style.opacity='0.3'" />
              </div>
              <div class="globe-snow-bed"></div>
              <canvas class="globe-canvas" id="globeCanvas" width="220" height="220"></canvas>
            </div>
            <div class="globe-base">
              <div class="globe-plaque">${plaqueText || '2027'}</div>
            </div>
          </div>
          <button type="button" class="globe-shake-btn" onclick="SnowGlobe.shake()">❄️ Встряхнуть шар</button>
        </div>
        ${showNextBtn ? `<button type="button" class="btn btn-green full-w" onclick="nextStep()">Дальше →</button>` : ''}
      `;
    },
    init: function () {
      cancelAnimationFrame(animId);
      const canvas = document.getElementById('globeCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;

      let tiltX = 0;
      let tiltY = 0.22;

      const flakes = Array.from({ length: 1200 }, () => ({
        x: 14 + Math.random() * (W - 28),
        y: 14 + Math.random() * (H - 38),
        r: 0.8 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.4,
        vy: 0.12 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        wobble: 0.015 + Math.random() * 0.025,
        settled: false
      }));

      window.SnowGlobe._flakes = flakes;

      if (!window._globeSensorBound) {
        window._globeSensorBound = true;
        window.addEventListener('deviceorientation', function (e) {
          if (e.gamma !== null) tiltX = Math.max(-1.2, Math.min(1.2, e.gamma / 35));
          if (e.beta !== null) tiltY = Math.max(-0.25, Math.min(0.45, (e.beta - 20) / 140));
          if (Math.abs(tiltX) > 0.45) {
            (window.SnowGlobe._flakes || []).forEach(f => { f.settled = false; });
          }
        });
        let lastAcc = 0;
        window.addEventListener('devicemotion', function (e) {
          const acc = e.accelerationIncludingGravity;
          if (!acc) return;
          const force = Math.abs(acc.x || 0) + Math.abs(acc.y || 0) + Math.abs(acc.z || 0);
          if (force > 22 && Date.now() - lastAcc > 550) {
            lastAcc = Date.now();
            window.SnowGlobe.shake();
          }
        });
      }

      function loop() {
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';

        const cx = W / 2;
        const cy = H / 2;
        const maxR = W / 2 - 5;

        flakes.forEach(f => {
          if (!f.settled) {
            f.phase += f.wobble;
            f.vx = f.vx * 0.94 + tiltX * 0.015 + Math.sin(f.phase) * 0.018;
            f.vy = f.vy * 0.95 + tiltY * 0.014 + Math.cos(f.phase * 0.8) * 0.008;

            f.x += f.vx;
            f.y += f.vy;

            const dx = f.x - cx;
            const dy = f.y - cy;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > maxR) {
              const nx = dx / dist;
              const ny = dy / dist;
              f.x = cx + nx * (maxR - 1);
              f.y = cy + ny * (maxR - 1);
              f.vx *= -0.35;
              f.vy *= 0.35;
            }

            if (f.y >= H - 22 && f.vy > 0 && f.vy < 0.6 && Math.abs(tiltX) < 0.35) {
              f.y = H - 19 - Math.random() * 8;
              f.vx = 0;
              f.vy = 0;
              f.settled = true;
            }
          }

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        });

        animId = requestAnimationFrame(loop);
      }
      loop();
    },
    shake: function () {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission().catch(() => {});
      }
      if (navigator.vibrate) {
        navigator.vibrate([45, 30, 65]);
      }

      const body = document.getElementById('globeBody');
      if (body) {
        body.classList.remove('wobble');
        void body.offsetWidth;
        body.classList.add('wobble');
      }

      const flakes = window.SnowGlobe._flakes || [];
      flakes.forEach(f => {
        f.settled = false;
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 4.5;
        f.vx = Math.cos(angle) * speed;
        f.vy = -Math.abs(Math.sin(angle)) * speed - 1.2;
      });
    }
  };
})();
