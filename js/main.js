/* ============================================================
   묘묘 성장 설계소 — Main JavaScript
   스크롤 애니메이션 · 카운터 · 인터랙션 · 접근성
   ============================================================ */

'use strict';

/* ── 1. Lucide Icons Init ── */
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  initNav();
  initScrollAnimations();
  initCounters();
  initSmoothScroll();
  initHeroCardHover();
});

/* ── 2. Navigation ── */
function initNav() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const menu   = document.querySelector('.mobile-menu');

  // Sticky shadow
  const scrollWatcher = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', scrollWatcher, { passive: true });
  scrollWatcher();

  // Mobile menu toggle
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.classList.toggle('open');
      menu.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen);
      menu.setAttribute('aria-hidden', !isOpen);

      // Focus trap: first link when opened
      if (isOpen) {
        const firstLink = menu.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    });

    // Close mobile menu on link click
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-hidden', 'true');
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.classList.contains('open')) {
        toggle.classList.remove('open');
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-hidden', 'true');
        toggle.focus();
      }
    });
  }
}

/* ── 3. Scroll Animations (Intersection Observer) ── */
function initScrollAnimations() {
  // Skip animations if reduced motion is preferred
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = document.querySelectorAll('.fade-up');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Once only
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -48px 0px'
    }
  );

  targets.forEach(el => observer.observe(el));
}

/* ── 4. Number Counter Animation ── */
function initCounters() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Just show final values directly
    document.querySelectorAll('.count-num').forEach(el => {
      const parent = el.closest('[data-count]');
      if (parent) el.textContent = parent.dataset.count;
    });
    return;
  }

  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const display = el.querySelector('.count-num');
          if (!display) return;

          animateCounter(display, 0, target, 1500);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el, start, end, duration) {
  const startTime = performance.now();
  const range = end - start;

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + range * eased);

    el.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = end;
    }
  }

  requestAnimationFrame(update);
}

/* ── 5. Smooth Scroll for Anchor Links ── */
function initSmoothScroll() {
  // Native scroll-behavior: smooth handles most cases via CSS
  // This ensures correct offset with sticky header
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = document.querySelector('.site-header')?.offsetHeight ?? 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ── 6. Hero Mark — 텍스트 강조 진입 애니메이션 ── */
function initHeroCardHover() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const mark = document.querySelector('.hero-mark');
  if (!mark) return;

  // 초기 상태: 투명 배경에서 피치 컬러로 fill-in
  mark.style.backgroundSize = '0% 100%';
  mark.style.backgroundRepeat = 'no-repeat';
  mark.style.transition = 'background-size 700ms cubic-bezier(0.16,1,0.3,1)';

  requestAnimationFrame(() => {
    setTimeout(() => {
      mark.style.backgroundSize = '100% 100%';
    }, 400);
  });
}

/* ── 7. Active Nav Link Highlight on Scroll ── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(s => observer.observe(s));
})();

/* ── 8. CTA Button Click Ripple Effect ── */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple';

    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      pointer-events: none;
      animation: ripple 500ms ease-out forwards;
    `;

    // Ensure button has position relative for ripple
    const position = getComputedStyle(btn).position;
    if (position === 'static') btn.style.position = 'relative';
    btn.style.overflow = 'hidden';

    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

/* ── 9. Inject Ripple Keyframe ── */
(function injectRippleStyle() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      from { transform: scale(0); opacity: 1; }
      to   { transform: scale(2.5); opacity: 0; }
    }
    .nav-links a.active {
      color: var(--text-primary) !important;
    }
    .nav-links a.active::after {
      width: 100% !important;
    }
  `;
  document.head.appendChild(style);
})();

/* ── 10. Timeline Item Stagger on Scroll ── */
(function initTimelineStagger() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const items = document.querySelectorAll('.timeline-item');
  if (!items.length) return;

  // Add fade-up with stagger to timeline items
  items.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = `opacity 500ms ease ${i * 150}ms, transform 500ms ease ${i * 150}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  items.forEach(item => observer.observe(item));
})();
