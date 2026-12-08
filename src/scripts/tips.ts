// One tooltip for every chart mark carrying data-tip-value / data-tip-label.
// Hover and keyboard focus show the same thing. Text is set with textContent only.

const tip = document.createElement("div");
tip.className = "viz-tip";
tip.setAttribute("role", "tooltip");
tip.hidden = true;
const v = document.createElement("strong");
const l = document.createElement("span");
tip.append(v, l);
document.body.appendChild(tip);

function show(el: Element, x?: number, y?: number) {
  const value = el.getAttribute("data-tip-value");
  if (!value) return;
  v.textContent = value;
  l.textContent = el.getAttribute("data-tip-label") || "";
  tip.hidden = false;
  const r = el.getBoundingClientRect();
  const px = x ?? r.left + r.width / 2;
  const py = y ?? r.top;
  const tw = tip.offsetWidth;
  const left = Math.min(window.innerWidth - tw - 8, Math.max(8, px - tw / 2));
  const top = py - tip.offsetHeight - 12;
  tip.style.left = `${left}px`;
  tip.style.top = `${top < 8 ? py + 20 : top}px`;
  el.classList.add("is-hot");
}
function hide(el?: Element | null) {
  tip.hidden = true;
  el?.classList.remove("is-hot");
}

document.addEventListener("pointerover", (e) => {
  const el = (e.target as Element).closest("[data-tip-value]");
  if (el) show(el, e.clientX, e.clientY);
});
document.addEventListener("pointermove", (e) => {
  const el = (e.target as Element).closest("[data-tip-value]");
  if (el) show(el, e.clientX, e.clientY);
});
document.addEventListener("pointerout", (e) => {
  const el = (e.target as Element).closest("[data-tip-value]");
  if (el) hide(el);
});
document.addEventListener("focusin", (e) => {
  const el = (e.target as Element).closest("[data-tip-value]");
  if (el) show(el);
});
document.addEventListener("focusout", (e) => hide((e.target as Element).closest("[data-tip-value]")));
window.addEventListener("scroll", () => (tip.hidden = true), { passive: true });
