(() => {
  const locButtons = Array.from(document.querySelectorAll("[data-filter-loc]"));
  const dayButtons = Array.from(document.querySelectorAll("[data-filter-day]"));
  const viewButtons = Array.from(document.querySelectorAll("[data-view-mode]"));
  const resetButtons = Array.from(document.querySelectorAll("[data-reset-filters]"));
  const printBtn = document.querySelector("[data-print-schedule]");

  const mobileItems = Array.from(document.querySelectorAll("[data-slot-card]"));
  const tableRows = Array.from(document.querySelectorAll("[data-slot-row]"));
  const groupCards = Array.from(document.querySelectorAll("[data-group-card]"));
  const emptyState = document.querySelector("[data-empty-state]");
  const countRegion = document.querySelector("[data-filter-status]");
  const mobilePanel = document.querySelector("[data-mobile-panel]");
  const desktopPanel = document.querySelector(".groups-desktop");
  const groupView = document.querySelector("[data-view-panel='groups']");
  const scheduleView = document.querySelector("[data-view-panel='schedule']");

  const state = {
    loc: "all",
    day: "all",
    view: "groups"
  };

  function matches(loc, day) {
    const locOk = state.loc === "all" || loc === state.loc;
    const dayOk = state.day === "all" || day === state.day;
    return locOk && dayOk;
  }

  function applyFilters() {
    let visibleSlots = 0;

    mobileItems.forEach((item) => {
      const show = matches(item.dataset.loc, item.dataset.day);
      item.hidden = !show;
      if (show) {
        visibleSlots += 1;
      }
    });

    tableRows.forEach((row) => {
      const show = matches(row.dataset.loc, row.dataset.day);
      row.hidden = !show;
    });

    groupCards.forEach((card) => {
      const slots = Array.from(card.querySelectorAll("[data-group-slot]"));
      let cardVisible = 0;
      slots.forEach((slot) => {
        const show = matches(slot.dataset.loc, slot.dataset.day);
        slot.hidden = !show;
        if (show) {
          cardVisible += 1;
        }
      });
      card.hidden = cardVisible === 0;
    });

    if (emptyState) {
      emptyState.hidden = visibleSlots > 0;
    }

    /* Leere Tabellenköpfe/Listen bei 0 Treffern ausblenden */
    if (mobilePanel) {
      mobilePanel.hidden = visibleSlots === 0;
    }
    if (desktopPanel) {
      desktopPanel.hidden = visibleSlots === 0;
    }

    if (countRegion) {
      countRegion.textContent =
        visibleSlots === 0
          ? "Keine passenden Gruppentermine gefunden."
          : `${visibleSlots} ${visibleSlots === 1 ? "Termin" : "Termine"} angezeigt.`;
    }
  }

  function applyView() {
    if (groupView && scheduleView) {
      groupView.hidden = state.view !== "groups";
      scheduleView.hidden = state.view !== "schedule";
    }
    viewButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.viewMode === state.view));
    });
  }

  function syncPressed(buttons, attr, activeValue) {
    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset[attr] === activeValue));
    });
  }

  locButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.loc = btn.dataset.filterLoc || "all";
      syncPressed(locButtons, "filterLoc", state.loc);
      applyFilters();
    });
  });

  dayButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.day = btn.dataset.filterDay || "all";
      syncPressed(dayButtons, "filterDay", state.day);
      applyFilters();
    });
  });

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.viewMode || "groups";
      applyView();
    });
  });

  resetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.loc = "all";
      state.day = "all";
      syncPressed(locButtons, "filterLoc", "all");
      syncPressed(dayButtons, "filterDay", "all");
      applyFilters();
    });
  });

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  applyView();
  applyFilters();
})();
