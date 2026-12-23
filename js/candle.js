(function () {
  let smokeAnimId = null;
  let micStream = null;

  window.WishCandle = {
    renderFullScreenCard: function (slideData, progressHtml, musicHtml, isPlayer) {
      const title = slideData.title || 'Загадай желание на 2027 год!';
      const wishText = slideData.wishText || 'Пусть всё, что ты загадал(а) в эту секунду, обязательно сбудется в новом году!';

      return `
        ${musicHtml || ''}
        <div>
          ${progressHtml || ''}
          <div id="candleTopTitle" style="text-align:center;font-size:1.12rem;font-weight:900;color:#fef9c3;margin-top:26px;line-height:1.25;">
            ${escapeHtml(title)}
          </div>
          <div id="candleSubHint" style="text-align:center;font-size:0.78rem;font-weight:700;color:#94a3b8;margin-top:4px;">
            Нажми на огонёк или подуй в микрофон 🕯️
          </div>
        </div>

        <div class="candle-stage" id="candleStage" onclick="WishCandle.blowOut(${isPlayer ? 'true' : 'false'})">
          <canvas id="candleSmokeCanvas" class="candle-smoke-canvas" width="280" height="365"></canvas>

          <div class="candle-wish-overlay">
            <div style="display:inline-block;padding:3px 12px;border-radius:999px;background:#d9383a;color:#ffffff;font-size:0.65rem;font-weight:900;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:5px;">
              Желание загадано
            </div>
            <div style="font-family:'Bad Script',cursive;font-size:1.32rem;color:#1b4d3e;line-height:1.2;font-weight:700;">
              ${escapeHtml(wishText.replace(/✨/g, '').trim())}
            </div>
          </div>

          <div class="candle-art-wrap">
            <div class="candle-glow"></div>
            <div class="candle-flame"></div>
            <div class="wax-tear t1"></div>
            <div class="wax-tear t2"></div>
            <img src="img/ny/candle.png" class="candle-art-img" alt="Новогодняя свеча" />
          </div>
        </div>

        <div style="position:relative;z-index:20;">
          <button type="button" id="candleMicBtn" class="btn btn-soft full-w" style="background:rgba(255,255,255,0.12);color:#fef9c3;border:1px solid rgba(254,249,195,0.35);" onclick="WishCandle.enableMic(${isPlayer ? 'true' : 'false'})">
            💨 Задуть через микрофон
          </button>

          ${isPlayer
            ? `<button type="button" id="candleNextBtn" class="btn btn-green full-w hidden" onclick="nextStep()">Дальше →</button>`
            : `<button type="button" id="candlePreviewNextBtn" class="btn btn-green full-w hidden" onclick="nextSlide()">Дальше →</button>`
          }
        </div>
      `;
    },
    stopMic: function () {
      if (micStream) {
        micStream.getTracks().forEach(t => t.stop());
        micStream = null;
      }
    },

    enableMic: async function (isPlayer) {
      const btn = document.getElementById('candleMicBtn');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (btn) btn.textContent = 'Нажми на огонёк свечи 👆';
        return;
      }
      if (btn) btn.textContent = '🎤 Дуй на экран...';

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
        });
        micStream = stream;
        const Ctx = window.AudioContext || window.webkitAudioContext;
        const ctx = new Ctx();
        if (ctx.state === 'suspended') await ctx.resume();

        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);

        const freqData = new Uint8Array(analyser.frequencyBinCount);
        const timeData = new Uint8Array(analyser.fftSize);

        const checkBlow = () => {
          const stage = document.getElementById('candleStage');
          if (!stage || stage.classList.contains('blown') || !micStream) return;

          analyser.getByteFrequencyData(freqData);
          analyser.getByteTimeDomainData(timeData);

          let freqSum = 0;
          for (let i = 0; i < freqData.length; i++) freqSum += freqData[i];
          const avgFreq = freqSum / freqData.length;

          let maxPeak = 0;
          for (let i = 0; i < timeData.length; i++) {
            const amp = Math.abs(timeData[i] - 128);
            if (amp > maxPeak) maxPeak = amp;
          }

          if (btn) {
            const level = Math.min(5, Math.floor((avgFreq + maxPeak * 0.5) / 8));
            btn.textContent = '🎤 Дуй сильнее: ' + '💨'.repeat(Math.max(1, level));
          }

          if (avgFreq > 16 || maxPeak > 26) {
            this.blowOut(isPlayer);
          } else {
            requestAnimationFrame(checkBlow);
          }
        };
        checkBlow();
      } catch (e) {
        if (btn) btn.textContent = 'Микрофон заблокирован — нажми на огонёк 🕯️';
      }
    },


    blowOut: function (isPlayer) {
      const stage = document.getElementById('candleStage');
      if (!stage || stage.classList.contains('blown')) return;
      stage.classList.add('blown');
      this.stopMic();

      if (navigator.vibrate) navigator.vibrate([30, 40, 50]);

      const topT = document.getElementById('candleTopTitle');
      const hint = document.getElementById('candleSubHint');
      if (topT) topT.style.display = 'none';
      if (hint) hint.style.display = 'none';

      const micBtn = document.getElementById('candleMicBtn');
      if (micBtn) micBtn.classList.add('hidden');

      const nextB = document.getElementById(isPlayer ? 'candleNextBtn' : 'candlePreviewNextBtn');
      if (nextB) setTimeout(() => nextB.classList.remove('hidden'), 650);

      // Медленная тонкая струйка дыма строго из верхнего фитиля свечи
      cancelAnimationFrame(smokeAnimId);
      const canvas = document.getElementById('candleSmokeCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;

      const wickX = W / 2;
      const wickY = 74;
      let t = 0;

      function animRealSmoke() {
        ctx.clearRect(0, 0, W, H);
        t += 0.025;

        // Плавно затухает за ~6 секунд
        const fade = Math.max(0, 1 - t / 11);
        if (fade <= 0) return;

        // Рисуем 2 тонкие переплетающиеся нити дыма от фитиля вверх
        for (let strand = 0; strand < 2; strand++) {
          ctx.beginPath();
          for (let h = 0; h <= 68; h += 2) {
            const progress = h / 68;
            const wave = Math.sin(t * 2.2 - h * 0.11 + strand * 1.4) * (progress * 11);
            const drift = progress * (strand === 0 ? 5 : -3);
            const px = wickX + wave + drift;
            const py = wickY - h;
            if (h === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }

          const grad = ctx.createLinearGradient(wickX, wickY, wickX, wickY - 68);
          grad.addColorStop(0, `rgba(241, 245, 249, ${0.55 * fade})`);
          grad.addColorStop(0.5, `rgba(203, 213, 225, ${0.32 * fade})`);
          grad.addColorStop(1, 'rgba(203, 213, 225, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = strand === 0 ? 3.2 : 2.0;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        smokeAnimId = requestAnimationFrame(animRealSmoke);
      }
      animRealSmoke();
    }
  };
})();
