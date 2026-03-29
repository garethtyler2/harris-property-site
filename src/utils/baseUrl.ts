/** GitHub project Pages needs every app URL prefixed with `base` from astro.config. */

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL;
  if (path === "/" || path === "") return base;
  const p = path.replace(/^\//, "");
  return `${base}${p}`;
}

/** `Astro.url.pathname` includes `/repo-name/`; normalize to app paths like `/option-2`. */
export function stripBaseFromPathname(pathname: string): string {
  const base = import.meta.env.BASE_URL;
  if (base === "/") return pathname;
  if (!pathname.startsWith(base)) return pathname;
  const rest = pathname.slice(base.length);
  if (!rest || rest === "/") return "/";
  const withSlash = rest.startsWith("/") ? rest : `/${rest}`;
  return withSlash.replace(/\/$/, "") || "/";
}
