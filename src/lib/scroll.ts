export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  // Move focus for keyboard and screen reader users without causing a jump.
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.style.outline = "none";
  el.focus({ preventScroll: true });
}
