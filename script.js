/* ═══════════════════════════════════════════════════════════
   SCRIPT — Nasree Research Profile
   Handles: nav toggle, scroll reveals, stat counters
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ──────────── MOBILE NAV TOGGLE ────────────
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.classList.toggle('is-active');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.classList.remove('is-active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ──────────── SCROLL REVEAL (IntersectionObserver) ────────────
  const revealTargets = document.querySelectorAll(
    '.section__header, .about__card, .research__card, .pub, .contact__card'
  );

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // Stagger children within the same observation batch
            const delay = Array.from(revealTargets).indexOf(entry.target) * 60;
            entry.target.style.transitionDelay = `${Math.min(delay % 300, 240)}ms`;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach(target => revealObserver.observe(target));
  } else {
    // Fallback: show everything immediately
    revealTargets.forEach(el => el.classList.add('is-visible'));
  }

  // ──────────── ANIMATED STAT COUNTERS ────────────
  const statNumbers = document.querySelectorAll('.hero__stat-number[data-target]');

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out expo
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(target * eased);

      el.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(update);
  }

  if ('IntersectionObserver' in window && statNumbers.length) {
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach(el => statObserver.observe(el));
  } else {
    statNumbers.forEach(el => {
      el.textContent = el.dataset.target;
    });
  }

  // ──────────── NAV ACTIVE LINK ON SCROLL ────────────
  const sections = document.querySelectorAll('.section, .hero');
  const navLinksAll = document.querySelectorAll('.nav__link');

  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinksAll.forEach(link => {
              link.style.color = link.getAttribute('href') === `#${id}`
                ? 'var(--text-primary)'
                : '';
            });
          }
        });
      },
      { threshold: 0.3, rootMargin: '-20% 0px -50% 0px' }
    );

    sections.forEach(section => sectionObserver.observe(section));
  }
})();
