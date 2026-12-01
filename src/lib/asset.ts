/**
 * Prefix public/ asset paths with Vite's configured BASE_URL so media loads
 * reliably both at root (/) and under GitHub Pages subpaths (/Portfolio_Tripathi/).
 */
export function asset(path: string): string {
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}
