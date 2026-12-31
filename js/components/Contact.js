export function Contact() {
  return `
    <section
      id="contacto"
      class="carousel-slide"
      data-slide="4"
      data-label="Contacto"
      aria-label="Contacto"
    >
      <div class="slide-inner py-6">
        <div class="grid gap-8 lg:grid-cols-12 items-center">
          <!-- Información de contacto -->
          <div class="lg:col-span-5 space-y-6" data-slide-reveal="1">
            <div class="space-y-3">
              <span class="font-mono-meta text-xs font-semibold uppercase tracking-widest" style="color: var(--accent);">
                05 / Contacto
              </span>
              <h2 class="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight" style="color: var(--ink-primary);">
                Construyamos algo <span class="gradient-accent">juntos</span>
              </h2>
              <p class="text-sm sm:text-base leading-relaxed" style="color: var(--ink-secondary);">
                ¿Tienes una propuesta, un proyecto en mente o buscas un desarrollador para tu equipo? Escríbeme y conversemos.
              </p>
            </div>

            <div class="space-y-3">
              <button
                type="button"
                id="copyEmailBtn"
                class="w-full text-left surface-card-solid rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 group cursor-pointer hover:-translate-y-0.5"
                title="Clic para copiar el correo"
              >
                <div class="flex items-center gap-4 min-w-0">
                  <div
                    class="h-11 w-11 rounded-xl flex items-center justify-center text-base shrink-0"
                    style="background: var(--accent-soft); color: var(--accent);"
                  >
                    <i class="fa-solid fa-envelope"></i>
                  </div>
                  <div class="min-w-0">
                    <span class="font-mono-meta text-[10px] uppercase tracking-wider block" style="color: var(--ink-muted);">
                      Email directo
                    </span>
                    <span class="text-xs sm:text-sm font-bold truncate block" style="color: var(--ink-primary);">
                      pinto.12574531@gmail.com
                    </span>
                  </div>
                </div>
                <span
                  class="h-9 w-9 rounded-xl flex items-center justify-center text-xs shrink-0 transition-transform group-hover:scale-110"
                  style="background: var(--bg-page); color: var(--ink-secondary);"
                >
                  <i class="fa-regular fa-copy"></i>
                </span>
              </button>

              <div class="surface-card-solid rounded-2xl p-4 sm:p-5 flex items-center gap-4">
                <div class="h-11 w-11 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-base shrink-0">
                  <i class="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <span class="font-mono-meta text-[10px] uppercase tracking-wider block" style="color: var(--ink-muted);">
                    Ubicación &amp; Modalidad
                  </span>
                  <p class="text-xs sm:text-sm font-bold" style="color: var(--ink-primary);">
                    Bolivia (Remoto &amp; Presencial)
                  </p>
                </div>
              </div>
            </div>

            <!-- Redes + Footer inline -->
            <div class="space-y-4 pt-1">
              <div class="flex gap-3">
                <a
                  href="https://github.com/JhoeJhl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex-1 btn-secondary py-3 rounded-2xl text-xs font-bold inline-flex items-center justify-center gap-2"
                >
                  <i class="fa-brands fa-github text-sm"></i>
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/joel-pinto-84219723a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex-1 btn-secondary py-3 rounded-2xl text-xs font-bold inline-flex items-center justify-center gap-2"
                >
                  <i class="fa-brands fa-linkedin text-sm text-blue-500"></i>
                  <span>LinkedIn</span>
                </a>
              </div>

              <p class="font-mono-meta text-[11px] text-center lg:text-left" style="color: var(--ink-muted);">
                © <span id="year"></span> Joel Freddy Pinto Cutili
              </p>
            </div>
          </div>

          <!-- Formulario -->
          <div class="lg:col-span-7" data-slide-reveal="2">
            <div class="surface-card-solid rounded-3xl p-6 sm:p-8 lg:p-9 space-y-5">
              <h3 class="font-heading text-xl font-bold flex items-center gap-2.5" style="color: var(--ink-primary);">
                <i class="fa-solid fa-paper-plane text-sm" style="color: var(--accent);"></i>
                <span>Envíame un mensaje</span>
              </h3>

              <form id="contactForm" class="space-y-4">
                <div class="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label class="font-mono-meta text-[10px] font-semibold uppercase tracking-wider block mb-1.5" style="color: var(--ink-muted);">
                      Nombre completo
                    </label>
                    <input
                      class="field-input px-4 py-3 text-sm"
                      type="text"
                      placeholder="Ej. María García"
                      required
                    />
                  </div>
                  <div>
                    <label class="font-mono-meta text-[10px] font-semibold uppercase tracking-wider block mb-1.5" style="color: var(--ink-muted);">
                      Correo electrónico
                    </label>
                    <input
                      class="field-input px-4 py-3 text-sm"
                      type="email"
                      placeholder="tu@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label class="font-mono-meta text-[10px] font-semibold uppercase tracking-wider block mb-1.5" style="color: var(--ink-muted);">
                    Tu mensaje
                  </label>
                  <textarea
                    class="field-input px-4 py-3 text-sm h-28 resize-none"
                    placeholder="Cuéntame sobre tu proyecto o propuesta..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  class="btn-primary w-full py-3.5 rounded-2xl text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <i class="fa-solid fa-paper-plane text-xs"></i>
                  <span>Enviar mensaje</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
