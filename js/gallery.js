(() => {
  const lightbox = document.getElementById("room-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const closeBtn = lightbox?.querySelector("[data-close-lightbox]");
  const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));

  if (!lightbox || !lightboxImg || !lightboxTitle || typeof lightbox.showModal !== "function") {
    return;
  }

  let lastTrigger = null;

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      lastTrigger = btn;
      lightboxImg.src = btn.dataset.lightboxSrc || "";
      lightboxImg.alt = btn.dataset.lightboxAlt || "";
      lightboxTitle.textContent = btn.dataset.lightboxCaption || "Raumansicht";
      lightbox.showModal();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      lightbox.close();
    });
  }

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  lightbox.addEventListener("close", () => {
    lightboxImg.src = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  });
})();
