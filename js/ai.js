(function () {
  const PROJECT_HOST = 'txozunbvwfngljylaelg.supabase.co';
  const FUNC_URL = 'https://' + PROJECT_HOST + '/functions/v1/generate-wish';
  const SUPABASE_KEY = 'sb_publishable_WpcgNCyOUUC0ilwCmlwXpA_niJtVJSk';

  window.AiWish = {
    renderHtml: function (slideData, isPlayer) {
      const title = slideData.title || 'Волшебный ИИ-помощник';
      const generated = slideData.generatedText || 'Нажми «Сочинить поздравление ✨», и нейросеть напишет тёплые слова на 2027 год специально для тебя!';

      return `
        <div class="ai-box" style="width:100%;margin:4px auto 10px;">
          <h3 class="p-title" style="margin-bottom:8px;">${escapeHtml(title)}</h3>

          <div style="background:linear-gradient(180deg,#fffdf7 0%,#fef3c7 100%);border:2px solid #d4af37;border-radius:18px;padding:14px 12px;margin-bottom:10px;box-shadow:0 8px 20px rgba(0,0,0,0.06);">
            <div style="font-size:0.68rem;font-weight:900;color:#b91c1c;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:6px;">
              ✨ Персональное поздравление 2027
            </div>
            <div id="aiResultText" style="font-family:'Bad Script',cursive;font-size:1.28rem;color:#1b4d3e;line-height:1.25;min-height:76px;display:flex;align-items:center;justify-content:center;">
              ${escapeHtml(generated)}
            </div>
          </div>

          <button type="button" id="aiGenBtn" class="btn btn-red full-w" style="margin-bottom:8px;" onclick="AiWish.generate(${isPlayer ? 'true' : 'false'})">
            ✨ Сочинить поздравление с ИИ
          </button>

          ${isPlayer
            ? `<button type="button" class="btn btn-green full-w" onclick="nextStep()">Дальше →</button>`
            : `<button type="button" class="btn btn-green full-w" onclick="nextSlide()">Дальше →</button>`
          }
        </div>
      `;
    },
    generate: async function (isPlayer, customParams) {
      const btn = document.getElementById('aiGenBtn');
      const box = document.getElementById('aiResultText');

      const s = customParams || (typeof slides !== 'undefined' && typeof currentIdx !== 'undefined' ? slides[currentIdx] : {}) || {};
      const recipient = s.aiRecipient || 'дорогому человеку';
      const tone = s.aiTone || 'душевно, тепло и с волшебством';
      const details = s.aiDetails || 'удачи, счастья и исполнения заветных желаний в 2027 году';

      if (btn) {
        btn.disabled = true;
        btn.textContent = '✨ Нейросеть пишет поздравление...';
      }
      if (box) {
        box.style.opacity = '0.5';
      }

      try {
        const res = await fetch(FUNC_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': SUPABASE_KEY,
            'Authorization': 'Bearer ' + SUPABASE_KEY
          },
          body: JSON.stringify({
            recipient,
            tone,
            details,
            seed: Math.random()
          })
        });

        const data = await res.json();
        if (!res.ok || !data.text) {
          throw new Error(data.error || 'Не удалось получить ответ от ИИ');
        }

        if (box) {
          box.style.opacity = '1';
          box.style.fontFamily = "'Bad Script', cursive";
          box.style.fontSize = '1.28rem';
          box.style.color = '#1b4d3e';
          box.textContent = data.text;
        }
        if (!isPlayer && typeof updateField === 'function') {
          updateField('generatedText', data.text);
        }
        if (navigator.vibrate) navigator.vibrate([30, 20, 40]);
      } catch (e) {
        if (box) {
          box.style.opacity = '1';
          box.style.fontFamily = "'Nunito', sans-serif";
          box.style.fontSize = '0.85rem';
          box.style.color = '#b91c1c';
          box.textContent = 'Ошибка ИИ: ' + (e.message || 'нет ответа от сервера');
        }
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = '🔄 Придумать другой вариант';
        }
      }
    }
  };
})();
