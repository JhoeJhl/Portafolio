export function Skills() {
  const groups = [
    {
      number: '01',
      title: 'Desarrollo Web',
      subtitle: 'Interfaces modernas y responsivas',
      icon: 'fa-solid fa-code',
      iconClass: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10',
      items: [
        { name: 'HTML5', icon: 'fa-brands fa-html5 text-orange-500' },
        { name: 'CSS3', icon: 'fa-brands fa-css3-alt text-blue-500' },
        { name: 'JavaScript', icon: 'fa-brands fa-js text-amber-500' },
        { name: 'TailwindCSS', icon: 'fa-solid fa-wind text-cyan-500' },
        { name: 'Vue.js', icon: 'fa-brands fa-vuejs text-emerald-500' }
      ]
    },
    {
      number: '02',
      title: 'Backend & BD',
      subtitle: 'APIs, lógica de negocio y datos',
      icon: 'fa-solid fa-server',
      iconClass: 'text-blue-600 dark:text-blue-400 bg-blue-500/10',
      items: [
        { name: 'Laravel 12', icon: 'fa-brands fa-laravel text-red-500' },
        { name: 'PHP', icon: 'fa-brands fa-php text-indigo-500' },
        { name: 'MySQL', icon: 'fa-solid fa-database text-blue-500' },
        { name: 'PostgreSQL', icon: 'fa-solid fa-database text-cyan-500' }
      ]
    },
    {
      number: '03',
      title: 'Herramientas',
      subtitle: 'Entorno, control de versiones y flujo',
      icon: 'fa-solid fa-screwdriver-wrench',
      iconClass: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
      items: [
        { name: 'Git & GitHub', icon: 'fa-brands fa-git-alt text-orange-600' },
        { name: 'Linux / WSL', icon: 'fa-solid fa-terminal text-emerald-500' },
        { name: 'Docker', icon: 'fa-brands fa-docker text-sky-500' },
        { name: 'VS Code', icon: 'fa-solid fa-gear text-indigo-500' }
      ]
    }
  ];

  const cardsHtml = groups
    .map(
      (group, idx) => `
        <article
          class="surface-card rounded-3xl p-6 sm:p-7 flex flex-col gap-5 hover:-translate-y-1"
          data-slide-reveal="${idx + 2}"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3.5">
              <div class="h-11 w-11 rounded-2xl flex items-center justify-center text-lg ${group.iconClass}">
                <i class="${group.icon}"></i>
              </div>
              <div>
                <h3 class="font-heading text-lg font-bold" style="color: var(--ink-primary);">
                  ${group.title}
                </h3>
                <p class="text-[11px]" style="color: var(--ink-muted);">
                  ${group.subtitle}
                </p>
              </div>
            </div>
            <span class="font-mono-meta text-xs font-bold" style="color: var(--ink-muted);">
              ${group.number}
            </span>
          </div>

          <div class="space-y-2.5">
            ${group.items
              .map(
                (item) => `
                  <div
                    class="flex items-center justify-between px-3.5 py-3 rounded-2xl border transition-all hover:translate-x-1"
                    style="background: var(--bg-surface); border-color: var(--border-subtle);"
                  >
                    <div class="flex items-center gap-3">
                      <i class="${item.icon} text-lg w-5 text-center"></i>
                      <span class="text-xs sm:text-sm font-bold" style="color: var(--ink-primary);">
                        ${item.name}
                      </span>
                    </div>
                    <i class="fa-solid fa-check text-[10px]" style="color: var(--accent);"></i>
                  </div>
                `
              )
              .join('')}
          </div>
        </article>
      `
    )
    .join('');

  return `
    <section
      id="habilidades"
      class="carousel-slide"
      data-slide="2"
      data-label="Habilidades"
      aria-label="Habilidades"
    >
      <div class="slide-inner py-6 space-y-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4" data-slide-reveal="1">
          <div class="space-y-2">
            <span class="font-mono-meta text-xs font-semibold uppercase tracking-widest" style="color: var(--accent);">
              03 / Stack Técnico
            </span>
            <h2 class="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight" style="color: var(--ink-primary);">
              Mis <span class="gradient-accent">Habilidades</span>
            </h2>
          </div>
          <p class="text-sm sm:text-base max-w-md" style="color: var(--ink-secondary);">
            Tecnologías y herramientas con las que diseño, construyo y despliego aplicaciones web.
          </p>
        </div>

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;
}
