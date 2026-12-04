/* ==========================================================================
   Interactive Envelope & Heartfelt Letter
   ========================================================================== */

(() => {
  const stage = document.getElementById('envelope-stage');
  const envelope = document.getElementById('envelope');
  const openButton = document.getElementById('open-letter');
  const paper = document.getElementById('unfolded-letter');
  const body = document.getElementById('letter-body');
  const signoff = document.getElementById('letter-signoff');
  const fullLetter = "I have always believed that some people bring a quiet kind of light into the spaces they enter. It is not always something that can be explained, and perhaps it does not need to be.\\n\\nThere are little moments that stay with us longer than expected — a conversation, a laugh, a thought that returns for no particular reason. They remind us how meaningful an ordinary day can become when the right person is part of it.\\n\\nI hope you keep finding reasons to be proud of yourself. I hope life surprises you in the loveliest ways, gives you room to grow, and surrounds you with the kindness you so freely deserve. And whenever the days feel a little heavy, may you remember that your presence matters more than you might realise.\\n\\nSome feelings are best left between the lines. So, for now, I will simply wish you a beautiful year ahead — one filled with warmth, peace, laughter, and moments worth keeping.";
  let typingTimer = null;
  let opened = false;

  function resetLetter() {
    if (typingTimer) clearInterval(typingTimer);
    typingTimer = null;
    opened = false;
    stage.style.display = 'block';
    stage.classList.remove('leaving');
    envelope.classList.remove('open');
    paper.classList.remove('visible');
    paper.style.display = 'none';
    body.textContent = '';
    signoff.textContent = '';
    openButton.disabled = false;
  }

  function openLetter() {
    if (opened) return;
    opened = true;
    openButton.disabled = true;
    envelope.classList.add('open');
    window.setTimeout(() => {
      stage.classList.add('leaving');
      window.setTimeout(() => {
        stage.style.display = 'none';
        paper.style.display = 'block';
        paper.classList.add('visible');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        // if (reduced) {
        //   body.textContent = fullLetter.replace(/\\n/g, '\n');
        //   signoff.textContent = 'With a warm thought,';
        //   return;
        // }
        let index = 0;
        const text = fullLetter.replace(/\\n/g, '\n');
        typingTimer = window.setInterval(() => {
          body.textContent = text.slice(0, index++);
          // if (index > text.length) {
          //   clearInterval(typingTimer);
          //   typingTimer = null;
          //   signoff.textContent = 'With a warm thought,';
          // }
        }, 24);
      }, 550);
    }, 900);
  }

  openButton.addEventListener('click', openLetter);
  envelope.addEventListener('click', openLetter);
  envelope.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openLetter();
    }
  });
  const letterBack = document.getElementById('letter-back');
  if (letterBack) {
    letterBack.addEventListener('click', () => {
      resetLetter();
      show('reveal');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  document.getElementById('letter-finish').addEventListener('click', () => {
    if (typingTimer) clearInterval(typingTimer);
    document.getElementById('birthday-ui').classList.add('final-scene');
    show('final-birthday');
    if (typeof stopFlowerRain === 'function') stopFlowerRain();
  });
  resetLetter();
  window.resetBirthdayLetter = resetLetter;
})();
