/* ==========================================================================
   Main Sequence Helpers & Replay Controller
   ========================================================================== */

const $ = id => document.getElementById(id);

function show(screen) {
  [
    'intro', 'loading', 'reveal', 'birthday-message',
    'personal-letter', 'final-birthday'
  ].forEach(id => {
    const el = $(id);
    if (el) el.style.display = id === screen ? 'block' : 'none';
  });
  $('birthday-ui').style.display = 'grid';
  $('birthday-ui').classList.remove('open', 'fade-out');
}

document.addEventListener('DOMContentLoaded', () => {
  const replayBtn = document.getElementById('replay-surprise');
  if (!replayBtn) return;

  replayBtn.addEventListener('click', () => {
    if (typeof stopFlowerRain === 'function') stopFlowerRain();
    if (typeof stopMusic === 'function') stopMusic();

    const progress = document.getElementById('progress');
    const percent = document.getElementById('percent');
    const loadingText = document.getElementById('loadingText');
    if (progress) progress.style.width = '0%';
    if (percent) percent.textContent = '0%';
    if (loadingText) loadingText.textContent = 'Mengumpulkan semua hal indah...';
    const pixelHeart = document.getElementById('pixelHeart');
    if (pixelHeart) pixelHeart.querySelectorAll('.on').forEach(pixel => pixel.classList.remove('on'));

    $('birthday-ui').classList.remove('final-scene');
    show('intro');
  });
});

/* ==========================================================================
   Reveal -> Letter
   ========================================================================== */

const letterStart = document.getElementById('letter-start') || document.getElementById('story-start');
if (letterStart) {
  letterStart.addEventListener('click', () => {
    show('personal-letter');
    if (typeof window.resetBirthdayLetter === 'function') window.resetBirthdayLetter();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
