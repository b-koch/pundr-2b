(() => {
  const desktopQuery = window.matchMedia("(min-width: 60rem)");
  const areaDetails = Array.from(document.querySelectorAll(".area-details"));
  const jumpLinks = Array.from(document.querySelectorAll(".jump-bar__link"));

  /* Auf Mobilgeräten kompakt einklappen, Desktop zeigt alle Fachbereiche direkt offen */
  function syncAccordionMode() {
    const hashId = window.location.hash.replace("#", "");
    areaDetails.forEach((detail, index) => {
      if (desktopQuery.matches) {
        detail.open = true;
      } else if (hashId && detail.id === hashId) {
        detail.open = true;
      } else {
        detail.open = index === 0 && !hashId;
      }
    });
  }

  syncAccordionMode();
  desktopQuery.addEventListener("change", syncAccordionMode);

  window.addEventListener("hashchange", () => {
    const target = document.getElementById(window.location.hash.replace("#", ""));
    if (target && target.matches(".area-details")) {
      target.open = true;
    }
  });

  if (jumpLinks.length === 0 || !("IntersectionObserver" in window)) {
    return;
  }

  const sections = jumpLinks
    .map((link) => {
      const id = link.getAttribute("href")?.replace("#", "");
      return id ? { link, el: document.getElementById(id) } : null;
    })
    .filter((entry) => entry && entry.el);

  function setActive(activeId) {
    sections.forEach(({ link, el }) => {
      link.classList.toggle("is-active", el.id === activeId);
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
  );

  sections.forEach(({ el }) => observer.observe(el));
})();
