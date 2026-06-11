/* ============================================================
   XIRAGRÊS — Site Editorial
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     TESTIMONIALS
     ---------------------------------------------------------- */
  const TESTIMONIALS = [
    {
      name: 'João Pereira',
      role: 'Empreiteiro, Carregado',
      initial: 'J',
      stars: 5,
      text: 'Já trabalho com a Xiragrês há anos. Compro com confiança, sem medo de levar algo que não vai servir. É raro hoje em dia.'
    },
    {
      name: 'Marta Sousa',
      role: 'Cliente particular, Alenquer',
      initial: 'M',
      stars: 5,
      text: 'Aconselharam-me sobre o pavimento ideal para a minha cozinha. Acertaram em cheio. Tive a sensação de que se preocuparam mesmo.'
    },
    {
      name: 'Rui Marques',
      role: 'Mestre de obras, Vila Franca de Xira',
      initial: 'R',
      stars: 5,
      text: 'A entrega chegou ao minuto combinado. Para mim, isso vale tudo. Trabalho com prazos apertados e não posso ter material a faltar.'
    },
    {
      name: 'Catarina Lopes',
      role: 'Arquiteta, Lisboa',
      initial: 'C',
      stars: 4,
      text: 'Variedade de revestimentos surpreendente para uma loja deste tamanho. Boas amostras e atendimento que percebe do assunto.'
    },
    {
      name: 'Pedro Almeida',
      role: 'Cliente particular, Azambuja',
      initial: 'P',
      stars: 5,
      text: 'Renovei a casa de banho toda comprando aqui. Preços justos, materiais de qualidade. Recomendo sem reservas.'
    },
    {
      name: 'Sofia Ribeiro',
      role: 'Designer de interiores',
      initial: 'S',
      stars: 5,
      text: 'Os clientes que mando para cá vêm sempre satisfeitos. Sabem ouvir, sabem propor. É uma extensão do meu trabalho.'
    }
  ];

  const popup = document.getElementById('testimonialPopup');
  const tpClose = document.getElementById('tpClose');
  const tpStars = document.getElementById('tpStars');
  const tpText = document.getElementById('tpText');
  const tpAvatar = document.getElementById('tpAvatar');
  const tpName = document.getElementById('tpName');
  const tpRole = document.getElementById('tpRole');

  const ROTATE_MS = 9000;
  const FIRST_SHOW_MS = 4500;
  let currentIndex = 0;
  let rotateTimer = null;
  let dismissed = false;

  function renderTestimonial(index) {
    const t = TESTIMONIALS[index];
    tpStars.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      const star = document.createElement('i');
      star.className = i < t.stars ? 'fa-solid fa-star' : 'fa-regular fa-star';
      tpStars.appendChild(star);
    }
    tpText.textContent = '"' + t.text + '"';
    tpAvatar.textContent = t.initial;
    tpName.textContent = t.name;
    tpRole.textContent = t.role;
  }

  function showPopup() {
    if (dismissed) return;
    popup.hidden = false;
    renderTestimonial(currentIndex);
    requestAnimationFrame(() => {
      popup.classList.remove('show');
      void popup.offsetWidth;
      popup.classList.add('show');
    });
    scheduleNext();
  }

  function nextTestimonial() {
    currentIndex = (currentIndex + 1) % TESTIMONIALS.length;
    popup.classList.remove('show');
    setTimeout(() => {
      if (dismissed) return;
      renderTestimonial(currentIndex);
      popup.classList.add('show');
      scheduleNext();
    }, 400);
  }

  function scheduleNext() {
    clearTimeout(rotateTimer);
    if (popup.classList.contains('paused')) return;
    rotateTimer = setTimeout(nextTestimonial, ROTATE_MS);
  }

  popup.addEventListener('mouseenter', () => {
    popup.classList.add('paused');
    clearTimeout(rotateTimer);
  });
  popup.addEventListener('mouseleave', () => {
    popup.classList.remove('paused');
    scheduleNext();
  });

  tpClose.addEventListener('click', () => {
    dismissed = true;
    popup.classList.remove('show');
    clearTimeout(rotateTimer);
    setTimeout(() => { popup.hidden = true; }, 600);
  });

  setTimeout(showPopup, FIRST_SHOW_MS);

  /* ----------------------------------------------------------
     STICKY HEADER
     ---------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  let ticking = false;

  function updateHeader() {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });

  /* ----------------------------------------------------------
     MOBILE NAV
     ---------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuToggle.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.classList.remove('open');
    });
  });

  /* ----------------------------------------------------------
     REVEAL ON SCROLL
     ---------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    reveals.forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 0.08 + 's';
      observer.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ----------------------------------------------------------
     LIGHTBOX (service images)
     ---------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  const serviceImages = Array.from(document.querySelectorAll('.service-img'));
  const slides = serviceImages.map((wrap) => {
    const img = wrap.querySelector('img');
    const title = wrap.closest('.service').querySelector('h3').textContent.trim();
    return {
      src: img.getAttribute('src'),
      alt: img.getAttribute('alt') || title,
      caption: title
    };
  });

  let lbIndex = 0;

  function renderLightbox(i) {
    const s = slides[i];
    lbImg.src = s.src;
    lbImg.alt = s.alt;
    lbCap.textContent = s.caption;
  }

  function openLightbox(i) {
    lbIndex = i;
    renderLightbox(lbIndex);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  function nextSlide() {
    lbIndex = (lbIndex + 1) % slides.length;
    renderLightbox(lbIndex);
  }

  function prevSlide() {
    lbIndex = (lbIndex - 1 + slides.length) % slides.length;
    renderLightbox(lbIndex);
  }

  serviceImages.forEach((wrap, i) => {
    wrap.addEventListener('click', () => openLightbox(i));
  });

  lbClose.addEventListener('click', closeLightbox);
  lbNext.addEventListener('click', nextSlide);
  lbPrev.addEventListener('click', prevSlide);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') nextSlide();
    else if (e.key === 'ArrowLeft') prevSlide();
  });

  /* ----------------------------------------------------------
     YEAR
     ---------------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

})();
