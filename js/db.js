(function () {
  const SUPABASE_URL = 'https://supabase.co'.trim().replace(/\/+$/, 'https://txozunbvwfngljylaelg.supabase.co/rest/v1/');
  const SUPABASE_KEY = 'sb_publishable_WpcgNCyOUUC0ilwCmlwXpA_niJtVJSk';

  const FREE_LIMIT = 3;
  const PRICE_BYN = 1;

  function headers(extra) {
    return Object.assign({
      'apikey': SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY,
      'Content-Type': 'application/json'
    }, extra || {});
  }

  function generateShortId() {
    const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
    let id = 'ny';
    for (let i = 0; i < 5; i++) {
      id += chars[Math.floor(Math.random() * chars.length)];
    }
    return id;
  }

  window.CardDB = {
    priceByn: PRICE_BYN,
    freeLimit: FREE_LIMIT,
    getUsedFreeCount: function () {
      return parseInt(localStorage.getItem('ny_free_used') || '0', 10);
    },
    getRemainingFree: function () {
      return Math.max(0, FREE_LIMIT - this.getUsedFreeCount());
    },
    incrementFreeCount: function () {
      const cur = this.getUsedFreeCount();
      localStorage.setItem('ny_free_used', String(cur + 1));
    },
    saveCard: async function (payload, isPaid) {
      const shortId = generateShortId();
      const res = await fetch(`${SUPABASE_URL}/rest/v1/cards`, {
        method: 'POST',
        headers: headers({ 'Prefer': 'return=minimal' }),
        body: JSON.stringify({
          id: shortId,
          data: payload,
          is_paid: Boolean(isPaid),
          amount: isPaid ? PRICE_BYN : 0,
          views: 0
        })
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error('Ошибка сохранения в базу: ' + errText);
      }

      if (!isPaid) {
        this.incrementFreeCount();
      }
      return shortId;
    },
    loadCard: async function (shortId) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/cards?id=eq.${encodeURIComponent(shortId)}&select=*`, {
        method: 'GET',
        headers: headers()
      });
      if (!res.ok) throw new Error('Не удалось загрузить открытку');
      const rows = await res.json();
      if (!rows || !rows.length) return null;

      const cardRow = rows[0];
      fetch(`${SUPABASE_URL}/rest/v1/cards?id=eq.${encodeURIComponent(shortId)}`, {
        method: 'PATCH',
        headers: headers({ 'Prefer': 'return=minimal' }),
        body: JSON.stringify({ views: (cardRow.views || 0) + 1 })
      }).catch(() => {});

      return cardRow.data;
    },
    fetchAllStats: async function () {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/cards?select=id,is_paid,amount,views,created_at&order=created_at.desc`, {
        method: 'GET',
        headers: headers()
      });
      if (!res.ok) throw new Error('Ошибка чтения статистики');
      return await res.json();
    }
  };
})();
