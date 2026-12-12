import "./tips";
// Small, dependency-free behaviours shared by every page.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── reveal on scroll ─────────────────────────────────────────── */
function setupReveal() {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (reduceMotion || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  els.forEach((el) => io.observe(el));
  // never leave content hidden if something goes wrong
  setTimeout(() => els.forEach((el) => el.classList.add("is-in")), 4000);
}

/* ── toast ─────────────────────────────────────────────────────── */
let toastTimer = 0;
export function toast(message: string) {
  const el = document.querySelector<HTMLElement>("[data-toast]");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("is-on"), 2200);
}

/* ── copy to clipboard ─────────────────────────────────────────── */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

function setupCopy() {
  document.addEventListener("click", async (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-copy]");
    if (!btn) return;
    e.preventDefault();
    const ok = await copyText(btn.dataset.copy || "");
    toast(ok ? `Copied ${btn.dataset.copy}` : "Couldn't copy. Select it manually.");
    btn.classList.add("is-copied");
    setTimeout(() => btn.classList.remove("is-copied"), 1600);
  });
}

/* ── pointer spotlight on cards ────────────────────────────────── */
function setupSpotlight() {
  if (reduceMotion || !window.matchMedia("(hover: hover)").matches) return;
  document.addEventListener(
    "pointermove",
    (e) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>("[data-spotlight]");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    },
    { passive: true },
  );
}

/* ── theme ─────────────────────────────────────────────────────── */
export function currentTheme(): "light" | "dark" {
  const set = document.documentElement.dataset.theme;
  if (set === "light" || set === "dark") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function toggleTheme() {
  const next = currentTheme() === "dark" ? "light" : "dark";
  const apply = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode */
    }
    window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  };
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !reduceMotion) doc.startViewTransition(apply);
  else apply();
}

function setupThemeButtons() {
  document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((b) => {
    const sync = () => b.setAttribute("aria-pressed", String(currentTheme() === "dark"));
    sync();
    b.addEventListener("click", () => {
      toggleTheme();
      sync();
    });
    window.addEventListener("themechange", sync);
  });
}

/* ── nav: shadow once scrolled, active section ────────────────── */
function setupNav() {
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[data-section]"));
  const sections = links
    .map((a) => document.getElementById(a.dataset.section || ""))
    .filter((s): s is HTMLElement => !!s);
  if (!sections.length || !("IntersectionObserver" in window)) return;
  const mark = (id: string | null) => links.forEach((a) => a.toggleAttribute("aria-current", a.dataset.section === id));
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) mark(e.target.id);
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => io.observe(s));
  // back above the first section (the hero), however we got there: nothing is current.
  // The observer only fires on a change, so a jump to the top would otherwise keep the last mark.
  const first = sections[0];
  const clearAboveFirst = () => {
    if (first.getBoundingClientRect().top > window.innerHeight * 0.5) mark(null);
  };
  window.addEventListener("scroll", clearAboveFirst, { passive: true });
  clearAboveFirst();
}

setupReveal();
setupCopy();
setupSpotlight();
setupThemeButtons();
setupNav();
