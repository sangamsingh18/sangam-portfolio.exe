let lenisInstance = null;

export function registerLenis(instance) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToTarget(target, options = {}) {
  const element = typeof target === "string" ? document.querySelector(target) : target;

  if (!element) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(element, {
      offset: options.offset ?? 0,
      duration: options.duration ?? 1.15,
    });
    return;
  }

  element.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

export function scrollToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.3 });
    return;
  }

  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export function lockScroll() {
  lenisInstance?.stop();
}

export function unlockScroll() {
  lenisInstance?.start();
}
