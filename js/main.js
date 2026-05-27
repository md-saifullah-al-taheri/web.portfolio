/* =========================================================
   PORTFOLIO v2 — main.js
   ========================================================= */

// ── Nav scroll state ──────────────────────────────────────
const nav = document.querySelector('nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ── Hamburger ─────────────────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const navLinks   = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    const [s1, , s3] = hamburger.querySelectorAll('span');
    s1.style.transform = open ? 'rotate(45deg) translate(4px,4px)' : '';
    hamburger.querySelectorAll('span')[1].style.opacity = open ? '0' : '1';
    s3.style.transform = open ? 'rotate(-45deg) translate(4px,-4px)' : '';
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );
}

// ── Active nav link ───────────────────────────────────────
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href') || '';
  if (href === page || href.endsWith(page) || (page === '' && href.includes('index')))
    a.classList.add('active');
});

// ── Scroll reveal ─────────────────────────────────────────
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger')
  .forEach(el => revealObs.observe(el));

// ── Count-up ──────────────────────────────────────────────
function countUp(el, target, duration = 1600) {
  let start = 0;
  const step = target / (duration / 16);
  const tick = () => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start).toLocaleString();
    if (start < target) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const countObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const t = parseInt(e.target.dataset.count);
      if (!isNaN(t)) countUp(e.target, t);
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

// ── Typewriter ────────────────────────────────────────────
function typewriter(el, words, speed = 85, pause = 2200) {
  if (!el) return;
  let wi = 0, ci = 0, deleting = false;
  const tick = () => {
    const word = words[wi];
    el.textContent = deleting ? word.slice(0, ci - 1) : word.slice(0, ci + 1);
    deleting ? ci-- : ci++;
    let delay = speed;
    if (!deleting && ci === word.length)       { delay = pause; deleting = true; }
    else if (deleting && ci === 0)             { deleting = false; wi = (wi + 1) % words.length; delay = 400; }
    setTimeout(tick, delay);
  };
  tick();
}

const tw = document.getElementById('tw');
if (tw) typewriter(tw, [
  'Economics Graduate',
  'Development Researcher',
  'Data Analyst',
  'Graphic Designer',
  'Web Developer',
  'Content Writer',
]);

// ── Filter tabs (design / web pages) ─────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('[data-category]').forEach(item => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.style.opacity       = show ? '1'    : '0.25';
      item.style.transform     = show ? 'scale(1)' : 'scale(0.96)';
      item.style.pointerEvents = show ? 'auto' : 'none';
      item.style.transition    = 'opacity .35s, transform .35s';
    });
  });
});

// ── Lightbox ──────────────────────────────────────────────
const lb      = document.getElementById('lightbox');
const lbImg   = document.getElementById('lightbox-img');
const lbClose = document.getElementById('lightbox-close');

if (lb) {
  document.querySelectorAll('.port-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lb.classList.add('open');
    });
  });
  lbClose && lbClose.addEventListener('click', () => lb.classList.remove('open'));
  lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });
}
