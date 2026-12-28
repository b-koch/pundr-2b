(() => {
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

  const banner = document.querySelector("[data-preview-banner]");
  const bannerClose = document.querySelector("[data-dismiss-banner]");
  if (banner && bannerClose) {
    bannerClose.addEventListener("click", () => {
      banner.hidden = true;
    });
  }

  const mobileNav = document.getElementById("mobile-nav");
  const openBtn = document.querySelector("[data-open-nav]");
  const closeBtn = document.querySelector("[data-close-nav]");

  if (mobileNav && openBtn && typeof mobileNav.showModal === "function") {
    openBtn.addEventListener("click", () => {
      mobileNav.showModal();
      openBtn.setAttribute("aria-expanded", "true");
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        mobileNav.close();
      });
    }

    mobileNav.addEventListener("click", (event) => {
      if (isBackdropClick(mobileNav, event)) {
        mobileNav.close();
        return;
      }
      if (event.target instanceof Element && event.target.closest("a")) {
        mobileNav.close();
      }
    });

    mobileNav.addEventListener("close", () => {
      openBtn.setAttribute("aria-expanded", "false");
      if (openBtn.offsetParent !== null) {
        openBtn.focus();
      }
    });
  }

  const demoForm = document.querySelector("[data-demo-form]");
  const demoNotice = document.querySelector("[data-demo-notice]");
  if (demoForm) {
    demoForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (demoNotice) {
        demoNotice.hidden = false;
        demoNotice.focus();
      }
    });
  }

  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealItems.length > 0 && !reducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal");

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    revealItems.forEach((item) => {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.95) {
        item.classList.add("is-visible");
      } else {
        observer.observe(item);
      }
    });
  }
})();
