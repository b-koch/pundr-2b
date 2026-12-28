(() => {
  function decodeHashId(rawHash) {
    if (!rawHash || rawHash.length < 2) {
      return "";
    }
    try {
      return decodeURIComponent(rawHash.slice(1));
    } catch {
      return rawHash.slice(1);
    }
  }

  function openTargetDetails(id) {
    if (!id) {
      return;
    }
    const target = document.getElementById(id);
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
    }
  }

  openTargetDetails(decodeHashId(window.location.hash));

  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    if (!link) {
      return;
    }
    openTargetDetails(decodeHashId(link.getAttribute("href")));
  });

  window.addEventListener("hashchange", () => {
    openTargetDetails(decodeHashId(window.location.hash));
  });
})();
