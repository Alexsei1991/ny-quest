window.QRious = function (opts) {
  const canvas = opts.element;
  const text = String(opts.value || '');
  const size = opts.size || 360;
  const bg = opts.background || '#ffffff';

  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  function drawCode(finalUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const apiBase = 'https://api.qrserver' + '.com/v1/create-qr-code/';
    img.onload = function () {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, 14, 14, size - 28, size - 28);
    };
    img.src =
      apiBase +
      '?size=' + size + 'x' + size +
      '&ecc=L&color=1b4d3e&bgcolor=ffffff&margin=0&data=' +
      encodeURIComponent(finalUrl);
  }

  // Если сайт уже в интернете (http/https), сокращаем ссылку для крупных квадратов QR
  if (text.startsWith('http')) {
    const shortApi = 'https://tinyurl' + '.com/api-create.php?url=' + encodeURIComponent(text);
    fetch(shortApi)
      .then(function (res) { return res.ok ? res.text() : text; })
      .then(function (shortUrl) {
        const clean = String(shortUrl || '').trim();
        drawCode(clean.startsWith('http') ? clean : text);
      })
      .catch(function () {
        drawCode(text);
      });
  } else {
    drawCode(text);
  }
};
