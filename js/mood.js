(function () {
  const ICONS = {
    blanket: `<svg class="mood-card-svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="#EFF6FF"/><rect x="18" y="24" width="44" height="34" rx="8" fill="#3B82F6"/><path d="M18 34H62M18 46H62M30 24V58M50 24V58" stroke="#93C5FD" stroke-width="2.5"/><path d="M22 20V24M34 20V24M46 20V24M58 20V24M22 58V62M34 58V62M46 58V62M58 58V62" stroke="#1D4ED8" stroke-width="2.5" stroke-linecap="round"/><path d="M52 14L57 14L52 20H57" stroke="#60A5FA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    garland: `<svg class="mood-card-svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="#FEF2F2"/><path d="M12 28Q40 44 68 28" stroke="#1B4D3E" stroke-width="3" fill="none"/><circle cx="20" cy="35" r="6" fill="#D9383A"/><circle cx="33" cy="39" r="6" fill="#F5B700"/><circle cx="47" cy="39" r="6" fill="#38BDF8"/><circle cx="60" cy="35" r="6" fill="#22C55E"/><circle cx="20" cy="35" r="2" fill="#FFF"/><circle cx="33" cy="39" r="2" fill="#FFF"/><circle cx="47" cy="39" r="2" fill="#FFF"/><circle cx="60" cy="35" r="2" fill="#FFF"/></svg>`,
    tea: `<svg class="mood-card-svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="#F0FDF4"/><path d="M56 36H61C64 36 66 38 66 42C66 46 64 48 61 48H56" stroke="#15803D" stroke-width="3.5"/><path d="M22 32H56V46C56 54 49 60 41 60H37C29 60 22 54 22 46V32Z" fill="#22C55E"/><path d="M34 18C34 22 31 24 31 27M44 16C44 20 41 22 41 25" stroke="#86EFAC" stroke-width="2.5" stroke-linecap="round"/><circle cx="48" cy="31" r="6" fill="#FACC15"/></svg>`,
    cocoa: `<svg class="mood-card-svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="#FFF7ED"/><path d="M56 36H61C64 36 66 38 66 42C66 46 64 48 61 48H56" stroke="#D9383A" stroke-width="3.5"/><path d="M22 32H56V46C56 54 49 60 41 60H37C29 60 22 54 22 46V32Z" fill="#D9383A"/><rect x="27" y="25" width="9" height="7" rx="3" fill="#FFF" stroke="#E2E8F0"/><rect x="38" y="24" width="9" height="8" rx="3" fill="#FFF" stroke="#E2E8F0"/><path d="M48 32L54 20" stroke="#92400E" stroke-width="3" stroke-linecap="round"/></svg>`,
    champagne: `<svg class="mood-card-svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="#FEFCE8"/><path d="M31 18H49L47 36C46.5 41 43.5 44 40 44C36.5 44 33.5 41 33 36L31 18Z" fill="#FDE047" stroke="#EAB308" stroke-width="2"/><path d="M40 44V60M31 60H49" stroke="#CA8A04" stroke-width="3" stroke-linecap="round"/><circle cx="37" cy="26" r="1.5" fill="#FFF"/><circle cx="43" cy="31" r="1.5" fill="#FFF"/><circle cx="39" cy="12" r="2" fill="#F59E0B"/><circle cx="46" cy="14" r="1.5" fill="#F59E0B"/></svg>`,
    tangerine: `<svg class="mood-card-svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="#FFF7ED"/><circle cx="40" cy="43" r="17" fill="#F97316"/><circle cx="35" cy="38" r="3" fill="#FDBA74" opacity="0.6"/><path d="M40 26C40 21 45 18 50 20C48 24 44 26 40 26Z" fill="#16A34A"/></svg>`,
    salad: `<svg class="mood-card-svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="#F0FDF4"/><path d="M18 42H62C60 54 51 60 40 60C29 60 20 54 18 42Z" fill="#1B4D3E"/><path d="M22 42C24 32 34 28 40 28C46 28 56 32 58 42H22Z" fill="#FEF08A"/><circle cx="33" cy="36" r="2.5" fill="#22C55E"/><circle cx="42" cy="34" r="2.5" fill="#EF4444"/><circle cx="48" cy="38" r="2.5" fill="#22C55E"/></svg>`,
    snowman: `<svg class="mood-card-svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="#F0F9FF"/><circle cx="40" cy="52" r="14" fill="#FFF" stroke="#BAE6FD" stroke-width="2"/><circle cx="40" cy="32" r="10" fill="#FFF" stroke="#BAE6FD" stroke-width="2"/><path d="M31 40H49" stroke="#D9383A" stroke-width="4" stroke-linecap="round"/><path d="M40 32L47 34L40 35Z" fill="#F97316"/><circle cx="37" cy="30" r="1.5" fill="#0F172A"/><circle cx="43" cy="30" r="1.5" fill="#0F172A"/><rect x="33" y="17" width="14" height="6" rx="2" fill="#D9383A"/></svg>`,
    gifts: `<svg class="mood-card-svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="#FEF2F2"/><rect x="22" y="34" width="36" height="26" rx="4" fill="#D9383A"/><rect x="20" y="28" width="40" height="8" rx="3" fill="#EF4444"/><rect x="37" y="28" width="6" height="32" fill="#FACC15"/><path d="M40 28C34 20 27 22 30 28H40ZM40 28C46 20 53 22 50 28H40Z" fill="#FACC15"/></svg>`,
    tree: `<svg class="mood-card-svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="#ECFDF5"/><rect x="36" y="56" width="8" height="8" rx="2" fill="#78350F"/><path d="M40 16L22 36H31L19 48H29L17 58H63L51 48H61L49 36H58L40 16Z" fill="#1B4D3E"/><circle cx="40" cy="14" r="3.5" fill="#FACC15"/><circle cx="34" cy="42" r="2.5" fill="#EF4444"/><circle cx="46" cy="50" r="2.5" fill="#FACC15"/></svg>`,
    fireworks: `<svg class="mood-card-svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="#1E1B4B"/><path d="M40 22V14M40 66V58M22 40H14M66 40H58M27 27L21 21M59 59L53 53M53 27L59 21M21 59L27 53" stroke="#FDE047" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="40" r="6" fill="#F43F5E"/><circle cx="29" cy="31" r="2" fill="#38BDF8"/><circle cx="51" cy="31" r="2" fill="#34D399"/><circle cx="29" cy="49" r="2" fill="#FACC15"/><circle cx="51" cy="49" r="2" fill="#F472B6"/></svg>`
  };

  const STEPS = [
    {
      question: '1/5. Какой твой настрой прямо сейчас?',
      options: [
        { label: 'Хочу в плед и спать', icon: 'blanket',   pts: 9 },
        { label: 'Уже жгу гирлянды!',   icon: 'garland',   pts: 20 }
      ]
    },
    {
      question: '2/5. Выбери главный зимний напиток:',
      options: [
        { label: 'Просто чай',          icon: 'tea',       pts: 9 },
        { label: 'Какао с зефиром',     icon: 'cocoa',     pts: 15 },
        { label: 'Игристое к курантам', icon: 'champagne', pts: 20 }
      ]
    },
    {
      question: '3/5. Без чего не бывает Нового года?',
      options: [
        { label: 'Тазик оливье',        icon: 'salad',     pts: 14 },
        { label: 'Гора мандаринов!',    icon: 'tangerine', pts: 20 }
      ]
    },
    {
      question: '4/5. Твой идеальный план на 1 января?',
      options: [
        { label: 'Спать до вечера',     icon: 'blanket',   pts: 9 },
        { label: 'Доедать вкусняшки',   icon: 'gifts',     pts: 15 },
        { label: 'Гулять под снегом!',  icon: 'snowman',   pts: 20 }
      ]
    },
    {
      question: '5/5. Твой главный символ на 2027 год?',
      options: [
        { label: 'Чилл-снеговик',       icon: 'snowman',   pts: 9 },
        { label: 'Мешок подарков',      icon: 'gifts',     pts: 13 },
        { label: 'Пушистая ёлочка',     icon: 'tree',      pts: 17 },
        { label: 'Салют на 100%!',      icon: 'fireworks', pts: 20 }
      ]
    }
  ];


  let curRound = 0;
  let totalScore = 0;

  window.MoodScanner = {
    renderHtml: function (slideData, isPlayer) {
      curRound = 0;
      totalScore = 0;
      return `
        <div class="mood-box" id="moodBox" data-player="${isPlayer ? '1' : '0'}"></div>
        ${isPlayer
          ? `<button type="button" id="moodNextBtn" class="btn btn-green full-w hidden" onclick="nextStep()">Дальше →</button>`
          : `<button type="button" id="moodPreviewNextBtn" class="btn btn-green full-w hidden" onclick="nextSlide()">Дальше →</button>`
        }
      `;
    },
    init: function (slideData) {
      this._slideData = slideData || {};
      this.renderStep();
    },
    renderStep: function () {
      const box = document.getElementById('moodBox');
      if (!box) return;

      if (curRound < STEPS.length) {
        const st = STEPS[curRound];
        const shuffled = [...st.options].sort(() => Math.random() - 0.5);
        const colsClass = 'cols-' + shuffled.length;
        const pills = STEPS.map((_, i) => `<div class="mood-pill ${i <= curRound ? 'active' : ''}"></div>`).join('');

        box.innerHTML = `
          <div class="mood-step-pills">${pills}</div>
          <div class="mood-q-title">${st.question}</div>
          <div class="mood-grid ${colsClass}">
            ${shuffled.map(opt => `
              <button type="button" class="mood-card-btn" onclick="MoodScanner.pick(${opt.pts})">
                ${ICONS[opt.icon] || ''}
                <span class="mood-card-label">${opt.label}</span>
              </button>
            `).join('')}
          </div>
        `;

      } else {
        const pct = Math.min(100, Math.max(45, totalScore));
        const sd = this._slideData || {};
        let verdict = '';

        if (pct < 65) {
          verdict = sd.lowText || '⚠️ Диагноз: критически не хватает мандаринов в организме! Срочно съесть 5 штук и включить гирлянду 🍊';
        } else if (pct < 90) {
          verdict = sd.midText || '✨ Отличный зимний заряд! Осталось добавить ложку оливье и загадать желание под куранты 🎄';
        } else {
          verdict = sd.highText || '🔥 Максимальный новогодний вайб! Ты официально готов(а) врываться в 2027 год на полную! 🥂';
        }

        if (navigator.vibrate) navigator.vibrate([40, 30, 60]);

        box.innerHTML = `
          <div class="mood-result-card">
            <div style="font-size:0.72rem;font-weight:900;color:#b91c1c;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:8px;">
              Новогодний заряд измерен
            </div>
            <div class="mood-pct-circle" style="--pct:${pct}%;">
              <div class="mood-pct-inner">${pct}%</div>
            </div>
            <div class="mood-verdict-text">${escapeHtml(verdict)}</div>
          </div>
        `;

        const isPlayer = box.getAttribute('data-player') === '1';
        const btn = document.getElementById(isPlayer ? 'moodNextBtn' : 'moodPreviewNextBtn');
        if (btn) btn.classList.remove('hidden');
      }
    },
    pick: function (pts) {
      totalScore += Number(pts) || 0;
      curRound++;
      this.renderStep();
    }
  };
})();
