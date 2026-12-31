export function About() {
  return `
    <section
      id="sobre-mi"
      class="carousel-slide"
      data-slide="1"
      data-label="Sobre mí"
      aria-label="Sobre mí"
    >
      <div class="slide-inner py-6 space-y-8">
        <!-- Encabezado editorial -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4" data-slide-reveal="1">
          <div class="space-y-2 max-w-2xl">
            <span class="font-mono-meta text-xs font-semibold uppercase tracking-widest" style="color: var(--accent);">
              02 / Perfil
            </span>
            <h2 class="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight" style="color: var(--ink-primary);">
              Sobre <span class="gradient-accent">mí</span>
            </h2>
          </div>
          <p class="text-sm sm:text-base max-w-md" style="color: var(--ink-secondary);">
            Estudiante de Ingeniería de Sistemas y desarrollador autodidacta enfocado en soluciones web limpias y mantenibles.
          </p>
        </div>

        <!-- Bento Grid -->
        <div class="grid gap-5 md:grid-cols-12">
          <!-- Enfoque Principal -->
          <div class="md:col-span-7 surface-card rounded-3xl p-7 sm:p-9 space-y-4" data-slide-reveal="2">
            <div class="inline-flex items-center gap-2 font-mono-meta text-[11px] font-semibold uppercase tracking-wider" style="color: var(--accent);">
              <i class="fa-solid fa-compass text-sm"></i>
              <span>Mi Enfoque</span>
            </div>
            <h3 class="font-heading text-xl sm:text-2xl font-bold leading-snug" style="color: var(--ink-primary);">
              Arquitectura de software sólida combinada con experiencias web fluidas
            </h3>
            <p class="text-sm sm:text-base leading-relaxed" style="color: var(--ink-secondary);">
              Me apasiona el aprendizaje continuo y la resolución creativa de problemas. Mi meta es transformar ideas en productos digitales simples, escalables e intuitivos, cuidando tanto la lógica del backend como la claridad visual de la interfaz.
            </p>
          </div>

          <!-- Datos rápidos -->
          <div class="md:col-span-5 surface-card-solid rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6" data-slide-reveal="2">
            <div class="inline-flex items-center gap-2 font-mono-meta text-[11px] font-semibold uppercase tracking-wider" style="color: var(--ink-muted);">
              <i class="fa-solid fa-id-card text-sm" style="color: var(--accent);"></i>
              <span>Resumen</span>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="rounded-2xl p-4" style="background: var(--bg-page);">
                <span class="font-heading text-2xl sm:text-3xl font-extrabold" style="color: var(--accent);">9no</span>
                <p class="text-xs font-semibold mt-1" style="color: var(--ink-secondary);">Semestre Ing. de Sistemas</p>
              </div>
              <div class="rounded-2xl p-4" style="background: var(--bg-page);">
                <span class="font-heading text-2xl sm:text-3xl font-extrabold" style="color: var(--ink-primary);">Full</span>
                <p class="text-xs font-semibold mt-1" style="color: var(--ink-secondary);">Stack Web &amp; IA</p>
              </div>
            </div>

            <div class="flex items-center gap-2.5 text-xs font-semibold" style="color: var(--ink-secondary);">
              <i class="fa-solid fa-location-dot" style="color: var(--accent);"></i>
              <span>Bolivia · Remoto &amp; Presencial</span>
            </div>
          </div>

          <!-- En Crecimiento -->
          <div class="md:col-span-6 surface-card rounded-3xl p-7 space-y-5" data-slide-reveal="3">
            <div class="inline-flex items-center gap-2 font-mono-meta text-[11px] font-semibold uppercase tracking-wider" style="color: var(--accent);">
              <i class="fa-solid fa-chart-line text-sm"></i>
              <span>En Crecimiento</span>
            </div>
            <div class="grid grid-cols-3 gap-3">
              <div class="rounded-2xl p-4 text-center border" style="background: var(--bg-surface); border-color: var(--border-subtle);">
                <i class="fa-brands fa-docker text-2xl text-sky-500 mb-2"></i>
                <h4 class="text-xs font-bold" style="color: var(--ink-primary);">Docker</h4>
              </div>
              <div class="rounded-2xl p-4 text-center border" style="background: var(--bg-surface); border-color: var(--border-subtle);">
                <i class="fa-solid fa-diagram-project text-2xl text-indigo-500 mb-2"></i>
                <h4 class="text-xs font-bold" style="color: var(--ink-primary);">N8N</h4>
              </div>
              <div class="rounded-2xl p-4 text-center border" style="background: var(--bg-surface); border-color: var(--border-subtle);">
                <i class="fa-solid fa-cubes text-2xl text-cyan-500 mb-2"></i>
                <h4 class="text-xs font-bold" style="color: var(--ink-primary);">Desarrollo</h4>
              </div>
            </div>
          </div>

          <!-- Intereses -->
          <div class="md:col-span-6 surface-card rounded-3xl p-7 space-y-5" data-slide-reveal="3">
            <div class="inline-flex items-center gap-2 font-mono-meta text-[11px] font-semibold uppercase tracking-wider" style="color: var(--accent);">
              <i class="fa-solid fa-sparkles text-sm"></i>
              <span>Intereses</span>
            </div>
            <div class="flex flex-wrap gap-2.5">
              <span
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-bold"
                style="background: var(--bg-surface); border-color: var(--border-subtle); color: var(--ink-primary);"
              >
                <i class="fa-solid fa-wand-magic-sparkles text-indigo-500"></i>
                UI/UX Limpio
              </span>
              <span
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-bold"
                style="background: var(--bg-surface); border-color: var(--border-subtle); color: var(--ink-primary);"
              >
                <i class="fa-solid fa-laptop-code text-cyan-500"></i>
                Proyectos Reales
              </span>
              <span
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-bold"
                style="background: var(--bg-surface); border-color: var(--border-subtle); color: var(--ink-primary);"
              >
                <i class="fa-solid fa-shield-halved text-emerald-500"></i>
                Buenas Prácticas
              </span>
              <span
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-bold"
                style="background: var(--bg-surface); border-color: var(--border-subtle); color: var(--ink-primary);"
              >
                <i class="fa-solid fa-robot text-sky-500"></i>
                Automatización &amp; IA
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
