export function Projects() {
  /*
   * ============================================================
   * CÓMO AÑADIR UN PROYECTO
   * ============================================================
   * Agrega un nuevo objeto dentro del array "projects" con:
   * - id, title, category, categoryIcon, status, description,
   *   features (array), techs (array), repoUrl (opcional), featured (bool)
   * ============================================================
   */
  const projects = [
    {
      id: 1,
      title: 'Sistema de Biblioteca',
      category: 'Fullstack',
      categoryIcon: 'fa-solid fa-layer-group',
      status: 'En desarrollo',
      description:
        'Sistema web para la gestión integral de libros en una biblioteca, junto con un portal público para que los visitantes exploren y filtren las distintas categorías disponibles.',
      features: [
        'Primera funcionalidad principal',
        'Segunda funcionalidad principal',
        'Tercera funcionalidad principal'
      ],
      techs: ['Laravel', 'Vue 3', 'Inertia', 'MySQL', 'TailwindCSS'],
      repoUrl: 'https://github.com/JhoeJhl',
      featured: true
    }
  ];

  const techBadgeConfig = {
    Laravel: { icon: 'fa-brands fa-laravel', cls: 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/25' },
    'Vue 3': { icon: 'fa-brands fa-vuejs', cls: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25' },
    Inertia: { icon: 'fa-solid fa-bolt', cls: 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/25' },
    PostgreSQL: { icon: 'fa-solid fa-database', cls: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/25' },
    MySQL: { icon: 'fa-solid fa-database', cls: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/25' },
    Mysql: { icon: 'fa-solid fa-database', cls: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/25' },
    Tailwind: { icon: 'fa-solid fa-wind', cls: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/25' },
    TailwindCSS: { icon: 'fa-solid fa-wind', cls: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/25' },
    TailwindCss: { icon: 'fa-solid fa-wind', cls: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/25' },
    Redis: { icon: 'fa-solid fa-server', cls: 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/25' },
    Docker: { icon: 'fa-brands fa-docker', cls: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/25' },
    IA: { icon: 'fa-solid fa-robot', cls: 'text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 border-cyan-500/25' },
    Git: { icon: 'fa-brands fa-git-alt', cls: 'text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/25' },
    'REST API': { icon: 'fa-solid fa-network-wired', cls: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/25' }
  };

  const renderBadge = (tech) => {
    const cfg = techBadgeConfig[tech] || {
      icon: 'fa-solid fa-code',
      cls: 'text-slate-600 dark:text-slate-300 bg-slate-500/10 border-slate-500/20'
    };
    return `
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border ${cfg.cls}">
        <i class="${cfg.icon} text-[11px]"></i>
        <span>${tech}</span>
      </span>
    `;
  };

  const renderProjectCard = (project, index) => `
    <article
      class="surface-card-solid rounded-3xl overflow-hidden flex flex-col justify-between ${
        project.featured ? 'md:col-span-2 lg:col-span-3' : ''
      }"
      data-slide-reveal="${Math.min(index + 2, 4)}"
    >
      <div class="grid ${project.featured ? 'lg:grid-cols-12' : 'grid-cols-1'} h-full">
        <!-- Banner visual / cabecera -->
        <div
          class="${project.featured ? 'lg:col-span-5 border-b lg:border-b-0 lg:border-r' : 'border-b'} p-7 sm:p-8 flex flex-col justify-between min-h-[210px] relative overflow-hidden"
          style="background: linear-gradient(145deg, rgba(59,79,228,0.12), rgba(14,165,233,0.08)); border-color: var(--border-subtle);"
        >
          <div class="flex items-center justify-between gap-2">
            <span
              class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold border"
              style="background: var(--bg-surface); border-color: var(--border-subtle); color: var(--accent);"
            >
              <i class="${project.categoryIcon} text-[10px]"></i>
              <span>${project.category}</span>
            </span>
            <span class="font-mono-meta text-2xl font-bold opacity-30" style="color: var(--ink-primary);">
              0${index + 1}
            </span>
          </div>

          <div class="space-y-2 mt-8">
            <span class="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-600 dark:text-amber-400">
              <span class="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              ${project.status}
            </span>
            <h3 class="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight" style="color: var(--ink-primary);">
              ${project.title}
            </h3>
          </div>
        </div>

        <!-- Detalles del proyecto -->
        <div class="${project.featured ? 'lg:col-span-7' : ''} p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div class="space-y-5">
            <p class="text-sm sm:text-base leading-relaxed" style="color: var(--ink-secondary);">
              ${project.description}
            </p>

            <div class="space-y-2.5">
              <h4 class="font-mono-meta text-[11px] font-semibold uppercase tracking-wider" style="color: var(--ink-muted);">
                Funcionalidades principales
              </h4>
              <ul class="grid sm:grid-cols-2 gap-2.5">
                ${project.features
                  .map(
                    (f) => `
                      <li
                        class="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border text-xs font-semibold"
                        style="background: var(--bg-page); border-color: var(--border-subtle); color: var(--ink-primary);"
                      >
                        <i class="fa-solid fa-circle-check text-emerald-500 text-xs shrink-0"></i>
                        <span>${f}</span>
                      </li>
                    `
                  )
                  .join('')}
              </ul>
            </div>

            <div class="flex flex-wrap gap-2 pt-1">
              ${project.techs.map(renderBadge).join('')}
            </div>
          </div>

          <div
            class="pt-5 border-t flex flex-wrap items-center justify-between gap-4"
            style="border-color: var(--border-subtle);"
          >
            <a
              href="${project.repoUrl || 'https://github.com/JhoeJhl'}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold"
            >
              <i class="fa-brands fa-github text-sm"></i>
              <span>Ver repositorio en GitHub</span>
            </a>

            <span class="font-mono-meta text-[11px]" style="color: var(--ink-muted);">
              <i class="fa-solid fa-code-branch mr-1"></i> En construcción
            </span>
          </div>
        </div>
      </div>
    </article>
  `;

  const renderEmptyState = () => `
    <div
      class="surface-card-solid col-span-full rounded-3xl border-dashed p-12 text-center space-y-4"
      data-slide-reveal="2"
    >
      <div
        class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-2xl"
        style="background: var(--accent-soft); color: var(--accent);"
      >
        <i class="fa-solid fa-diagram-project"></i>
      </div>
      <h3 class="font-heading text-2xl font-bold" style="color: var(--ink-primary);">
        Proyectos en preparación
      </h3>
      <p class="mx-auto max-w-md text-sm" style="color: var(--ink-secondary);">
        Estoy documentando nuevos proyectos fullstack. Muy pronto estarán publicados aquí.
      </p>
      <a
        href="https://github.com/JhoeJhl"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold"
      >
        <i class="fa-brands fa-github text-sm"></i>
        <span>Visitar mi GitHub</span>
      </a>
    </div>
  `;

  return `
    <section
      id="proyectos"
      class="carousel-slide"
      data-slide="3"
      data-label="Proyectos"
      aria-label="Proyectos"
    >
      <div class="slide-inner py-6 space-y-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4" data-slide-reveal="1">
          <div class="space-y-2">
            <span class="font-mono-meta text-xs font-semibold uppercase tracking-widest" style="color: var(--accent);">
              04 / Trabajo Seleccionado
            </span>
            <h2 class="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight" style="color: var(--ink-primary);">
              Proyectos <span class="gradient-accent">Destacados</span>
            </h2>
          </div>
          <p class="text-sm sm:text-base max-w-md" style="color: var(--ink-secondary);">
            Soluciones fullstack desarrolladas con Laravel, Vue.js, Inertia, MySQL, PostgreSQL e Inteligencia Artificial.
          </p>
        </div>

        <div id="projectsGrid" class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          ${projects.length ? projects.map(renderProjectCard).join('') : renderEmptyState()}
        </div>
      </div>
    </section>
  `;
}
