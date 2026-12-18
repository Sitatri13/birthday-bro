// BIRTHDAY.PROTOCOL — navigation, particles, and celebration
const slides = [...document.querySelectorAll('.slide')];

function showSlide(id) {
  const target = document.getElementById(id);
  if (!target) return;
  slides.forEach(slide => slide.classList.toggle('active', slide === target));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => showSlide(button.dataset.go));
});

// Lightweight cyber particle field
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let width = 0;
let height = 0;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(85, Math.floor(width / 15));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - .5) * .35,
    vy: (Math.random() - .5) * .35,
    r: Math.random() * 1.7 + .5
  }));
}

function animateParticles() {
  ctx.clearRect(0, 0, width, height);
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(53,231,255,.72)';
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dx = p.x - q.x, dy = p.y - q.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 115) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(53,231,255,${(1 - distance / 115) * .12})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
animateParticles();

// Surprise celebration: confetti burst
function launchConfetti() {
  const symbols = ['✦', '◆', '●', '★'];
  for (let i = 0; i < 95; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.color = ['#35e7ff', '#b46bff', '#ffffff', '#547bff'][i % 4];
    piece.style.fontSize = `${8 + Math.random() * 10}px`;
    piece.style.animationDuration = `${2.5 + Math.random() * 3}s`;
    piece.style.animationDelay = `${Math.random() * .8}s`;
    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 6500);
  }
}

document.getElementById('celebrate-btn').addEventListener('click', event => {
  launchConfetti();
  event.currentTarget.textContent = 'HAPPY 29TH BIRTHDAY, KAK LUTFI! ✦';
  event.currentTarget.disabled = true;
  event.currentTarget.style.opacity = '.8';
});
