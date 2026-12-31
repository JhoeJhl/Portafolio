export const NAV_SECTIONS = [
  { id: 'inicio', label: 'Inicio', icon: 'fa-solid fa-house' },
  { id: 'sobre-mi', label: 'Sobre mí', icon: 'fa-solid fa-user' },
  { id: 'habilidades', label: 'Habilidades', icon: 'fa-solid fa-layer-group' },
  { id: 'proyectos', label: 'Proyectos', icon: 'fa-solid fa-folder-open' },
  { id: 'contacto', label: 'Contacto', icon: 'fa-solid fa-paper-plane' }
];

export function BottomNav() {
  const itemsMarkup = NAV_SECTIONS.map((section, index) => {
    const separator =
      index < NAV_SECTIONS.length - 1
        ? `
          <span class="nav-semicircle-sep" aria-hidden="true">
            <span class="nav-semicircle-notch nav-semicircle-notch--top"></span>
            <span class="nav-semicircle-dot"></span>
            <span class="nav-semicircle-notch nav-semicircle-notch--bottom"></span>
          </span>
        `
        : '';

    return `
      <button
        type="button"
        class="bottom-nav-item ${index === 0 ? 'is-active' : ''}"
        data-slide-btn="${index}"
        data-section-id="${section.id}"
        aria-label="Ir a ${section.label}"
        aria-current="${index === 0 ? 'page' : 'false'}"
      >
        <i class="${section.icon}"></i>
        <span class="bottom-nav-label">${section.label}</span>
      </button>
      ${separator}
    `;
  }).join('');

  const pipsMarkup = NAV_SECTIONS.map(
    (section, index) => `
      <button
        type="button"
        class="carousel-progress-pip ${index === 0 ? 'is-active' : ''}"
        data-slide-pip="${index}"
        aria-label="Ir a la sección ${section.label}"
      ></button>
    `
  ).join('');

  return `
    <!-- Flechas laterales discretas (Desktop) -->
    <button
      type="button"
      id="carouselPrev"
      class="carousel-arrow carousel-arrow-prev"
      aria-label="Sección anterior"
      disabled
    >
      <i class="fa-solid fa-chevron-left text-xs"></i>
    </button>
    <button
      type="button"
      id="carouselNext"
      class="carousel-arrow carousel-arrow-next"
      aria-label="Siguiente sección"
    >
      <i class="fa-solid fa-chevron-right text-xs"></i>
    </button>

    <!-- Bottom Navbar separado por semicírculos (border-radius: 40%) -->
    <div class="bottom-nav-wrap">
      <div class="carousel-progress" aria-hidden="true">
        ${pipsMarkup}
      </div>

      <nav class="bottom-nav" aria-label="Navegación principal del portafolio">
        ${itemsMarkup}
      </nav>
    </div>
  `;
}
