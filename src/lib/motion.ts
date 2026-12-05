export const motionTokens = {
  duration: {
    instant: 0,
    fast: 0.14,
    base: 0.24,
    slow: 0.38,
    deliberate: 0.72,
  },
  easing: {
    editorialCss: "cubic-bezier(0.22, 1, 0.36, 1)",
    exitCss: "cubic-bezier(0.4, 0, 1, 1)",
    gsapOut: "power3.out",
    gsapInOut: "power2.inOut",
  },
  stagger: {
    tight: 0.04,
    list: 0.07,
  },
} as const;

export const SCROLL_RESTORE_KEY = "kasani_portfolio_scroll_y";

export function savePortfolioScrollPosition(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(SCROLL_RESTORE_KEY, String(window.scrollY));
  } catch {
    // Ignore storage quota / private mode restrictions
  }
}

export function consumePortfolioScrollPosition(): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(SCROLL_RESTORE_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(SCROLL_RESTORE_KEY);
    const val = Number(raw);
    return Number.isFinite(val) && val >= 0 ? val : null;
  } catch {
    return null;
  }
}

export function navigateWithViewTransition(
  push: (href: string) => void,
  href: string
): void {
  if (typeof document === "undefined") {
    push(href);
    return;
  }
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => void;
  };
  if (!prefersReduced && typeof doc.startViewTransition === "function") {
    doc.startViewTransition(() => {
      push(href);
    });
  } else {
    push(href);
  }
}
