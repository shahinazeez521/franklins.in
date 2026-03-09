/* ============================================
   FRANKLIN'S LECTURES — Premium Landing Page
   Main JavaScript — Animations & Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Preloader ───
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader?.classList.add('loaded'), 600);
  });

  // ─── Navigation scroll effect ───
  const nav = document.querySelector('.nav-glass');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ─── Mobile Menu ───
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileLinks = document.querySelectorAll('.mobile-menu a');

  function toggleMobile() {
    mobileMenu?.classList.toggle('open');
    mobileOverlay?.classList.toggle('open');
    document.body.style.overflow = mobileMenu?.classList.contains('open') ? 'hidden' : '';
  }
  menuBtn?.addEventListener('click', toggleMobile);
  mobileOverlay?.addEventListener('click', toggleMobile);
  mobileLinks.forEach(link => link.addEventListener('click', toggleMobile));

  // ─── Scroll Reveal (Intersection Observer) ───
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .mask-reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  revealElements.forEach(el => revealObserver.observe(el));

  // ─── Hero Mouse Parallax ───
  const heroParallax = document.getElementById('heroParallax');
  const parallaxElements = document.querySelectorAll('[data-parallax]');

  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    parallaxElements.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 1;
      const moveX = x * speed * 15;
      const moveY = y * speed * 15;
      el.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    // Hero image 3D perspective
    if (heroParallax) {
      const rotateX = y * -5;
      const rotateY = x * 5;
      heroParallax.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    }
  });

  // ─── 3D Tilt on Cards ───
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${y * -10}deg) rotateY(${x * 10}deg) translateZ(8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
      card.style.transition = 'transform 0.5s ease';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease';
    });
  });

  // ─── Button Ripple Effect ───
  document.querySelectorAll('.btn-gold').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // ─── Counter Animation ───
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // ─── Parallax Scrolling for Story Section ───
  const storyBg = document.querySelector('.story-bg');
  window.addEventListener('scroll', () => {
    if (storyBg) {
      const rect = storyBg.parentElement.getBoundingClientRect();
      const scrollProgress = -rect.top / window.innerHeight;
      storyBg.style.transform = `scale(1.1) translateY(${scrollProgress * 40}px)`;
    }
  }, { passive: true });

  // ─── Swiper Initialization ───
  if (typeof Swiper !== 'undefined') {
    new Swiper('.showcase-swiper', {
      slidesPerView: 1.4,
      centeredSlides: true,
      spaceBetween: 30,
      loop: true,
      speed: 800,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        640: { slidesPerView: 1.6 },
        768: { slidesPerView: 2.2 },
        1024: { slidesPerView: 2.8 },
      },
    });

    // Student testimonial swiper
    new Swiper('.student-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      speed: 600,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.student-pagination',
        clickable: true,
      },
      breakpoints: {
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 4 },
      },
    });
  }

  // ─── Smooth Scroll for Anchors ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ─── Floating Shapes Animation (already in CSS, this adds mouse parallax) ───
  const shapes = document.querySelectorAll('.floating-shape');
  document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    shapes.forEach((shape, i) => {
      const speed = (i + 1) * 8;
      shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
  });

  // ─── Typing Effect for Hero (optional subtle) ───
  const heroTitle = document.getElementById('heroTitleAnimated');
  if (heroTitle) {
    heroTitle.style.opacity = '0';
    setTimeout(() => {
      heroTitle.style.opacity = '1';
      heroTitle.style.transition = 'opacity 1s ease';
    }, 300);
  }

  console.log('✦ Franklin\'s Lectures — Premium Landing Page Loaded');
});
