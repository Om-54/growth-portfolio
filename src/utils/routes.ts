export type PortfolioRoute = 'home' | 'linkedin';

/**
 * Returns Vite's configured base URL guaranteed to start and end with '/'.
 * In dev this is '/'; in GitHub Pages production builds this is '/growth-portfolio/'.
 */
export function getBaseUrl(): string {
  const raw = import.meta.env.BASE_URL || '/';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

/**
 * Resolves static assets placed inside `public/` cleanly across dev and GitHub Pages subpaths.
 */
export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return `${getBaseUrl()}${clean}`;
}

/**
 * Normalizes a browser pathname relative to the Vite base path and maps to supported SPA routes.
 */
export function resolveRoute(pathname: string = window.location.pathname): PortfolioRoute {
  const base = getBaseUrl();
  let rel = pathname;

  if (base !== '/' && rel.startsWith(base)) {
    rel = rel.slice(base.length);
  } else if (base !== '/' && rel === base.slice(0, -1)) {
    rel = '';
  }

  rel = rel.replace(/^\/+/, '').replace(/\/+$/, '').replace(/index\.html$/, '').replace(/\/+$/, '');

  if (rel === 'case-studies/linkedin-user-growth') {
    return 'linkedin';
  }
  return 'home';
}

export function routeHref(route: PortfolioRoute, hash?: string): string {
  const base = getBaseUrl();
  const pathPart = route === 'linkedin' ? `${base}case-studies/linkedin-user-growth/` : base;
  if (!hash) return pathPart;
  const normalizedHash = hash.startsWith('#') ? hash : `#${hash}`;
  return `${pathPart}${normalizedHash}`;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => { finished: Promise<void> };
};

export function navigateToRoute(
  route: PortfolioRoute,
  options?: { hash?: string; reducedMotion?: boolean },
): void {
  const targetUrl = routeHref(route, options?.hash);
  const recruiterActive =
    typeof document !== 'undefined' &&
    document.documentElement.getAttribute('data-recruiter-mode') === 'true';
  const prefersReduced =
    Boolean(options?.reducedMotion) ||
    (typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  const commit = () => {
    window.history.pushState({ route }, '', targetUrl);
    window.dispatchEvent(new PopStateEvent('popstate'));

    const scrollBehavior: ScrollBehavior = prefersReduced || recruiterActive ? 'auto' : 'smooth';
    if (options?.hash) {
      const id = options.hash.replace(/^#/, '');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const vtDoc = typeof document !== 'undefined' ? (document as ViewTransitionDocument) : undefined;
  if (vtDoc?.startViewTransition && !prefersReduced && !recruiterActive) {
    try {
      vtDoc.startViewTransition(() => {
        commit();
      });
      return;
    } catch {
      // Fallback cleanly to instant pushState navigation
    }
  }

  commit();
}
