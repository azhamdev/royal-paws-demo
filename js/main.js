/* ============================================================
   ROYAL PAWS — Premium Pet Care
   Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ========================
     NAVBAR
     ======================== */
  const navbar = document.getElementById('navbar');
  const isHomePage = !!document.getElementById('hero');

  // On non-home pages, navbar is always solid
  if (!isHomePage && navbar) {
    navbar.classList.add('solid');
  }

  // Scroll handler: change navbar bg on home page
  window.addEventListener('scroll', function () {
    if (!navbar) return;
    if (isHomePage) {
      navbar.classList.toggle('scrolled', window.scrollY > 80);
    }
  }, { passive: true });

  // Set active nav link based on current page
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    const isHome = (currentFile === '' || currentFile === 'index.html');
    if (href === currentFile || (isHome && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ========================
     MOBILE MENU
     ======================== */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-menu-close');

  function openMobileMenu() {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', openMobileMenu);
    if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileMenu));
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  /* ========================
     HERO PARALLAX / ZOOM-IN
     ======================== */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    setTimeout(() => heroBg.classList.add('loaded'), 120);
  }

  /* ========================
     SCROLL ANIMATIONS
     ======================== */
  const animatedEls = document.querySelectorAll('.fade-up, .fade-in');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  animatedEls.forEach(el => revealObserver.observe(el));

  /* ========================
     COUNTER ANIMATION
     ======================== */
  const counters = document.querySelectorAll('[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1800;
      const stepTime = 16;
      const steps = duration / stepTime;
      let current = 0;

      const timer = setInterval(() => {
        current += target / steps;
        if (current >= target) {
          el.textContent = target + suffix;
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(current) + suffix;
        }
      }, stepTime);

      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  /* ========================
     SMOOTH SCROLL (anchor links)
     ======================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = navbar ? navbar.offsetHeight : 0;
      const pos = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    });
  });

  /* ========================
     GALLERY LIGHTBOX
     ======================== */
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (galleryItems.length > 0) {
    // Build lightbox DOM
    const lightbox = document.createElement('div');
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.style.cssText = [
      'position:fixed', 'inset:0', 'background:rgba(10,22,15,0.94)',
      'z-index:9999', 'display:flex', 'align-items:center', 'justify-content:center',
      'opacity:0', 'pointer-events:none', 'transition:opacity 0.35s ease'
    ].join(';');

    lightbox.innerHTML = `
      <button aria-label="Close" style="
        position:absolute;top:1.5rem;right:2rem;
        background:none;border:none;color:#fff;
        font-size:2.2rem;cursor:pointer;line-height:1;z-index:1
      ">&#x2715;</button>
      <img style="
        max-width:90vw;max-height:85vh;
        object-fit:contain;box-shadow:0 20px 60px rgba(0,0,0,0.6)
      " src="" alt="Gallery image">
    `;

    document.body.appendChild(lightbox);

    const lbImg = lightbox.querySelector('img');
    const lbClose = lightbox.querySelector('button');

    const openLightbox = (src, alt) => {
      lbImg.src = src;
      lbImg.alt = alt || '';
      lightbox.style.opacity = '1';
      lightbox.style.pointerEvents = 'all';
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.style.opacity = '0';
      lightbox.style.pointerEvents = 'none';
      document.body.style.overflow = '';
    };

    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        // Use high-res version by bumping width param
        const src = img.src.replace(/w=\d+/, 'w=1400');
        openLightbox(src, img.alt);
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
  }

  /* ========================
     HEADER IMAGE HOVER SHIMMER
     (subtle gold shimmer on service/facility card hover)
     ======================== */
  // Handled via CSS transitions — no JS needed

  /* ========================
     ACTIVE STATE FOR MOBILE MENU LINKS
     ======================== */
  const currentFileMobile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    const isHome = (currentFileMobile === '' || currentFileMobile === 'index.html');
    if (href === currentFileMobile || (isHome && href === 'index.html')) {
      link.style.color = 'var(--gold)';
    }
  });

});
