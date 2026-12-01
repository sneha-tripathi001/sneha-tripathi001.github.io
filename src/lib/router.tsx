import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from 'react';
import { routes } from '../data/profile';
import { getLenis } from './scroll';

const normalize = (value: string) => {
  const clean = value.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
};

const routeFor = (path: string) => routes.find((r) => r.path === path) ?? routes[0];

type RouterValue = {
  path: string;
  route: (typeof routes)[number];
  navigate: (to: string, options?: { replace?: boolean }) => void;
};

const RouterContext = createContext<RouterValue>({
  path: '/',
  route: routes[0],
  navigate: () => {},
});

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(() =>
    typeof window === 'undefined' ? '/' : normalize(window.location.pathname),
  );

  useEffect(() => {
    const onPop = () => setPath(normalize(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean }) => {
      const next = normalize(to);
      const hashAt = to.indexOf('#');
      const hash = hashAt >= 0 ? to.slice(hashAt) : '';
      const samePath = next === normalize(window.location.pathname) && next === path;

      if (samePath) {
        if (hash) {
          window.history.pushState({}, '', next + hash);
          const target = document.getElementById(hash.slice(1));
          const lenis = getLenis();
          if (target && lenis) lenis.scrollTo(target, { offset: -84, duration: 1.2 });
          else target?.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
        return;
      }

      if (options?.replace) window.history.replaceState({}, '', next + hash);
      else window.history.pushState({}, '', next + hash);

      // Start the next page at its top immediately, so the outgoing page never
      // leaves the incoming one parked halfway down.
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      setPath(next);
    },
    [path],
  );

  // Keep the document head in step with the current page.
  useEffect(() => {
    const meta = routeFor(path);
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        'description' in meta && meta.description
          ? meta.description
          : 'Sneha Tripathi — artist, performer and storyteller based in Basti, Uttar Pradesh.',
      );
    }
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [path]);

  const value = useMemo(
    () => ({ path, route: routeFor(path), navigate }),
    [path, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export function Link({ to, children, onClick, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  return (
    <a
      href={to}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (event.button !== 0) return;
        event.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
