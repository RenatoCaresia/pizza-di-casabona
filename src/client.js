import { animate } from "motion/mini";
import hours from "./data/hours.json";
import { serviceState } from "./hours.js";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function updateStatus() {
  const state = serviceState(hours);
  for (const node of document.querySelectorAll("[data-hours]")) {
    node.textContent = state.label;
    node.parentElement.classList.toggle("is-open", state.open);
  }
}
updateStatus();
setInterval(updateStatus, 30000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateStatus();
});
const header = document.querySelector(".topbar");
const updateHeader = () =>
  header.classList.toggle("scrolled", window.scrollY > 24);
window.addEventListener("pageshow", updateHeader);
window.addEventListener("scroll", updateHeader, { passive: true });

const dialog = document.getElementById("nav-dialog");
const openButton = document.getElementById("nav-open");
openButton.addEventListener("click", () => {
  dialog.showModal();
  document.body.classList.add("modal-open");
  document.getElementById("nav-close").focus();
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  openButton.focus({ preventScroll: true });
});
document
  .getElementById("nav-close")
  .addEventListener("click", () => dialog.close());
dialog.querySelector("nav").addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (link) {
    dialog.close();
    if (link.hash && link.pathname === location.pathname)
      requestAnimationFrame(() => {
        const target = document.getElementById(link.hash.slice(1));
        if (target) {
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
        }
      });
  }
});
matchMedia("(min-width: 1051px)").addEventListener("change", (e) => {
  if (e.matches && dialog.open) dialog.close();
});

const tabs = Array.from(document.querySelectorAll("[data-tab]"));
const panels = Array.from(document.querySelectorAll("[data-panel]"));
const selectTab = (id, focus = false) => {
  if (!tabs.some((t) => t.dataset.tab === id)) return;
  tabs.forEach((t) => {
    const active = t.dataset.tab === id;
    t.setAttribute("aria-selected", String(active));
    t.tabIndex = active ? 0 : -1;
    if (active && focus) t.focus();
  });
  panels.forEach((p) => (p.hidden = p.dataset.panel !== id));
};
const tablist = document.querySelector(".menu-control");
if (tablist) {
  tablist.setAttribute("role", "tablist");
  for (const [i, tab] of tabs.entries()) {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", "lista-" + tab.dataset.tab);
    tab.addEventListener("click", (ev) => {
      ev.preventDefault();
      selectTab(tab.dataset.tab, true);
      if (location.hash.startsWith("#lista-"))
        history.replaceState(null, "", "#lista-" + tab.dataset.tab);
    });
    tab.addEventListener("keydown", (ev) => {
      const dest = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (ev.key === " ") {
        ev.preventDefault();
        tab.click();
      }
      if (ev.key in dest) {
        ev.preventDefault();
        selectTab(tabs[dest[ev.key]].dataset.tab, true);
      }
    });
  }
  panels.forEach((p) => {
    p.setAttribute("role", "tabpanel");
    p.setAttribute("aria-labelledby", "tab-" + p.dataset.panel);
    p.tabIndex = 0;
  });
  const fromHash = () => {
    const id = location.hash.replace("#lista-", "");
    return tabs.find((t) => t.dataset.tab === id)?.dataset.tab;
  };
  selectTab(fromHash() || tabs[0].dataset.tab);
  window.addEventListener("hashchange", () => {
    if (fromHash()) selectTab(fromHash());
  });
  document
    .querySelector(".tartufo .text-link")
    ?.addEventListener("click", () => selectTab("speciali"));
}

const visit = document.getElementById("visite");
if (visit && "IntersectionObserver" in window) {
  new IntersectionObserver(
    (entries) => {
      document.body.classList.toggle("at-contact", entries[0].isIntersecting);
    },
    { rootMargin: "0px 0px -10% 0px" },
  ).observe(visit);
}
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-conversion]");
  if (!link) return;
  const action = link.dataset.conversion;
  const payload = {
    event: "contato_pizzaria",
    acao: action,
    destino: link.href.split("?")[0],
  };
  (window.dataLayer = window.dataLayer || []).push(payload);
  if (typeof window.fbq === "function")
    window.fbq("trackCustom", "ContatoPizzaria", { acao: action });
});
if (!reduced.matches && "IntersectionObserver" in window) {
  const animateNumber = (el) => {
    const original = el.textContent,
      end = Number(original),
      zeroType = original === "00";
    const begin = performance.now();
    const frame = (now) => {
      const t = Math.min(1, (now - begin) / 700),
        value = Math.round(zeroType ? 10 * (1 - t) : end * (1 - (1 - t) ** 3));
      el.textContent =
        t === 1
          ? original
          : zeroType
            ? String(value).padStart(2, "0")
            : String(value);
      if (t < 1 && !reduced.matches) requestAnimationFrame(frame);
      else el.textContent = original;
    };
    requestAnimationFrame(frame);
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduced.matches) continue;
        if (target.hasAttribute("data-count")) animateNumber(target);
        else
          animate(
            target,
            {
              opacity: [0, 1],
              transform: ["translateY(18px)", "translateY(0px)"],
            },
            { duration: 0.68, ease: [0.2, 0.7, 0.2, 1] },
          );
      }
    },
    { threshold: 0.12 },
  );
  document
    .querySelectorAll("[data-reveal],[data-count]")
    .forEach((el) => observer.observe(el));
}
// Links relativos também funcionam ao abrir os HTML exportados diretamente.
if (location.protocol === "file:") {
  for (const link of document.querySelectorAll("a[href]")) {
    const raw = link.getAttribute("href");
    if (raw.startsWith("../#"))
      link.setAttribute("href", raw.replace("../#", "../index.html#"));
    if (raw === "./cardapio/")
      link.setAttribute("href", "./cardapio/index.html");
  }
}
