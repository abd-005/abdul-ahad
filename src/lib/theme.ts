export type Theme = "dark" | "light";

/** Page background per theme (must match --paper in globals.css). The theme-switch cover paints this colour. */
export const THEME_BG: Record<Theme, string> = { dark: "#0e1116", light: "#f2efe8" };

export function applyTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
  window.dispatchEvent(new Event("themechange"));
}

/**
 * Ask <PageReveal> to cover the page in the new theme's colour (growing from x,y),
 * swap the theme underneath, then reveal it. With reduced motion the theme just switches.
 */
export function requestThemeSwitch(next: Theme, x: number, y: number) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyTheme(next);
    return;
  }
  window.dispatchEvent(new CustomEvent("themeswitch", { detail: { next, x, y } }));
}
