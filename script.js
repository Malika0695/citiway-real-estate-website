// ===================================================
// RealHomes Ultra – Blog Page Interactions
// ===================================================

(function () {
  'use strict';

  // ---------- Scroll-to-top button ----------
  const scrollTopBtn = document.getElementById('scrollTop');

  if (scrollTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Sticky header shadow on scroll ----------
  const header = document.querySelector('.site-header');

  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        header.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)';
      } else {
        header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
      }
    });
  }

  // ---------- Featured property carousel (simple) ----------
  const fpImages = [
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80'
  ];

  let fpIndex = 0;
  const fpImg = document.querySelector('.fp-image-wrap img');
  const fpPrev = document.querySelector('.fp-prev');
  const fpNext = document.querySelector('.fp-next');

  function updateFpImage () {
    if (fpImg) {
      fpImg.style.opacity = '0';
      setTimeout(function () {
        fpImg.src = fpImages[fpIndex];
        fpImg.style.opacity = '1';
      }, 200);
    }
  }

  if (fpPrev) {
    fpPrev.addEventListener('click', function () {
      fpIndex = (fpIndex - 1 + fpImages.length) % fpImages.length;
      updateFpImage();
    });
  }

  if (fpNext) {
    fpNext.addEventListener('click', function () {
      fpIndex = (fpIndex + 1) % fpImages.length;
      updateFpImage();
    });
  }

  if (fpImg) {
    fpImg.style.transition = 'opacity 0.2s ease';
  }

  // ---------- Contact form submit ----------
  const contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = contactForm.querySelector('.btn-send-message');
      const original = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = 'Message Sent!';
        btn.style.background = '#26a69a';
        setTimeout(function () {
          btn.textContent = original;
          btn.style.background = '';
          btn.disabled = false;
          contactForm.reset();
        }, 2500);
      }, 1200);
    });
  }

  // ---------- Search bar – advance search toggle ----------
  const advanceSearchBtn = document.querySelector('.btn-advance-search');
  const searchFeatures = document.querySelector('.search-features');

  if (advanceSearchBtn) {
    advanceSearchBtn.addEventListener('click', function () {
      // Visual feedback only
      this.style.background = 'var(--color-primary)';
      this.style.color = '#fff';
      setTimeout(() => {
        this.style.background = '';
        this.style.color = '';
      }, 600);
    });
  }

  // ---------- Favorites button ----------
  const favBtn = document.querySelector('.favorites-btn');

  if (favBtn) {
    favBtn.addEventListener('click', function () {
      const icon = this.querySelector('.fa-heart');
      if (icon) {
        icon.style.transform = 'scale(1.4)';
        setTimeout(() => { icon.style.transform = ''; }, 300);
      }
    });
  }

  // ---------- Post category hover highlight ----------
  document.querySelectorAll('.post-category').forEach(function (cat) {
    cat.addEventListener('mouseenter', function () {
      this.style.filter = 'brightness(0.9)';
    });
    cat.addEventListener('mouseleave', function () {
      this.style.filter = '';
    });
  });

})();
