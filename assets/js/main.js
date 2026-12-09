/* Lumina — shared behaviour: nav, lantern, reveals, language, theme, lastmod */
(function () {
  'use strict';

  /* ---- Active nav ---- */
  const sections = ['portfolio','about','cv','blog','contact'];
  const hash = location.hash.replace('#','');
  document.querySelectorAll('.nav__links a').forEach((a) => {
    const href = a.getAttribute('href').replace('#','');
    if (href === hash) a.classList.add('active');
  });

  /* ---- Language toggle (persists across pages) ---- */
  const savedLang = localStorage.getItem('lang') || 'es'; // Spanish default
  document.body.setAttribute('data-lang', savedLang);

  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    const label = () => (document.body.getAttribute('data-lang') === 'es' ? 'EN' : 'ES');
    langBtn.textContent = label();
    langBtn.addEventListener('click', () => {
      const next = document.body.getAttribute('data-lang') === 'es' ? 'en' : 'es';
      document.body.setAttribute('data-lang', next);
      localStorage.setItem('lang', next);
      langBtn.textContent = label();
    });
  }

  /* ---- Theme toggle (persists) ---- */
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.body.setAttribute('data-theme', savedTheme);

  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    const icon = () => (document.body.getAttribute('data-theme') === 'dark' ? '☀' : '☾');
    themeBtn.textContent = icon();
    themeBtn.addEventListener('click', () => {
      const next = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      themeBtn.textContent = icon();
    });
  }

  /* ---- Lantern rotation ---- */
  const textEl = document.querySelector('.lantern__text');
  if (textEl) {
    const items = [
      { es: 'contribuciones open source', en: 'open source contributions' },
      { es: 'enseñar y mentorizar', en: 'teaching & mentoring' },
      { es: 'un proyecto Java', en: 'a Java side project' },
      { es: 'aprender algo nuevo', en: 'learning something new' },
    ];
    let i = 0;
    setInterval(() => {
      textEl.style.opacity = 0;
      setTimeout(() => {
        i = (i + 1) % items.length;
        const lang = document.body.getAttribute('data-lang') || 'es';
        textEl.textContent = items[i][lang];
        textEl.style.opacity = 1;
      }, 400);
    }, 3800);
  }

  /* ---- Scroll reveal ---- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
})();