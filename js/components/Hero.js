export function Hero() {
  /*
   * Para usar tu foto personal, simplemente reemplaza el archivo:
   *   assets/hero-photo.jpg
   * con tu fotografía (recomendado formato vertical 3:4 o 4:5).
   */
  const HERO_PHOTO = 'assets/hero-photo.jpg';

  return `
    <section
      id="inicio"
      class="carousel-slide is-active"
      data-slide="0"
      data-label="Inicio"
      aria-label="Inicio"
    >
      <div class="slide-inner py-4">
        <div class="grid items-center gap-8 lg:gap-12 lg:grid-cols-12">
          <!-- Columna Foto Grande Protagonista -->
          <div class="lg:col-span-5 flex justify-center lg:justify-start" data-slide-reveal="1">
            <div class="hero-photo-frame w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[440px] max-h-[60vh] lg:max-h-[70vh]">
              <img
                src="${HERO_PHOTO}"
                alt="Joel Freddy Pinto Cutili - Portafolio Desarrollador Web Fullstack"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
              />
              <div class="hero-photo-fallback" style="display: none;">
                <span class="font-heading text-6xl font-extrabold tracking-tight opacity-90">JP</span>
                <span class="font-mono-meta text-xs uppercase tracking-widest mt-3 opacity-60">assets/hero-photo.jpg</span>
              </div>
              <div class="hero-photo-overlay"></div>

              <!-- Badge flotante inferior sobre la foto -->
              <div class="absolute bottom-4 inset-x-4 flex items-center justify-between gap-2 text-white">
                <div class="inline-flex items-center gap-2 rounded-full bg-black/45 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-[11px] font-semibold">
                  <span class="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Disponible</span>
                </div>
                <span class="rounded-full bg-black/45 backdrop-blur-md border border-white/15 px-3 py-1.5 font-mono-meta text-[10px] uppercase tracking-wider text-white/90">
                  Bolivia · BO
                </span>
              </div>
            </div>
          </div>

          <!-- Columna Editorial de Presentación -->
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div class="space-y-3" data-slide-reveal="1">
              <div
                class="inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono-meta text-[11px] font-medium border"
                style="background: var(--bg-surface); border-color: var(--border-subtle); color: var(--ink-secondary);"
              >
                <span class="font-bold" style="color: var(--accent);">01</span>
                <span>Ing. de Sistemas · 9no Semestre</span>
              </div>

              <h1
                class="font-heading text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.06]"
                style="color: var(--ink-primary);"
              >
                Joel Freddy <br />
                <span class="gradient-accent">Pinto Cutili</span>
              </h1>

              <p
                class="text-base sm:text-lg font-semibold"
                style="color: var(--ink-secondary);"
              >
                Desarrollador Web Fullstack &amp; Integración de IA
              </p>
            </div>

            <p
              class="text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0"
              style="color: var(--ink-secondary);"
              data-slide-reveal="2"
            >
              Construyo interfaces limpias y sistemas web robustos combinando
              <strong style="color: var(--ink-primary);">Laravel 12, Vue.js, PHP y JavaScript</strong>
              con bases de datos <strong style="color: var(--ink-primary);">MySQL y PostgreSQL</strong>.
            </p>

            <!-- Botones de Acción (navegan dentro del carrusel) -->
            <div
              class="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1"
              data-slide-reveal="3"
            >
              <button
                type="button"
                data-go-slide="3"
                class="btn-primary inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-bold cursor-pointer"
              >
                <span>Ver proyectos</span>
                <i class="fa-solid fa-arrow-right text-xs"></i>
              </button>

              <button
                type="button"
                data-go-slide="4"
                class="btn-secondary inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-bold cursor-pointer"
              >
                <span>Hablemos</span>
              </button>

              <a
                href="CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-colors hover:opacity-80"
                style="color: var(--ink-secondary);"
              >
                <i class="fa-regular fa-file-pdf text-sm" style="color: var(--accent);"></i>
                <span>Visualizar CV</span>
              </a>
            </div>

            <!-- Franja de Stack & Formación -->
            <div
              class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t max-w-xl mx-auto lg:mx-0 text-left"
              style="border-color: var(--border-subtle);"
              data-slide-reveal="4"
            >
              <div class="surface-card-solid rounded-2xl p-4">
                <span class="font-mono-meta text-[10px] uppercase tracking-wider font-semibold" style="color: var(--accent);">
                  Grado Académico
                </span>
                <p class="text-xs font-bold mt-1" style="color: var(--ink-primary);">
                  Ingeniería de Sistemas (9no Semestre)
                </p>
                <p class="text-[11px] mt-0.5" style="color: var(--ink-muted);">
                  Informática y Telecomunicaciones
                </p>
              </div>

              <div class="surface-card-solid rounded-2xl p-4">
                <span class="font-mono-meta text-[10px] uppercase tracking-wider font-semibold" style="color: var(--accent);">
                  Titulación Técnica
                </span>
                <p class="text-xs font-bold mt-1" style="color: var(--ink-primary);">
                  Técnico Medio en Sistemas
                </p>
                <p class="text-[11px] mt-0.5" style="color: var(--ink-muted);">
                  Desarrollador Web Fullstack
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
