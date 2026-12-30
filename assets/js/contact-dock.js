(() => {
  const dock = document.getElementById("contact-dock");
  const target = document.getElementById("contact");
  if (!dock || !target) return;

  const storageKey = "tair-contact-dock-dismissed";
  let dismissed = false;
  try {
    dismissed = sessionStorage.getItem(storageKey) === "1";
  } catch (error) {
    // Storage can be unavailable (private mode, blocked cookies); the dock still works.
  }
  if (dismissed) {
    dock.remove();
    return;
  }

  const showClasses = ["translate-y-0", "opacity-100", "pointer-events-auto"];
  const hideClasses = ["translate-y-[150%]", "opacity-0", "pointer-events-none"];

  const update = () => {
    // Show once the visitor is past the hero, until the full contact section is in view.
    const pastHero = window.scrollY > window.innerHeight * 0.6;
    const reachedContact = target.getBoundingClientRect().top < window.innerHeight - 40;
    const visible = !dismissed && pastHero && !reachedContact;

    dock.classList.remove(...(visible ? hideClasses : showClasses));
    dock.classList.add(...(visible ? showClasses : hideClasses));
    if (visible) {
      dock.removeAttribute("inert");
    } else {
      dock.setAttribute("inert", "");
    }
  };

  dock.querySelector("[data-contact-dock-dismiss]")?.addEventListener("click", () => {
    dismissed = true;
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch (error) {
      // Ignore: the dock stays hidden for this page view.
    }
    update();
    window.setTimeout(() => dock.remove(), 400);
  });

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
})();
