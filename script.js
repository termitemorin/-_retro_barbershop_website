(() => {
  'use strict';

  // ----- Year in footer -----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ----- Nav: mobile toggle + scroll state -----
  const nav = document.getElementById('nav');
  const toggle = nav && nav.querySelector('.nav__toggle');
  const menu = document.getElementById('nav-menu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    menu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const onScroll = () => {
    if (!nav) return;
    if (window.scrollY > 8) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ----- Reveal on scroll -----
  const revealables = document.querySelectorAll(
    '.about__inner, .services__grid, .gallery__grid, .team__grid, .visit__inner, .quote__inner, .strip__item, .section__head'
  );
  revealables.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealables.forEach((el) => io.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('is-visible'));
  }

  // ----- Gallery lightbox -----
  const items = document.querySelectorAll('.gallery__item img');
  if (items.length) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML = `
      <button class="lightbox__close" aria-label="Fermer">×</button>
      <img alt="" />
    `;
    document.body.appendChild(overlay);

    const target = overlay.querySelector('img');
    const close = overlay.querySelector('.lightbox__close');

    const open = (src, alt) => {
      target.src = src;
      target.alt = alt || '';
      overlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    };

    const hide = () => {
      overlay.classList.remove('is-open');
      target.src = '';
      document.body.style.overflow = '';
    };

    items.forEach((img) => {
      img.parentElement.addEventListener('click', () => open(img.src, img.alt));
    });

    close.addEventListener('click', hide);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) hide();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) hide();
    });
  }
})();
