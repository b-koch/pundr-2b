(() => {
  const STORAGE_KEY = "pr-theme";
  const root = document.documentElement;

  function readStoredTheme() {
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
    }
  }

  function effectiveTheme() {
    const manual = root.getAttribute("data-theme");
    return manual === "light" || manual === "dark" ? manual : "light";
  }

  const stored = readStoredTheme();
  if (stored) {
    root.setAttribute("data-theme", stored);
  }

  function init() {
    const toggles = document.querySelectorAll("[data-theme-toggle]");

    function syncToggleButtons() {
      const isDark = effectiveTheme() === "dark";
      const label = isDark ? "Hellmodus aktivieren" : "Dunkelmodus aktivieren";
      toggles.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(isDark));
        btn.setAttribute("aria-label", label);
        btn.setAttribute("title", label);
      });
    }

    syncToggleButtons();

    toggles.forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = effectiveTheme() === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        storeTheme(next);
        syncToggleButtons();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
