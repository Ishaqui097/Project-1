import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const RouterContext = createContext({
  pathname: '/',
  hash: '',
  search: '',
  navigate: () => {},
});

let activeScrollFrame = null;

function cancelActiveScroll() {
  if (activeScrollFrame !== null) {
    window.cancelAnimationFrame(activeScrollFrame);
    activeScrollFrame = null;
  }
}

function smoothScrollToY(targetY, duration = 560) {
  cancelActiveScroll();

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    window.scrollTo(0, targetY);
    return;
  }

  const startY = window.scrollY || document.documentElement.scrollTop;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) {
    window.scrollTo(0, targetY);
    return;
  }

  const startTime = performance.now();
  const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

  const cleanupListeners = () => {
    window.removeEventListener('wheel', stopOnUserInput, { passive: true });
    window.removeEventListener('touchstart', stopOnUserInput, { passive: true });
  };

  function stopOnUserInput() {
    cancelActiveScroll();
    cleanupListeners();
  }

  window.addEventListener('wheel', stopOnUserInput, { passive: true });
  window.addEventListener('touchstart', stopOnUserInput, { passive: true });

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeOutQuart(progress);
    window.scrollTo(0, Math.round(startY + distance * eased));

    if (progress < 1) {
      activeScrollFrame = window.requestAnimationFrame(step);
    } else {
      activeScrollFrame = null;
      cleanupListeners();
    }
  };

  activeScrollFrame = window.requestAnimationFrame(step);
}

function scrollToHashElement(hash, instant = false) {
  if (!hash || hash === '#top') {
    if (instant) {
      cancelActiveScroll();
      window.scrollTo(0, 0);
    } else {
      smoothScrollToY(0, 520);
    }
    return true;
  }

  const targetId = hash.replace(/^#/, '');
  const el = document.getElementById(targetId);
  if (!el) return false;

  const headerOffset = 76;
  const rect = el.getBoundingClientRect();
  const targetY = Math.max(
    0,
    rect.top + (window.scrollY || document.documentElement.scrollTop) - headerOffset
  );

  if (instant) {
    cancelActiveScroll();
    window.scrollTo(0, targetY);
  } else {
    smoothScrollToY(targetY, 580);
  }
  return true;
}

export function RouterProvider({ children }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: window.location.pathname || '/',
    hash: window.location.hash || '',
    search: window.location.search || '',
  }));
  const pendingHashRef = useRef('');

  useEffect(() => {
    const handlePopState = () => {
      cancelActiveScroll();
      const nextPath = window.location.pathname || '/';
      const nextHash = window.location.hash || '';
      const nextSearch = window.location.search || '';
      pendingHashRef.current = nextHash;
      if (!nextHash || nextHash === '#top') {
        window.scrollTo(0, 0);
      }
      setLocationState({ pathname: nextPath, hash: nextHash, search: nextSearch });
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      cancelActiveScroll();
    };
  }, []);

  // Scroll to target hash after a cross-route render commits (including lazy routes).
  useEffect(() => {
    const hash = pendingHashRef.current;
    if (!hash || hash === '#top') return undefined;

    if (scrollToHashElement(hash, false)) {
      pendingHashRef.current = '';
      return undefined;
    }

    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (scrollToHashElement(hash, false) || attempts >= 20) {
        pendingHashRef.current = '';
        window.clearInterval(timer);
      }
    }, 40);

    return () => window.clearInterval(timer);
  }, [locationState]);

  const navigate = useCallback((to) => {
    if (!to) return;
    if (to.startsWith('mailto:') || to.startsWith('tel:') || to.startsWith('http')) {
      window.location.href = to;
      return;
    }

    const url = new URL(to, window.location.origin);
    const nextPath = url.pathname || '/';
    const nextHash = url.hash || '';
    const nextSearch = url.search || '';
    const samePath = nextPath === window.location.pathname;

    if (samePath) {
      if (nextHash !== window.location.hash || nextSearch !== window.location.search) {
        window.history.pushState({}, '', `${nextPath}${nextSearch}${nextHash}`);
        setLocationState((prev) => ({ ...prev, hash: nextHash, search: nextSearch }));
      }
      scrollToHashElement(nextHash, false);
      return;
    }

    // Cross-route navigation: cancel any in-flight scroll, reset to top immediately,
    // and let the new route render cleanly at y=0 without showing previous-page scroll.
    cancelActiveScroll();
    pendingHashRef.current = nextHash;
    window.history.pushState({}, '', `${nextPath}${nextSearch}${nextHash}`);
    window.scrollTo(0, 0);
    setLocationState({ pathname: nextPath, hash: nextHash, search: nextSearch });
  }, []);

  return (
    <RouterContext.Provider value={{ ...locationState, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function SpaLink({ href, onClick, children, ...rest }) {
  const { navigate } = useRouter();

  function handleClick(event) {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    if (
      href &&
      !href.startsWith('mailto:') &&
      !href.startsWith('tel:') &&
      !href.startsWith('http')
    ) {
      event.preventDefault();
      navigate(href);
    }
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
