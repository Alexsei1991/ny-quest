(function () {
  let penHideTimer = null;

  function movePenToCaret(el) {
    const pen = document.getElementById('magicFountainPen');
    const inner = document.getElementById('airmailInnerBox');
    if (!pen || !inner || !el) return;

    const val = el.value.substring(0, el.selectionStart || el.value.length);
    const lines = val.split('\n');
    const currentLineText = lines[lines.length - 1] || '';

    // Приблизительная позиция по горизонтали и вертикали внутри разлинованного бланка
    const isSign = el.id === 'santaSenderInput';
    let targetX, targetY;

    if (isSign) {
      const charW = 8.5;
      targetX = el.offsetLeft + Math.min(el.offsetWidth - 10, 14 + currentLineText.length * charW);
      targetY = el.offsetTop - 38;
    } else {
      const lineHeight = 25;
      const charsPerLine = 22;
      const wrappedLines = Math.floor(currentLineText.length / charsPerLine);
      const totalLineIdx = Math.min(3, (lines.length - 1) + wrappedLines);
      const colInLine = currentLineText.length % charsPerLine;

      targetX = el.offsetLeft + Math.min(el.offsetWidth - 12, 10 + colInLine * 9.2);
      targetY = el.offsetTop + (totalLineIdx * lineHeight) - 38;
    }

    pen.style.left = Math.max(12, Math.min(inner.offsetWidth - 45, targetX)) + 'px';
    pen.style.top = Math.max(8, targetY) + 'px';
    pen.classList.add('writing');

    clearTimeout(penHideTimer);
    penHideTimer = setTimeout(() => {
      pen.classList.remove('writing');
    }, 650);
  }

  window.SantaLetter = {
    renderHtml: function (slideData, isPlayer) {
      const styleClass = slideData.paperStyle === 'red' ? 'style-red' : '';
      const greeting = slideData.greeting || 'Дорогой Дедушка Мороз!';
      const placeholder = slideData.placeholder || 'В 2027 году я очень хочу, чтобы...';
      const confirmTitle = slideData.confirmTitle || 'Письмо отправлено Деду Морозу!';
      const confirmText = slideData.confirmText || 'Твоё послание запечатано сургучом и уже мчится на северных оленях в новогоднюю ночь. Всё загаданное сбудется!';

      return `
        <div class="letter-stage">
          <div class="airmail-paper ${styleClass}" id="santaPaper">
            <div class="wax-seal-overlay">❄</div>
            <div class="airmail-inner" id="airmailInnerBox">
              <!-- Золотая перьевая ручка -->
              <svg id="magicFountainPen" class="magic-fountain-pen" viewBox="0 0 64 64" fill="none" xmlns="http://w3.org">
                <!-- Перо с прорезью -->
                <path d="M4 60L12 42L22 52L4 60Z" fill="url(#goldNib)" stroke="#78350F" stroke-width="1.2" stroke-linejoin="round"/>
                <line x1="4" y1="60" x2="15" y2="49" stroke="#78350F" stroke-width="1.2"/>
                <circle cx="15" cy="49" r="1.5" fill="#78350F"/>
                <!-- Золотое кольцо -->
                <rect x="13" y="40" width="12" height="5" rx="1.5" transform="rotate(45 13 40)" fill="#FDE047" stroke="#92400E" stroke-width="1"/>
                <!-- Бордово-золотой лакированный корпус ручки -->
                <path d="M18 37L49 6C52 3 57 3 60 6C63 9 63 14 60 17L29 48L18 37Z" fill="url(#penBody)" stroke="#7F1D1D" stroke-width="1.4"/>
                <!-- Золотой клип -->
                <path d="M45 10L56 21" stroke="#FDE047" stroke-width="2.5" stroke-linecap="round"/>
                <defs>
                  <linearGradient id="goldNib" x1="4" y1="60" x2="22" y2="42" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#FEF08A"/>
                    <stop offset="0.5" stop-color="#F59E0B"/>
                    <stop offset="1" stop-color="#B45309"/>
                  </linearGradient>
                  <linearGradient id="penBody" x1="20" y1="35" x2="58" y2="8" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#991B1B"/>
                    <stop offset="0.5" stop-color="#DC2626"/>
                    <stop offset="1" stop-color="#7F1D1D"/>
                  </linearGradient>
                </defs>
              </svg>

              <div class="postage-corner">
                <span class="postmark-waves">≈≈❄</span>
                <div class="postage-stamp-mini">🎄</div>
              </div>

              <div class="letter-greeting">${escapeHtml(greeting)}</div>

              <textarea id="santaWishInput" spellcheck="false" class="letter-textarea" placeholder="${escapeHtml(placeholder)}" oninput="SantaLetter.onType(this)"></textarea>

              <div class="letter-sign-row">
                <span>От кого:</span>
                <input type="text" id="santaSenderInput" spellcheck="false" class="letter-sign-input" placeholder="Твоё имя" oninput="SantaLetter.onType(this)" />
              </div>
            </div>
          </div>

          <div class="universe-stamp-card" id="universeStampCard">
            <div class="official-stamp-box">★ ПОЧТА ДЕДА МОРОЗА • 2027 ★</div>
            <div style="font-size:1.18rem;font-weight:900;color:#1b4d3e;margin-bottom:6px;">
              ${escapeHtml(confirmTitle)}
            </div>
            <div style="font-size:0.88rem;font-weight:700;color:#475569;line-height:1.38;">
              ${escapeHtml(confirmText)}
            </div>
          </div>
        </div>

        <button type="button" id="sendLetterBtn" class="btn btn-red full-w" onclick="SantaLetter.send(${isPlayer ? 'true' : 'false'})">
          Запечатать и отправить ✉️
        </button>

        ${isPlayer
          ? `<button type="button" id="letterNextBtn" class="btn btn-green full-w hidden" onclick="nextStep()">Дальше →</button>`
          : `<button type="button" id="letterPreviewNextBtn" class="btn btn-green full-w hidden" onclick="nextSlide()">Дальше →</button>`
        }
      `;
    },
    onType: function (el) {
      movePenToCaret(el);
    },
    send: function (isPlayer) {
      const input = document.getElementById('santaWishInput');
      const paper = document.getElementById('santaPaper');
      const sendBtn = document.getElementById('sendLetterBtn');
      const stampCard = document.getElementById('universeStampCard');
      const pen = document.getElementById('magicFountainPen');

      if (pen) pen.classList.remove('writing');

      if (input && !input.value.trim()) {
        input.placeholder = 'Напиши хотя бы одно желание перед отправкой ✨';
        input.focus();
        return;
      }

      if (!paper || paper.classList.contains('sealing')) return;

      paper.classList.add('sealing');
      if (sendBtn) sendBtn.disabled = true;
      if (navigator.vibrate) navigator.vibrate([40, 30, 50]);

      setTimeout(() => {
        paper.classList.add('flying-away');
      }, 650);

      setTimeout(() => {
        paper.style.display = 'none';
        if (sendBtn) sendBtn.classList.add('hidden');
        if (stampCard) stampCard.classList.add('visible');

        if (isPlayer) {
          const nextB = document.getElementById('letterNextBtn');
          if (nextB) nextB.classList.remove('hidden');
        } else {
          const prevNextB = document.getElementById('letterPreviewNextBtn');
          if (prevNextB) prevNextB.classList.remove('hidden');
        }
      }, 1350);
    }
  };
})();
