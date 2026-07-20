/* Minimal script — nav toggle + scroll reveal */
(function () {
  'use strict';

  // Mobile nav
  const toggle = document.getElementById('nav-toggle');
  const links  = document.getElementById('nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      toggle.classList.toggle('is-active');
      toggle.setAttribute('aria-expanded', String(open));
    });

    links.querySelectorAll('.nav__link').forEach(a =>
      a.addEventListener('click', () => {
        links.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // Scroll reveal
  const targets = document.querySelectorAll('.section, .hero');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observer.unobserve(e.target);
        }
      }),
      { threshold: 0.1 }
    );
    targets.forEach(t => observer.observe(t));
  } else {
    targets.forEach(t => t.classList.add('is-visible'));
  }
})();
