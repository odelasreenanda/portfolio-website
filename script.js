/* ═══════════════════════════════════════════════
   sreenanda odelaPortfolio — script.js
   ═══════════════════════════════════════════════ */

/* ─────────────────────────────────────
   1. CUSTOM CURSOR
───────────────────────────────────── */
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;
let raf;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

// Smooth ring follow
function animateRing() {
  ringX += (mouseX - ringX) * 0.14;
  ringY += (mouseY - ringY) * 0.14;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  raf = requestAnimationFrame(animateRing);
}
animateRing();

// Scale ring on hover of interactive elements
document.querySelectorAll('a, button, .skill-pill, .project-card, .stat-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovered'));
});


/* ─────────────────────────────────────
   2. NAVBAR — scroll & mobile toggle
───────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Highlight active section in nav
const sections = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  allNavLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}`
      ? 'var(--cyan)' : '';
  });
}
window.addEventListener('scroll', updateActiveNav);


/* ─────────────────────────────────────
   3. MATRIX CANVAS ANIMATION
───────────────────────────────────── */
(function () {
  const canvas = document.getElementById('matrixCanvas');
  const ctx    = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const chars   = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
  const fontSize = 13;
  let cols = Math.floor(canvas.width / fontSize);
  let drops = Array(cols).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(4, 8, 16, 0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00f5ff';
    ctx.font      = `${fontSize}px JetBrains Mono, monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle = i % 4 === 0 ? '#00ff9d' : '#00f5ff';
      ctx.globalAlpha = Math.random() * 0.5 + 0.2;
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    ctx.globalAlpha = 1;
  }

  setInterval(draw, 60);

  window.addEventListener('resize', () => {
    cols  = Math.floor(canvas.width / fontSize);
    drops = Array(cols).fill(1);
  });
})();


/* ─────────────────────────────────────
   4. TYPING ANIMATION (hero subtitle)
───────────────────────────────────── */
(function () {
  const el     = document.getElementById('typedText');
  const lines  = [
    '> Designing circuits that think...',
    '> Building systems from silicon to AI...',
    '> From hardware to intelligence...',
    '> Turning ideas into reality...',
  ];
  let li = 0, ci = 0, deleting = false;
  const typeSpeed   = 55;
  const deleteSpeed = 28;
  const pauseTime   = 2200;

  function type() {
    const current = lines[li];
    if (!deleting) {
      el.textContent = current.slice(0, ci + 1);
      ci++;
      if (ci === current.length) {
        deleting = true;
        setTimeout(type, pauseTime);
        return;
      }
    } else {
      el.textContent = current.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        li = (li + 1) % lines.length;
      }
    }
    setTimeout(type, deleting ? deleteSpeed : typeSpeed);
  }

  // Start after a short delay
  setTimeout(type, 1200);
})();


/* ─────────────────────────────────────
   5. SCROLL FADE-IN (Intersection Observer)
───────────────────────────────────── */
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings slightly
      const siblings = Array.from(entry.target.parentNode.children);
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));


/* ─────────────────────────────────────
   6. SKILL PROGRESS BARS
   (animate when scrolled into view)
───────────────────────────────────── */
const barFills = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const pct = el.dataset.width;
      el.style.width = pct + '%';
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

barFills.forEach(bar => barObserver.observe(bar));


/* ─────────────────────────────────────
   7. CONTACT FORM (fake submit with UX)
───────────────────────────────────── */
const sendBtn     = document.getElementById('sendBtn');
const sendBtnText = document.getElementById('sendBtnText');
const formSuccess = document.getElementById('formSuccess');
const formName    = document.getElementById('formName');
const formEmail   = document.getElementById('formEmail');
const formMessage = document.getElementById('formMessage');

sendBtn.addEventListener('click', () => {
  const name    = formName.value.trim();
  const email   = formEmail.value.trim();
  const message = formMessage.value.trim();

  // Basic validation
  if (!name || !email || !message) {
    shakeBtn();
    return;
  }
  if (!isValidEmail(email)) {
    formEmail.style.borderColor = '#ff5f57';
    setTimeout(() => formEmail.style.borderColor = '', 1800);
    return;
  }

  // Simulate sending
  sendBtn.disabled = true;
  sendBtnText.textContent = 'Sending...';

  setTimeout(() => {
    sendBtnText.textContent = 'Send Message';
    sendBtn.disabled = false;
    formSuccess.classList.add('show');
    formName.value = '';
    formEmail.value = '';
    formMessage.value = '';
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1600);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeBtn() {
  sendBtn.style.animation = 'none';
  sendBtn.offsetHeight; // reflow
  sendBtn.style.animation = 'shake 0.4s ease';
  setTimeout(() => sendBtn.style.animation = '', 500);
}

// Inject shake keyframes dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%,100% { transform: translateX(0); }
  20%      { transform: translateX(-6px); }
  40%      { transform: translateX(6px); }
  60%      { transform: translateX(-4px); }
  80%      { transform: translateX(4px); }
}`;
document.head.appendChild(shakeStyle);


/* ─────────────────────────────────────
   8. PROJECT CARD — mouse-follow glow
───────────────────────────────────── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const glow = card.querySelector('.project-glow');
    if (glow) {
      glow.style.left = (x - 100) + 'px';
      glow.style.top  = (y - 100) + 'px';
    }

    // Subtle tilt
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (x - cx) / cx;
    const dy = (y - cy) / cy;
    card.style.transform = `translateY(-6px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg)`;
    card.style.transformOrigin = 'center';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
    setTimeout(() => card.style.transition = '', 500);
  });
});


/* ─────────────────────────────────────
   9. SMOOTH SCROLL for anchor links
───────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ─────────────────────────────────────
   10. PARTICLE SPARKS on click
───────────────────────────────────── */
document.addEventListener('click', (e) => {
  for (let i = 0; i < 6; i++) {
    const spark = document.createElement('div');
    spark.style.cssText = `
      position: fixed;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      width: 4px; height: 4px;
      border-radius: 50%;
      background: var(--cyan);
      box-shadow: 0 0 6px var(--cyan);
      pointer-events: none;
      z-index: 9998;
      animation: spark 0.6s ease forwards;
    `;
    const angle = (i / 6) * Math.PI * 2;
    const dist  = 30 + Math.random() * 40;
    spark.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    spark.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 700);
  }
});

// Spark keyframes
const sparkStyle = document.createElement('style');
sparkStyle.textContent = `
@keyframes spark {
  0%   { opacity: 1; transform: translate(0, 0) scale(1); }
  100% { opacity: 0; transform: translate(var(--tx), var(--ty)) scale(0.2); }
}`;
document.head.appendChild(sparkStyle);


/* ─────────────────────────────────────
   11. SKILL PILL ripple effect
───────────────────────────────────── */
document.querySelectorAll('.skill-pill').forEach(pill => {
  pill.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect   = this.getBoundingClientRect();
    ripple.style.cssText = `
      position: absolute;
      left: ${e.clientX - rect.left}px;
      top: ${e.clientY - rect.top}px;
      width: 0; height: 0;
      background: rgba(0,245,255,0.3);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      animation: ripple 0.5s ease forwards;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
@keyframes ripple {
  to { width: 120px; height: 120px; opacity: 0; }
}`;
document.head.appendChild(rippleStyle);


/* ─────────────────────────────────────
   12. EASTER EGG — Konami Code
───────────────────────────────────── */
const konamiCode = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIdx = 0;
document.addEventListener('keydown', (e) => {
  if (e.key === konamiCode[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === konamiCode.length) {
      konamiIdx = 0;
      showEasterEgg();
    }
  } else {
    konamiIdx = 0;
  }
});

function showEasterEgg() {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed; bottom: 40px; left: 50%; transform: translateX(-50%);
    background: var(--bg-card); border: 1px solid var(--cyan);
    box-shadow: 0 0 30px var(--cyan-glow);
    padding: 16px 28px; border-radius: 12px;
    font-family: var(--font-mono); font-size: 0.82rem; color: var(--cyan);
    z-index: 9999; animation: fadeSlideUp 0.4s ease;
    text-align: center; letter-spacing: 0.08em;
  `;
  toast.innerHTML = '🎮 Cheat code activated!<br><span style="color:var(--green)">You found the Easter Egg. Nice one!</span>';
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}