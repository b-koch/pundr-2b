(() => {
  /* Demo-Banner schließen */
  const banner = document.querySelector("[data-preview-banner]");
  const bannerClose = document.querySelector("[data-dismiss-banner]");
  if (banner && bannerClose) {
    bannerClose.addEventListener("click", () => {
      banner.hidden = true;
    });
  }

  /* Natives Mobile-Navigations-Dialog */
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
      if (event.target === mobileNav) {
        mobileNav.close();
      }
    });

    mobileNav.addEventListener("close", () => {
      openBtn.setAttribute("aria-expanded", "false");
      openBtn.focus();
    });
  }

  /* E-Mail kopieren mit aria-live-Rückmeldung */
  const statusRegion = document.querySelector("[data-live-status]");
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    const defaultLabel = btn.textContent.trim();
    let timerId;

    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy-email");
      if (!value) {
        return;
      }

      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
          copied = true;
        }
      } catch {
        copied = false;
      }

      if (!copied) {
        const helper = document.createElement("textarea");
        helper.value = value;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        helper.remove();
      }

      window.clearTimeout(timerId);
      if (copied) {
        btn.classList.add("is-copied");
        btn.textContent = "Kopiert";
        if (statusRegion) {
          statusRegion.textContent = `E-Mail-Adresse ${value} wurde kopiert.`;
        }
      } else if (statusRegion) {
        statusRegion.textContent = `Bitte manuell kopieren: ${value}`;
      }

      timerId = window.setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.textContent = defaultLabel;
      }, 2400);
    });
  });

  /* Demo-Kontaktformular: verhindert echten Versand im Prototyp */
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

  /* Dezenter Scroll-Reveal – Inhalte bleiben ohne JS sofort sichtbar */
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
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        item.classList.add("is-visible");
      } else {
        observer.observe(item);
      }
    });
  }
})();
