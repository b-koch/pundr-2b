(() => {
  const viewButtons = Array.from(document.querySelectorAll("[data-view-mode]"));
  const printBtn = document.querySelector("[data-print-schedule]");
  const groupView = document.querySelector("[data-view-panel='groups']");
  const scheduleView = document.querySelector("[data-view-panel='schedule']");

  let currentView = "groups";

  function applyView() {
    if (groupView && scheduleView) {
      groupView.hidden = currentView !== "groups";
      scheduleView.hidden = currentView !== "schedule";
    }
    viewButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.viewMode === currentView));
    });
  }

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentView = btn.dataset.viewMode || "groups";
      applyView();
    });
  });

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  applyView();
})();
