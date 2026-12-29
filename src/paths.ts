// Vite sets BASE_URL to '/' locally and '/dreamverse-website/' on GitHub Pages.
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Turn a root-relative path ('/events') into one that works under the deployed base. */
export function withBase(path: string) {
  return `${base}${path}`;
}

/** Current route without the deployed base or a trailing slash, e.g. '/events'. */
export function currentRoute() {
  const { pathname } = window.location;
  const underBase = pathname === base || pathname.startsWith(`${base}/`);
  const route = underBase ? pathname.slice(base.length) : pathname;
  return route.replace(/\/+$/, '') || '/';
}
