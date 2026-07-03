/* =============================================
   BIRTHDAY WEBSITE — script.js
   Interactions, animations, particles, etc.
   ============================================= */

/* ----- State ----- */
let candlesBlown = false;
let musicPlaying = false;

/* =============================================
   LOADER
   ============================================= */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    setTimeout(() => {
      loader.style.display = 'none';
      startHeroAnimations();
    }, 800);
  }, 2800);
});

/* =============================================
   TYPING ANIMATION (sister name)
   ============================================= */
function startHeroAnimations() {
  const el = document.getElementById('typed-name');
  if (!el) return;
  const name = 'Nishtha';
  let i = 0;
  const cursor = document.createElement('span');
  cursor.textContent = '|';
  cursor.style.animation = 'pulse 0.8s infinite';
  cursor.style.color = '#ff6b9d';

  function type() {
    if (i < name.length) {
      el.textContent += name[i++];
      setTimeout(type, 80);
    } else {
      el.appendChild(cursor);
    }
  }
  type();
}

/* =============================================
   SCROLL UTILITY
   ============================================= */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* =============================================
   PARTICLES CANVAS
   ============================================= */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  const EMOJIS = ['🌸', '✨', '💖', '🌺', '💫', '⭐', '🦋'];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: canvas.height + 30,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      size: Math.random() * 16 + 10,
      speedY: -(Math.random() * 0.8 + 0.3),
      speedX: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.6 + 0.2,
      rotation: 0,
      rotationSpeed: (Math.random() - 0.5) * 0.03,
      life: 0,
      maxLife: Math.random() * 300 + 200,
    };
  }

  // Spawn particles
  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;

    if (frame % 30 === 0) {
      particles.push(createParticle());
    }

    particles = particles.filter(p => p.life < p.maxLife);

    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotationSpeed;
      p.life++;

      const fadeIn  = Math.min(p.life / 30, 1);
      const fadeOut = Math.max(1 - (p.life / p.maxLife), 0);
      const alpha   = p.opacity * fadeIn * fadeOut;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.font = `${p.size}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.emoji, 0, 0);
      ctx.restore();
    });

    requestAnimationFrame(animate);
  }
  animate();
})();

/* =============================================
   CAKE INTERACTION
   ============================================= */
document.getElementById('cakeScene').addEventListener('click', function () {
  if (candlesBlown) return;
  blowCandles();
});

function blowCandles() {
  candlesBlown = true;

  // Blow all candles
  document.querySelectorAll('.candle').forEach((candle, i) => {
    setTimeout(() => {
      candle.classList.add('blown');
    }, i * 120);
  });

  // Show smoke
  const smokeContainer = document.getElementById('smokeContainer');
  smokeContainer.style.display = 'block';
  setTimeout(() => { smokeContainer.style.display = 'none'; }, 3000);

  // Show wish
  const instruction = document.getElementById('blowInstruction');
  const wishRevealed = document.getElementById('wishRevealed');
  setTimeout(() => {
    instruction.style.display = 'none';
    wishRevealed.style.display = 'block';
    // Launch confetti
    launchCelebration();
  }, 1500);
}

/* =============================================
   CONFETTI / CELEBRATION
   ============================================= */
function launchCelebration() {
  if (typeof confetti === 'undefined') return;

  const colors = ['#ff6b9d', '#c77dff', '#f9a825', '#ff8fab', '#4ecdc4'];

  confetti({
    particleCount: 120,
    spread: 100,
    origin: { y: 0.5 },
    colors,
  });

  setTimeout(() => {
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.6 },
      colors,
    });
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.6 },
      colors,
    });
  }, 500);
}

function bigCelebration() {
  if (typeof confetti === 'undefined') return;

  const colors = ['#ff6b9d', '#c77dff', '#f9a825', '#ff8fab', '#ffe082'];
  let count = 0;
  const interval = setInterval(() => {
    confetti({
      particleCount: 60,
      spread: 120,
      origin: { x: Math.random(), y: Math.random() * 0.5 },
      colors,
      shapes: ['circle', 'square'],
    });
    count++;
    if (count >= 6) clearInterval(interval);
  }, 300);
}

/* =============================================
   MUSIC TOGGLE
   ============================================= */
function toggleMusic() {
  const audio = document.getElementById('bg-audio');
  const btn   = document.getElementById('playIcon');

  if (!audio.src || audio.error) {
    // No music file found — show message
    btn.textContent = '🎵 Add music.mp3!';
    return;
  }

  if (musicPlaying) {
    audio.pause();
    btn.textContent = '▶ Play Music';
    musicPlaying = false;
  } else {
    audio.play().catch(() => {
      btn.textContent = '🎵 Add music.mp3!';
    });
    btn.textContent = '⏸ Pause Music';
    musicPlaying = true;
  }
}

/* =============================================
   SCROLL ANIMATIONS (Intersection Observer)
   ============================================= */
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px',
};

// Memory cards
const memoryObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.memory-card').forEach(card => {
  memoryObserver.observe(card);
});

// Stats counter
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numbers = entry.target.querySelectorAll('.stat-number[data-target]');
      numbers.forEach(el => animateCounter(el));
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const statsRow = document.querySelector('.stats-row');
if (statsRow) statsObserver.observe(statsRow);

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const value    = Math.floor(eased * target);
    el.textContent = value.toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString() + (target > 1000 ? '+' : '');
  }
  requestAnimationFrame(update);
}

// Letter reveal
const letterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.letter-para').forEach(p => {
        p.style.animationPlayState = 'running';
      });
      letterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const letterCard = document.getElementById('letterCard');
if (letterCard) {
  // Pause animations initially
  letterCard.querySelectorAll('.letter-para').forEach(p => {
    p.style.animationPlayState = 'paused';
  });
  letterObserver.observe(letterCard);
}

/* =============================================
   CURSOR TRAIL (subtle pink sparkles)
   ============================================= */
(function initCursorTrail() {
  const trail = [];
  const TRAIL_EMOJIS = ['✨', '💖', '🌸', '⭐'];

  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.15) return; // sparse
    const span = document.createElement('span');
    span.textContent = TRAIL_EMOJIS[Math.floor(Math.random() * TRAIL_EMOJIS.length)];
    span.style.cssText = `
      position: fixed;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      font-size: ${Math.random() * 12 + 10}px;
      pointer-events: none;
      z-index: 9998;
      transform: translate(-50%, -50%);
      animation: trailFade 1s ease-out forwards;
    `;
    document.body.appendChild(span);
    setTimeout(() => span.remove(), 1000);
  });

  // Inject trail animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes trailFade {
      0%   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -80px) scale(0.5); }
    }
  `;
  document.head.appendChild(style);
})();

/* =============================================
   PARALLAX on hero (subtle)
   ============================================= */
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.transform = `translateY(${scrolled * 0.25}px)`;
  }
  const floatingEls = document.querySelectorAll('.float-el');
  floatingEls.forEach((el, i) => {
    el.style.transform = `translateY(${scrolled * (0.05 + i * 0.01)}px)`;
  });
});

/* =============================================
   AUTO SCROLL INDICATOR
   ============================================= */
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const hero = document.getElementById('hero');
  if (hero && scrolled > 100) {
    hero.classList.add('scrolled');
  }
});
