export function Header() {
  return `
    <header class="topbar">
      <div class="flex items-center justify-center gap-2.5">
        <!-- Número de página actual -->
        <div
          class="topbar-pill inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono-meta text-[11px] h-10"
          aria-live="polite"
        >
          <span class="font-bold inline-block" style="color: var(--accent);" id="slideIndexLabel">01</span>
          <span style="color: var(--ink-muted);">/</span>
          <span style="color: var(--ink-muted);">05</span>
          <span class="h-1 w-1 rounded-full" style="background: var(--border-strong);"></span>
          <span class="font-medium tracking-wide uppercase inline-block" style="color: var(--ink-primary);" id="slideNameLabel">
            Inicio
          </span>
        </div>

        <!-- Cambio de tema -->
        <button
          id="themeBtn"
          type="button"
          class="topbar-pill h-10 w-10 inline-flex items-center justify-center rounded-full hover:-translate-y-0.5 cursor-pointer"
          style="color: var(--ink-primary);"
          title="Cambiar entre modo claro y oscuro"
          aria-label="Cambiar tema"
        >
          <i class="fa-solid fa-moon dark:hidden"></i>
          <i class="fa-solid fa-sun hidden dark:inline text-amber-400"></i>
        </button>
      </div>
    </header>
  `;
}
