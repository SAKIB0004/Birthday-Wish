/* ==========================================================================
   Falling Flower Rain
   ========================================================================== */

let flowerRainInterval = null;
const flowerTypes = ['🌸', '🌸', '🌷', '🌺', '🌼', '✿', '❀', '🌸'];

function createFlower() {
  const flower = document.createElement('span');
  flower.className = 'flower';
  flower.textContent = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
  flower.style.left = Math.random() * 100 + 'vw';
  flower.style.fontSize = (15 + Math.random() * 22) + 'px';
  flower.style.animationDuration = (5 + Math.random() * 5) + 's';
  flower.style.setProperty('--sway', (Math.random() * 100 - 50) + 'px');
  document.body.appendChild(flower);
  flower.addEventListener('animationend', () => flower.remove(), { once: true });
}

function startFlowerRain() {
  if (flowerRainInterval) return;
  for (let i = 0; i < 15; i++) setTimeout(createFlower, i * 150);
  flowerRainInterval = setInterval(createFlower, 300);
}

function stopFlowerRain() {
  clearInterval(flowerRainInterval);
  flowerRainInterval = null;
  document.querySelectorAll('.flower').forEach(flower => flower.remove());
}
