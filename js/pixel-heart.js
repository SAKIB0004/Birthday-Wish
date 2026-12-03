/* ==========================================================================
   Pixel Heart Loading + Reveal Transition
   ========================================================================== */

(() => {
  const pattern = [
    '001001100', '011111110', '111111111',
    '111111111', '011111110', '001111100',
    '000111000', '000010000', '000000000'
  ];
  const pixels = [];
  const heartContainer = $('pixelHeart');
  if (heartContainer) {
    pattern.forEach(row => {
      [...row].forEach(v => {
        const el = document.createElement('div');
        el.className = 'pixel';
        heartContainer.appendChild(el);
        pixels.push({ el, on: v === '1' });
      });
    });
  }

  let loadingTimer = null;
  const startBtn = $('startBtn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (typeof startMusic === 'function') startMusic();
      show('loading');
      let p = 0;
      if (loadingTimer) clearInterval(loadingTimer);
      loadingTimer = setInterval(() => {
        p = Math.min(100, p + 1);
        $('percent').textContent = p + '%';
        $('progress').style.width = p + '%';
        const active = Math.round((p / 100) * pixels.length);
        pixels.forEach((item, index) => {
          if (item.on && index < active) item.el.classList.add('on');
        });
        if (p === 25) $('loadingText').textContent = 'Menghitung semua senyuman...';
        if (p === 55) $('loadingText').textContent = 'Menyimpan momen-momen indah...';
        if (p === 82) $('loadingText').textContent = 'Hampir selesai, tunggu sebentar ya...';
        if (p >= 100) {
          clearInterval(loadingTimer);
          loadingTimer = null;
          setTimeout(() => {
            show('reveal');
            if (typeof startFlowerRain === 'function') startFlowerRain();
          }, 800);
        }
      }, 35);
    });
  }
})();
