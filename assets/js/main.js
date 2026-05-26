/**
 * Today Foils — V4 Corporate Industrial
 */
(function () {
  'use strict';

  const body = document.body;
  const navbar = document.querySelector('.navbar');
  const menu = document.querySelector('.menu-list');
  const menuBtn = document.querySelector('.nav-toggle');
  const closeBtn = document.querySelector('.nav-close');

  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.prepend(progress);

  function setNav(open) {
    if (!menu) return;
    menu.classList.toggle('active', open);
    body.classList.toggle('nav-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (menuBtn) menuBtn.addEventListener('click', () => setNav(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setNav(false));
  menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setNav(false)));

  function onScroll() {
    if (navbar) navbar.classList.toggle('sticky', window.scrollY > 16);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const path = location.pathname.replace(/\\/g, '/').toLowerCase();
  document.querySelectorAll('.menu-list a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('http')) return;
    try {
      const u = new URL(href, location.href);
      if (path === u.pathname.toLowerCase() || path.endsWith(u.pathname.toLowerCase())) {
        link.classList.add('active');
      }
    } catch (_) {}
  });

  const reveal = document.querySelectorAll('.reveal, .reveal-stagger');
  if (reveal.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -48px 0px' });
    reveal.forEach((el) => io.observe(el));
  } else reveal.forEach((el) => el.classList.add('visible'));

  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const suffix = el.getAttribute('data-suffix') || '';
        const prefix = el.getAttribute('data-prefix') || '';
        const start = performance.now();
        const dur = 2000;
        function tick(now) {
          const t = Math.min((now - start) / dur, 1);
          const v = Math.floor(target * (1 - Math.pow(1 - t, 4)));
          el.textContent = prefix + v + suffix;
          if (t < 1) requestAnimationFrame(tick);
          else el.textContent = prefix + target + suffix;
        }
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    io.observe(el);
  });

  document.querySelectorAll('form[data-validate]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      const status = form.querySelector('.form-status');
      let ok = true;
      form.querySelectorAll('[required]').forEach((f) => {
        if (!f.value.trim()) { ok = false; f.setAttribute('aria-invalid', 'true'); }
        else f.removeAttribute('aria-invalid');
      });
      const email = form.querySelector('[type="email"]');
      if (email?.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) ok = false;
      if (!ok) {
        e.preventDefault();
        if (status) {
          status.textContent = 'Please complete all required fields correctly.';
          status.className = 'form-status show error';
        }
      }
    });
  });
})();
