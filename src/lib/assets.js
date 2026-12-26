// Vite's base is relative ('./') so the build works from any GitHub Pages path.
export function asset(path) {
  const clean = String(path).replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  return `${base}${clean}`;
}
