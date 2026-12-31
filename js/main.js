import { Header } from './components/Header.js';
import { BottomNav, NAV_SECTIONS } from './components/BottomNav.js';
import { Hero } from './components/Hero.js';
import { About } from './components/About.js';
import { Skills } from './components/Skills.js';
import { Projects } from './components/Projects.js';
import { Contact } from './components/Contact.js';

const app = document.getElementById('app');

app.innerHTML = `
  <div class="portfolio-backdrop" aria-hidden="true"></div>
  <div id="slideTransitionBar" class="slide-transition-bar" aria-hidden="true"></div>
  ${Header()}
  <main class="carousel-viewport" role="region" aria-roledescription="carrusel" aria-label="Secciones del portafolio">
    <div id="carouselTrack" class="carousel-track">
      ${Hero()}
      ${About()}
      ${Skills()}
      ${Projects()}
      ${Contact()}
    </div>
  </main>
  ${BottomNav()}
`;

if (typeof gsap !== 'undefined') {
  document.documentElement.classList.add('gsap-ready');
}

inicializarTema();
inicializarCarrusel();
inicializarInteracciones();
inicializarAnimacionesIniciales();

function inicializarTema() {
  const root = document.documentElement;
  const THEME_KEY = 'theme';

  const aplicarTema = (modo) => {
    const esOscuro = modo === 'dark';
    root.classList.toggle('dark', esOscuro);
    root.style.colorScheme = esOscuro ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_KEY, modo);
    } catch (e) {
      /* localStorage no disponible */
    }
  };

  const modoGuardado = (() => {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  })();

  aplicarTema(modoGuardado === 'dark' ? 'dark' : 'light');

  document.getElementById('themeBtn')?.addEventListener('click', () => {
    aplicarTema(root.classList.contains('dark') ? 'light' : 'dark');
  });
}

function inicializarCarrusel() {
  const track = document.getElementById('carouselTrack');
  const slides = Array.from(document.querySelectorAll('.carousel-slide'));
  const navBtns = Array.from(document.querySelectorAll('[data-slide-btn]'));
  const pips = Array.from(document.querySelectorAll('[data-slide-pip]'));
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const indexLabel = document.getElementById('slideIndexLabel');
  const nameLabel = document.getElementById('slideNameLabel');
  const transitionBar = document.getElementById('slideTransitionBar');
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  if (!track || !slides.length) return;

  let currentIndex = 0;

  const getIndexFromHash = () => {
    const hash = window.location.hash.replace('#', '').trim();
    if (!hash) return 0;
    const found = NAV_SECTIONS.findIndex((s) => s.id === hash);
    return found >= 0 ? found : 0;
  };

  const animateSlideTransition = (targetSlide, direction, instant) => {
    if (typeof gsap === 'undefined') return;

    const reveals = targetSlide.querySelectorAll('[data-slide-reveal]');
    if (!reveals.length) return;

    gsap.killTweensOf(reveals);

    if (instant || prefersReducedMotion) {
      gsap.set(reveals, { opacity: 1, x: 0, y: 0, scale: 1 });
      return;
    }

    const offsetX = direction >= 0 ? 52 : -52;

    gsap.fromTo(
      reveals,
      {
        opacity: 0,
        x: offsetX,
        y: 14,
        scale: 0.97
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.72,
        stagger: 0.08,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'transform'
      }
    );
  };

  const triggerBarSweep = (direction, instant) => {
    if (!transitionBar || instant || prefersReducedMotion) return;
    transitionBar.classList.remove('is-running-next', 'is-running-prev');
    void transitionBar.offsetWidth;
    transitionBar.classList.add(direction >= 0 ? 'is-running-next' : 'is-running-prev');
  };

  const popLabel = (el, text, instant) => {
    if (!el) return;
    el.textContent = text;
    if (instant || prefersReducedMotion) return;
    el.classList.remove('topbar-label-pop');
    void el.offsetWidth;
    el.classList.add('topbar-label-pop');
  };

  const goToSlide = (targetIndex, { updateHash = true, instant = false } = {}) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIndex));
    if (!instant && clamped === currentIndex) return;

    const direction = clamped >= currentIndex ? 1 : -1;
    currentIndex = clamped;

    if (instant) {
      track.style.transition = 'none';
    } else {
      track.style.transition = '';
    }

    track.style.transform = `translate3d(-${clamped * 100}%, 0, 0)`;

    if (instant) {
      // Force reflow before restoring transitions
      void track.offsetWidth;
      track.style.transition = '';
    }

    slides.forEach((slide, idx) => {
      const active = idx === clamped;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      if (active) {
        slide.scrollTop = 0;
        animateSlideTransition(slide, direction, instant);
      } else if (typeof gsap !== 'undefined' && !instant && !prefersReducedMotion) {
        const outEls = slide.querySelectorAll('[data-slide-reveal]');
        gsap.killTweensOf(outEls);
        gsap.to(outEls, {
          opacity: 0,
          x: direction >= 0 ? -28 : 28,
          duration: 0.35,
          ease: 'power2.in'
        });
      }
    });

    triggerBarSweep(direction, instant);

    navBtns.forEach((btn) => {
      const idx = Number(btn.dataset.slideBtn);
      const active = idx === clamped;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });

    pips.forEach((pip) => {
      const idx = Number(pip.dataset.slidePip);
      pip.classList.toggle('is-active', idx === clamped);
    });

    if (prevBtn) prevBtn.disabled = clamped === 0;
    if (nextBtn) nextBtn.disabled = clamped === slides.length - 1;

    popLabel(indexLabel, String(clamped + 1).padStart(2, '0'), instant);
    popLabel(nameLabel, NAV_SECTIONS[clamped]?.label || '', instant);

    if (updateHash) {
      const id = NAV_SECTIONS[clamped]?.id;
      if (id && window.location.hash !== `#${id}`) {
        history.replaceState(null, '', `#${id}`);
      }
    }
  };

  // Clicks en el navbar inferior
  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      goToSlide(Number(btn.dataset.slideBtn));
    });
  });

  // Clicks en indicadores superiores al dock
  pips.forEach((pip) => {
    pip.addEventListener('click', () => {
      goToSlide(Number(pip.dataset.slidePip));
    });
  });

  // Clicks en botones internos (Brand, CTAs del Hero)
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-go-slide]');
    if (!trigger) return;
    goToSlide(Number(trigger.dataset.goSlide));
  });

  // Flechas laterales
  prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1));

  // Navegación con teclado
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) {
      return;
    }

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(slides.length - 1);
    }
  });

  // Gesto swipe horizontal en dispositivos táctiles
  let touchStartX = 0;
  let touchStartY = 0;
  const viewport = document.querySelector('.carousel-viewport');

  viewport?.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  viewport?.addEventListener(
    'touchend',
    (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;

      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goToSlide(currentIndex + 1);
        else goToSlide(currentIndex - 1);
      }
    },
    { passive: true }
  );

  // Sincronizar con hash en URL
  window.addEventListener('hashchange', () => {
    goToSlide(getIndexFromHash(), { updateHash: false });
  });

  // Estado inicial
  goToSlide(getIndexFromHash(), { updateHash: false, instant: true });
}

function inicializarInteracciones() {
  // Año dinámico
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Copiar correo
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = 'pinto.12574531@gmail.com';
      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(() => showToast('Correo copiado al portapapeles'))
          .catch(() => showToast(`Correo: ${email}`));
      } else {
        showToast(`Correo: ${email}`);
      }
    });
  }

  // Formulario de contacto
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('¡Gracias por tu mensaje! Me pondré en contacto pronto.');
      contactForm.reset();
    });
  }
}

function inicializarAnimacionesIniciales() {
  if (typeof gsap === 'undefined') return;

  gsap.from('.topbar', {
    y: -24,
    opacity: 0,
    duration: 0.7,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });

  gsap.from('.bottom-nav-wrap', {
    y: 36,
    opacity: 0,
    duration: 0.8,
    delay: 0.15,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}
