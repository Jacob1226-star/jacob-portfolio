(function () {
  'use strict';

  /* ===== DOM refs ===== */
  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const backTop = document.getElementById('backTop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  /* ===== Scroll state (throttled RAF) ===== */
  let ticking = false;
  let scrollY = window.scrollY;

  function onScroll() {
    scrollY = window.scrollY;
    if (!ticking) {
      requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  }

  function updateOnScroll() {
    ticking = false;

    // Header shadow
    header.classList.toggle('scrolled', scrollY > 10);

    // Back to top visibility
    backTop.classList.toggle('visible', scrollY > 500);

    // Active nav link
    let current = '';
    sections.forEach(function (section) {
      var top = section.offsetTop - 100;
      if (scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  /* ===== Mobile menu ===== */
  menuToggle.addEventListener('click', function () {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      menuToggle.classList.remove('active');
      nav.classList.remove('open');
    });
  });

  // Close menu on click outside
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target) && !menuToggle.contains(e.target) && nav.classList.contains('open')) {
      menuToggle.classList.remove('active');
      nav.classList.remove('open');
    }
  });

  /* ===== Back to top ===== */
  backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== Scroll observer ===== */
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ===== IntersectionObserver: fade-up ===== */
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -30px 0px' }
  );

  document.querySelectorAll('.fade-up').forEach(function (el) {
    observer.observe(el);
  });
})();
