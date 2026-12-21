(function () {
  let clockAnimId = null;
  let countdownTimer = null;

  function playTickSound() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch (e) {}
  }

  function playChimesSound() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      if (ctx.state === 'suspended') ctx.resume();

      const bells = [
        [523.25, 0.0, 0.7],
        [659.25, 0.22, 0.7],
        [587.33, 0.44, 0.7],
        [392.00, 0.66, 0.9],
        [261.63, 1.05, 1.8]
      ];

      bells.forEach(([freq, delay, dur]) => {
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.18, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.05);
      });
    } catch (e) {}
  }

  window.NewYearClock = {
    renderFullScreenCard: function (slideData, progressHtml, musicHtml, isPlayer) {
      const title = slideData.title || 'Без пяти двенадцать!';
      const wishText = slideData.wishText || 'Бьют куранты! Пусть 2027 год принесёт счастье, удачу и исполнение всех желаний!';

      return `
        ${musicHtml || ''}
        <img src="img/ny/clock.png" class="clock-bg-img" alt="Новогодние часы" />

        <div style="position:relative;z-index:20;padding:14px 16px 0;">
          ${progressHtml || ''}
          <div id="clockTopTitle" style="text-align:center;font-size:1.05rem;font-weight:900;color:#fef9c3;margin-top:24px;text-shadow:0 2px 10px rgba(0,0,0,0.85);">
            ${escapeHtml(title)}
          </div>
          <div id="clockSubHint" style="text-align:center;font-size:0.75rem;font-weight:800;color:#fde68a;text-shadow:0 2px 8px rgba(0,0,0,0.9);">
            Поверни красную стрелку на XII
          </div>
        </div>

        <div class="clock-stage" id="clockStage">
          <canvas id="clockFxCanvas" class="clock-fx-canvas" width="280" height="420"></canvas>

          <div class="clock-weights-box">
            <div class="clock-weight-pendulum left">
              <div class="weight-chain"></div>
              <div class="weight-cylinder"></div>
            </div>
            <div class="clock-weight-pendulum right">
              <div class="weight-chain"></div>
              <div class="weight-cylinder"></div>
            </div>
          </div>

          <div class="vintage-clock-face" id="clockFace">
            <div class="clock-digital-pill" id="clockDigitalTime">23:55</div>
            <div class="clock-hour-hand" id="clockHourHand"></div>
            <div class="clock-minute-hand" id="clockMinuteHand"></div>
            <div class="clock-second-hand" id="clockSecondHand"></div>
            <div class="clock-center-pin"></div>
          </div>

          <div class="clock-midnight-card">
            <div style="display:inline-block;padding:3px 12px;border-radius:999px;background:#d9383a;color:#ffffff;font-size:0.65rem;font-weight:900;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:5px;">
              00:00 • С Новым 2027 годом!
            </div>
            <div style="font-family:'Bad Script',cursive;font-size:1.3rem;color:#1b4d3e;line-height:1.2;font-weight:700;">
              ${escapeHtml(wishText)}
            </div>
          </div>
        </div>

        <div style="position:relative;z-index:20;padding:0 16px 16px;">
          <button type="button" id="clockSnapBtn" class="btn btn-soft full-w" style="background:rgba(15,23,42,0.82);color:#fef9c3;border:1.5px solid #d4af37;backdrop-filter:blur(4px);" onclick="NewYearClock.startFinalFiveSeconds(${isPlayer ? 'true' : 'false'})">
            Перевести на 00:00
          </button>

          ${isPlayer
            ? `<button type="button" id="clockNextBtn" class="btn btn-green full-w hidden" onclick="nextStep()">Дальше →</button>`
            : `<button type="button" id="clockPreviewNextBtn" class="btn btn-green full-w hidden" onclick="nextSlide()">Дальше →</button>`
          }
        </div>
      `;
    },
    init: function (isPlayer) {
      clearInterval(countdownTimer);
      const face = document.getElementById('clockFace');
      const minHand = document.getElementById('clockMinuteHand');
      const hourHand = document.getElementById('clockHourHand');
      const digital = document.getElementById('clockDigitalTime');
      if (!face || !minHand) return;

      let dragging = false;

      function updateFromPointer(clientX, clientY) {
        const stage = document.getElementById('clockStage');
        if (!stage || stage.classList.contains('midnight') || stage.classList.contains('counting')) return;

        const r = face.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        let deg = (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI + 90;
        if (deg < 0) deg += 360;

        minHand.style.transform = `rotate(${deg}deg)`;

        if (deg >= 300 && deg <= 355) {
          const mins = Math.min(59, Math.floor(deg / 6));
          if (digital) digital.textContent = `23:${mins < 10 ? '0' + mins : mins}`;
          if (hourHand) hourHand.style.transform = `rotate(${-3 + (mins - 55) * 0.6}deg)`;
        }

        if (deg > 354 || deg < 16) {
          dragging = false;
          NewYearClock.startFinalFiveSeconds(isPlayer);
        }
      }

      face.onmousedown = (e) => { dragging = true; updateFromPointer(e.clientX, e.clientY); };
      window.addEventListener('mousemove', (e) => { if (dragging) updateFromPointer(e.clientX, e.clientY); });
      window.addEventListener('mouseup', () => { dragging = false; });

      face.ontouchstart = (e) => { dragging = true; updateFromPointer(e.touches[0].clientX, e.touches[0].clientY); };
      face.ontouchmove = (e) => {
        if (!dragging) return;
        e.preventDefault();
        updateFromPointer(e.touches[0].clientX, e.touches[0].clientY);
      };
      face.ontouchend = () => { dragging = false; };
    },
    startFinalFiveSeconds: function (isPlayer) {
      const stage = document.getElementById('clockStage');
      if (!stage || stage.classList.contains('midnight') || stage.classList.contains('counting')) return;
      stage.classList.add('counting');

      const minHand = document.getElementById('clockMinuteHand');
      const hourHand = document.getElementById('clockHourHand');
      const secHand = document.getElementById('clockSecondHand');
      const digital = document.getElementById('clockDigitalTime');
      const hint = document.getElementById('clockSubHint');
      const snapBtn = document.getElementById('clockSnapBtn');

      if (minHand) minHand.style.transform = 'rotate(0deg)';
      if (hourHand) hourHand.style.transform = 'rotate(0deg)';
      if (snapBtn) snapBtn.disabled = true;

      let sec = 55;
      function tickSecond() {
        if (!document.getElementById('clockStage')) {
          clearInterval(countdownTimer);
          return;
        }
        if (sec < 60) {
          if (digital) digital.textContent = `23:59:${sec}`;
          if (hint) hint.textContent = `До Нового года ${60 - sec} сек...`;
          if (secHand) secHand.style.transform = `rotate(${sec * 6}deg)`;
          playTickSound();
          if (navigator.vibrate) navigator.vibrate(25);
          sec++;
        } else {
          clearInterval(countdownTimer);
          stage.classList.remove('counting');
          if (secHand) secHand.style.transform = 'rotate(0deg)';
          NewYearClock.triggerMidnight(isPlayer);
        }
      }

      tickSecond();
      countdownTimer = setInterval(tickSecond, 850);
    },
    triggerMidnight: function (isPlayer) {
      const stage = document.getElementById('clockStage');
      if (!stage || stage.classList.contains('midnight')) return;
      stage.classList.add('midnight');

      const digital = document.getElementById('clockDigitalTime');
      if (digital) digital.textContent = '00:00';

      playChimesSound();
      if (navigator.vibrate) navigator.vibrate([80, 60, 80, 60, 140]);

      const topT = document.getElementById('clockTopTitle');
      const hint = document.getElementById('clockSubHint');
      if (topT) topT.style.display = 'none';
      if (hint) hint.style.display = 'none';

      const snapBtn = document.getElementById('clockSnapBtn');
      if (snapBtn) snapBtn.classList.add('hidden');

      const nextB = document.getElementById(isPlayer ? 'clockNextBtn' : 'clockPreviewNextBtn');
      if (nextB) setTimeout(() => nextB.classList.remove('hidden'), 650);

      cancelAnimationFrame(clockAnimId);
      const canvas = document.getElementById('clockFxCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;

      const colors = ['#fde047', '#ffffff', '#f43f5e', '#38bdf8', '#fbbf24'];
      const sparks = Array.from({ length: 70 }, () => {
        const ang = Math.random() * Math.PI * 2;
        const spd = 1.4 + Math.random() * 4.5;
        return {
          x: W / 2,
          y: 115,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 2 + Math.random() * 2.8,
          life: 1,
          color: colors[Math.floor(Math.random() * colors.length)]
        };
      });

      function loopFx() {
        ctx.clearRect(0, 0, W, H);
        let alive = false;
        sparks.forEach(p => {
          if (p.life <= 0) return;
          alive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy = p.vy * 0.96 + 0.04;
          p.life -= 0.015;

          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
        if (alive) clockAnimId = requestAnimationFrame(loopFx);
      }
      loopFx();
    }
  };
})();
