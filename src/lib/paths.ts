/** Prefix a site path with Astro `base` (e.g. `/beer-cross/` on GitHub Pages). */
export function path(to = "/"): string {
  const raw = import.meta.env.BASE_URL || "/";
  const base = raw.endsWith("/") ? raw : `${raw}/`;
  if (!to || to === "/") return base;
  return `${base}${to.replace(/^\//, "")}`;
}
