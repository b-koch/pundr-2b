(() => {
  const viewButtons = Array.from(document.querySelectorAll("[data-view-mode]"));
  const groupView = document.querySelector("[data-view-panel='groups']");
  const scheduleView = document.querySelector("[data-view-panel='schedule']");

  if (viewButtons.length === 0 || !groupView || !scheduleView) {
    return;
  }

  let currentView = "groups";

  function applyView() {
    groupView.hidden = currentView !== "groups";
    scheduleView.hidden = currentView !== "schedule";
    viewButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.viewMode === currentView));
    });
  }

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.viewMode;
      if (mode === "groups" || mode === "schedule") {
        currentView = mode;
        applyView();
      }
    });
  });

  applyView();
})();
