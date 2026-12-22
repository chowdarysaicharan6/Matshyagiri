/* ============================================================
   Mathsyagiri Bio Energy — Main Script
   Fixes: hamburger toggle, mobile dropdown, navigation,
   scroll-to-top, active link highlight, contact form
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. MOBILE MENU (hamburger) ---------- */
  // Supports both naming styles used across your pages
  const menuBtn    = document.getElementById('menu-btn')
                  || document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu')
                  || document.getElementById('nav-links');

  if (menuBtn && mobileMenu) {
    const icon = menuBtn.querySelector('i');

    const closeMenu = () => {
      mobileMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      if (icon) icon.className = 'fa-solid fa-bars';
    };

    const toggleMenu = () => {
      const isOpen = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      if (icon) icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    };

    // Toggle on hamburger click
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // ✅ Close menu + let the browser navigate to the page
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => closeMenu());
    });

    // Close when clicking outside the menu
    document.addEventListener('click', (e) => {
      if (mobileMenu.classList.contains('open') &&
          !mobileMenu.contains(e.target) &&
          !menuBtn.contains(e.target)) {
        closeMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    // Auto-close if rotated to desktop width
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) closeMenu();
    });
  }

  /* ---------- 2. ACTIVE NAV LINK HIGHLIGHT ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, #mobile-menu a, #nav-links a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });

  /* ---------- 3. SCROLL TO TOP ---------- */
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('hidden', window.scrollY < 400);
    });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 4. CONTACT FORM FEEDBACK ---------- */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Message Sent!';
      btn.classList.add('opacity-80', 'pointer-events-none');
      setTimeout(() => {
        form.reset();
        btn.innerHTML = original;
        btn.classList.remove('opacity-80', 'pointer-events-none');
      }, 2500);
    });
  }
});
