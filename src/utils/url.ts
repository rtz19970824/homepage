/**
 * Prefixes an internal path with Astro's configured BASE_URL,
 * handling both root ("/") and project subpath ("/homepage") deployments.
 */
export function withBase(path: string): string {
  if (!path) return normalizeBase();
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const base = normalizeBase();
  const cleanPath = path.replace(/^\/+/, '');

  if (!cleanPath) {
    return base;
  }

  return base === '/' ? `/${cleanPath}` : `${base}${cleanPath}`;
}

export function normalizeBase(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (raw === '/' || raw === '') return '/';
  const trimmed = raw.replace(/^\/+|\/+$/g, '');
  return `/${trimmed}/`;
}

export function stripBase(pathname: string): string {
  const base = normalizeBase();
  let stripped = pathname;
  if (base !== '/' && stripped.startsWith(base)) {
    stripped = stripped.slice(base.length - 1);
  } else if (base !== '/' && stripped === base.slice(0, -1)) {
    stripped = '/';
  }
  if (!stripped.startsWith('/')) {
    stripped = `/${stripped}`;
  }
  return stripped.length > 1 ? stripped.replace(/\/+$/, '') : '/';
}

export function isActivePath(currentPathname: string, targetPath: string): boolean {
  const current = stripBase(currentPathname);
  const target = targetPath.length > 1 ? targetPath.replace(/\/+$/, '') : '/';
  if (target === '/') {
    return current === '/';
  }
  return current === target || current.startsWith(`${target}/`);
}
