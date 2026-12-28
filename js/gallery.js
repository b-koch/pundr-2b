(() => {
  const lightbox = document.getElementById("room-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const closeBtn = lightbox?.querySelector("[data-close-lightbox]");
  const triggers = Array.from(document.querySelectorAll("[data-lightbox-trigger]"));

  if (!lightbox || !lightboxImg || !lightboxTitle || typeof lightbox.showModal !== "function") {
    return;
  }

  let lastTrigger = null;

  function isBackdropClick(dialog, event) {
    if (event.target !== dialog) {
      return false;
    }
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      const src = btn.dataset.lightboxSrc || img?.getAttribute("src") || "";
      if (!src) {
        return;
      }
      lastTrigger = btn;
      lightboxImg.src = src;
      lightboxImg.alt = btn.dataset.lightboxAlt || img?.alt || "";
      lightboxTitle.textContent = btn.dataset.lightboxCaption || img?.alt || "Raumansicht";
      lightbox.showModal();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      lightbox.close();
    });
  }

  lightbox.addEventListener("click", (event) => {
    if (isBackdropClick(lightbox, event)) {
      lightbox.close();
    }
  });

  lightbox.addEventListener("close", () => {
    lightboxImg.removeAttribute("src");
    lightboxImg.alt = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  });
})();
