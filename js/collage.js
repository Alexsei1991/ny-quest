(function () {
  const TEMPLATES = [
    { id: 'bauble',     count: 1, label: '🔮 1 фото: Шар' },
    { id: 'heart',      count: 1, label: '❤️ 1 фото: Сердце' },
    { id: 'gift',       count: 2, label: '🎁 2 фото: Подарок' },
    { id: 'threeballs', count: 3, label: '✨ 3 фото: Три шара' },
    { id: 'tree',       count: 3, label: '🎄 3 фото: Ёлочка' },
    { id: 'grid4',      count: 4, label: '🎀 4 фото: Коллаж' }
  ];

  function slotHtml(photos, idx, extraClass, inlineStyle) {
    const src = photos && photos[idx];
    const content = src
      ? `<img src="${src}" alt="Фото ${idx + 1}" />`
      : `<div class="collage-slot-stub"><span style="font-size:1.15rem;">📷</span><span>Фото ${idx + 1}</span></div>`;
    return `<div class="collage-slot ${extraClass || ''}" style="${inlineStyle || ''}">${content}</div>`;
  }

  window.PhotoCollage = {
    templates: TEMPLATES,
    compressPhoto: function (file, callback) {
      const reader = new FileReader();
      reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
          const maxSide = 440;
          let w = img.width;
          let h = img.height;
          if (w > maxSide || h > maxSide) {
            if (w > h) {
              h = Math.round((h * maxSide) / w);
              w = maxSide;
            } else {
              w = Math.round((w * maxSide) / h);
              h = maxSide;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          callback(canvas.toDataURL('image/jpeg', 0.78));
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    },
    renderHtml: function (slideData) {
      const tpl = slideData.template || 'bauble';
      const photos = slideData.photos || [];
      const caption = slideData.caption || 'Тёплые моменты 2027';
      let inner = '';

      if (tpl === 'bauble') {
        inner = `
          <div class="tpl-bauble" style="display:flex;flex-direction:column;align-items:center;">
            <div class="bauble-hook"></div>
            ${slotHtml(photos, 0, 'bauble-circle')}
          </div>
        `;
        
      } else if (tpl === 'heart') {
        inner = `
          <div class="tpl-heart" style="display:flex;flex-direction:column;align-items:center;">
            ${slotHtml(photos, 0, 'heart-frame')}
          </div>
        `;

      } else if (tpl === 'gift') {
        inner = `
          <div class="tpl-gift" style="display:flex;flex-direction:column;align-items:center;">
            <div class="gift-bow">🎀</div>
            <div class="gift-box-grid">
              ${slotHtml(photos, 0)}
              ${slotHtml(photos, 1)}
            </div>
          </div>
        `;
      } else if (tpl === 'threeballs') {
        inner = `
          <div class="tpl-three-balls">
            ${slotHtml(photos, 0, 'ball-item', 'width:92px;height:92px;top:14px;left:50%;transform:translateX(-50%);')}
            ${slotHtml(photos, 1, 'ball-item', 'width:86px;height:86px;top:84px;left:18px;')}
            ${slotHtml(photos, 2, 'ball-item', 'width:102px;height:102px;top:98px;right:18px;')}
          </div>
        `;
      } else if (tpl === 'tree') {
        inner = `
          <div class="tpl-tree" style="display:flex;flex-direction:column;align-items:center;">
            <div class="tree-star">★</div>
            <div class="tree-stack">
              ${slotHtml(photos, 0, 'tier-1')}
              ${slotHtml(photos, 1, 'tier-2')}
              ${slotHtml(photos, 2, 'tier-3')}
            </div>
          </div>
        `;
      } else {
        inner = `
          <div class="tpl-grid4">
            <div class="ribbon-badge">🎀 2027</div>
            ${slotHtml(photos, 0)}
            ${slotHtml(photos, 1)}
            ${slotHtml(photos, 2)}
            ${slotHtml(photos, 3)}
          </div>
        `;
      }

      return `
        <div class="collage-board">
          ${inner}
          <div class="collage-script-caption">${escapeHtml(caption)}</div>
        </div>
      `;
    }
  };
})();
