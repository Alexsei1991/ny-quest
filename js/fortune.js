(function () {
  const PREDICTIONS_2027 = [
    'В 2027 году тебя ждёт спонтанное путешествие, которое запомнится на всю жизнь!',
    'Самая смелая мечта, загаданная под бой курантов, исполнится уже весной!',
    'В новом году тебя накроет волна удачи — берись за любые идеи, всё получится!',
    '2027 год принесёт тебе приятную встречу, которая изменит многое к лучшему!',
    'Финансовая удача в 2027 году будет ходить за тобой по пятам!',
    'Впереди год тёплых объятий, громкого смеха и гармонии в душе!',
    'Тебя ждёт крутой поворот в делах, о котором ты давно втайне мечтал(а)!',
    'В 2027 году поводов для искренней улыбки станет ровно в три раза больше!',
    'Этот год станет для тебя временем ярких побед и вдохновения!',
    'Очень скоро в твоей жизни появится новость, от которой захочется танцевать!',
    'В 2027 году рядом будут только самые надёжные и любящие люди!',
    'Тебя ждёт год лёгких решений, уютных вечеров и исполнения желаний!',
    'Удача уже пакует чемоданы и выезжает прямо по твоему адресу в 2027 году!',
    'Этот год подарит тебе столько энергии, что хватит на все мечты сразу!',
    'В 2027 году даже случайные совпадения будут складываться в твою пользу!'
  ];

  let steamAnimId = null;

  function getRandomPrediction() {
    return PREDICTIONS_2027[Math.floor(Math.random() * PREDICTIONS_2027.length)];
  }

  window.FortuneCookie = {
    list: PREDICTIONS_2027,
    renderHtml: function (customText, isPlayer) {
      const textToShow = (customText && customText.trim()) ? customText.trim() : getRandomPrediction();
      return `
        <div class="cocoa-stage" id="fortuneStage" onclick="FortuneCookie.crack(${isPlayer ? 'true' : 'false'})">
          <div class="cocoa-mug">
            <div class="cocoa-liquid">
              <svg class="cocoa-foam-heart" viewBox="0 0 160 160" fill="none">
                <path d="M80 142C80 142 16 102 16 56C16 32 35 16 56 16C68 16 76 23 80 31C84 23 92 16 104 16C125 16 144 32 144 56C144 102 80 142 80 142Z" fill="#FFFBEB"/>
              </svg>

              <div class="cinnamon-stick"></div>
              <div class="marshmallow" style="top:18px; right:36px; width:22px; height:18px; --rot:18deg; transition-delay:0.1s;"></div>
              <div class="marshmallow" style="top:34px; right:18px; width:19px; height:16px; --rot:-14deg; transition-delay:0.2s;"></div>
              <div class="marshmallow" style="bottom:20px; left:34px; width:21px; height:17px; --rot:24deg; transition-delay:0.25s;"></div>
              <div class="marshmallow" style="bottom:18px; right:42px; width:18px; height:16px; --rot:-20deg; transition-delay:0.3s;"></div>

              <div class="cocoa-prediction-text">${escapeHtml(textToShow)}</div>
            </div>
            <canvas id="fortuneConfetti" class="cocoa-steam" width="237" height="237"></canvas>
          </div>

          <div id="fortuneHint" style="margin-top:8px;font-size:0.8rem;font-weight:800;color:#64748b;">
            Нажми на чашку кофе ☕
          </div>
        </div>

        ${isPlayer
          ? `<button type="button" id="fortuneNextBtn" class="btn btn-green full-w hidden" onclick="nextStep()">Дальше →</button>`
          : `<button type="button" class="btn btn-green full-w" onclick="nextSlide()">Дальше →</button>`
        }
      `;
    },
    init: function (isPlayer) {
      cancelAnimationFrame(steamAnimId);
      const stage = document.getElementById('fortuneStage');
      if (stage) {
        stage.ontouchstart = () => this.crack(isPlayer);
      }

      const canvas = document.getElementById('fortuneConfetti');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;

      // Постоянный мягкий пар, поднимающийся от горячего кофе
      const wisps = Array.from({ length: 18 }, () => ({
        x: W / 2 + (Math.random() - 0.5) * 85,
        y: H * 0.35 + Math.random() * (H * 0.45),
        r: 6 + Math.random() * 10,
        vy: -0.35 - Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        maxAlpha: 0.14 + Math.random() * 0.16,
        life: Math.random()
      }));

      function loopSteam() {
        ctx.clearRect(0, 0, W, H);

        wisps.forEach(w => {
          w.y += w.vy;
          w.phase += 0.03;
          w.x += Math.sin(w.phase) * 0.35;
          w.life += 0.008;

          if (w.life >= 1 || w.y < 14) {
            w.x = W / 2 + (Math.random() - 0.5) * 85;
            w.y = H * 0.68 + Math.random() * 20;
            w.life = 0;
          }

          // Плавное появление и растворение дымки
          const alpha = Math.sin(w.life * Math.PI) * w.maxAlpha;
          const grad = ctx.createRadialGradient(w.x, w.y, 1, w.x, w.y, w.r);
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
          ctx.fill();
        });

        steamAnimId = requestAnimationFrame(loopSteam);
      }

      loopSteam();
    },
    crack: function (isPlayer) {
      const stage = document.getElementById('fortuneStage');
      if (!stage || stage.classList.contains('revealed')) return;
      stage.classList.add('revealed');

      if (navigator.vibrate) navigator.vibrate([35, 40, 50]);

      const hint = document.getElementById('fortuneHint');
      if (hint) hint.style.opacity = '0';

      if (isPlayer) {
        const btn = document.getElementById('fortuneNextBtn');
        if (btn) setTimeout(() => btn.classList.remove('hidden'), 750);
      }
    }
  };
})();

