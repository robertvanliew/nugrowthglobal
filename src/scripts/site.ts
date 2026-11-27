// Small progressive enhancements. Everything works without this file.



/* Header: compact after the first scroll */
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  let compact = false;
  const update = () => {
    const next = window.scrollY > 24;
    if (next !== compact) {
      compact = next;
      header.toggleAttribute("data-compact", compact);
    }
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* Mobile menu */
const menuBtn = document.querySelector<HTMLButtonElement>("[data-menu-btn]");
const navList = document.querySelector<HTMLElement>("[data-nav]");
if (menuBtn && navList) {
  const label = menuBtn.querySelector<HTMLElement>("[data-menu-label]");
  const setOpen = (open: boolean, returnFocus = false) => {
    menuBtn.setAttribute("aria-expanded", String(open));
    navList.toggleAttribute("data-open", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (label) label.textContent = open ? "Close" : "Menu";
    if (!open && returnFocus) menuBtn.focus();
  };
  menuBtn.addEventListener("click", () => setOpen(menuBtn.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") setOpen(false, true);
  });
  window.matchMedia("(min-width: 64rem)").addEventListener("change", (e) => e.matches && setOpen(false));
}

/* Copy buttons: one click, keyboard operable (native button), announced to screen readers */
document.querySelectorAll<HTMLElement>("[data-copy-scope]").forEach((scope) => {
  const status = scope.querySelector<HTMLElement>("[data-copy-status]");
  scope.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
    let timer: number | undefined;
    const text = btn.querySelector<HTMLElement>(".vdb-copy-text");
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy ?? "";
      let ok = false;
      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch {
        // Fallback for older browsers or blocked clipboard API
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand("copy"); } catch { ok = false; }
        ta.remove();
        btn.focus();
      }
      if (status) {
        status.textContent = "";
        // re-set so repeated copies are announced
        requestAnimationFrame(() => {
          status.textContent = ok ? `Copied ${btn.dataset.copyLabel ?? ""} ${value}` : "Copy failed. Select the value to copy it.";
        });
      }
      if (!ok) return;
      btn.setAttribute("data-copied", "");
      if (text) text.textContent = "Copied";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.removeAttribute("data-copied");
        if (text) text.textContent = "Copy";
      }, 1800);
    });
  });
});


/* Scroll fade-up: reveal each section once as it enters the viewport */
const revealTargets = document.querySelectorAll<HTMLElement>("main > section:not(:first-child) > .wrap");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealTargets.forEach((el) => el.classList.add("is-in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
  );
  revealTargets.forEach((el) => io.observe(el));
}
// Anchor jumps (e.g. the skip link or #faq) reveal their target at once
window.addEventListener("hashchange", () => {
  const t = location.hash ? document.querySelector(location.hash) : null;
  t?.closest("section")?.querySelector(":scope > .wrap")?.classList.add("is-in");
});
document.documentElement.setAttribute("data-reveal-ready", "");
