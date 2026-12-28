(() => {
  const STORAGE_KEY = "pr-theme";
  const root = document.documentElement;
  
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function readStoredTheme() {
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function effectiveTheme() {
    const manual = root.getAttribute("data-theme");
    if (manual === "light" || manual === "dark") {
      return manual;
    }
    /* Für Demo auf light gestellt. */
    return "light";
    // return mediaQuery.matches ? "dark" : "light";
  }

  function syncToggleButtons() {
    const isDark = effectiveTheme() === "dark";
    const label = isDark ? "Hellmodus aktivieren" : "Dunkelmodus aktivieren";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  }

  /* Erst nach Nutzerklick speichern (TDDDG) */
  const stored = readStoredTheme();
  if (stored) {
    root.setAttribute("data-theme", stored);
  }

  function init() {
    syncToggleButtons();

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = effectiveTheme() === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
          /* Speicher im privaten Modus oder restriktiven Kontexten optional */
        }
        syncToggleButtons();
      });
    });

    mediaQuery.addEventListener("change", () => {
      if (!root.getAttribute("data-theme")) {
        syncToggleButtons();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
