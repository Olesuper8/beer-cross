/** Prefix a site path with Astro `base` (e.g. `/beer-cross/` on GitHub Pages). */
export function path(to = "/"): string {
  const base = import.meta.env.BASE_URL;
  if (!to || to === "/") return base;
  return `${base}${to.replace(/^\//, "")}`;
}
