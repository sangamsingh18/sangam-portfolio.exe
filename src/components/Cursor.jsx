import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

export default function Cursor() {
  const reduced = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const smokeLayerRef = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;

    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return undefined;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const dot = dotRef.current;
    const ring = ringRef.current;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, autoAlpha: 0 });

    const ringX = gsap.quickTo(ring, "x", { duration: 0.38, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.38, ease: "power3.out" });

    let visible = false;
    let lastSmoke = 0;

    const spawnSmoke = (x, y) => {
      const layer = smokeLayerRef.current;
      if (!layer) return;
      const now = performance.now();
      if (now - lastSmoke < 10) return;
      lastSmoke = now;

      const puff = document.createElement("span");
      puff.className = "cursor-smoke";
      const size = 28 + Math.random() * 26;
      puff.style.width = `${size}px`;
      puff.style.height = `${size}px`;
      puff.style.left = `${x}px`;
      puff.style.top = `${y}px`;
      layer.appendChild(puff);

      gsap.fromTo(
        puff,
        { xPercent: -50, yPercent: -50, scale: 0.7, opacity: 0.8 },
        {
          x: (Math.random() - 0.5) * 40,
          y: (Math.random() - 0.5) * 40 - 14,
          scale: 2.8,
          opacity: 0,
          duration: 0.95,
          ease: "power2.out",
          onComplete: () => puff.remove(),
        }
      );
    };

    const show = () => {
      if (visible) return;
      visible = true;
      gsap.to([dot, ring], { autoAlpha: 1, duration: 0.25, overwrite: true });
    };

    const hide = () => {
      visible = false;
      gsap.to([dot, ring], { autoAlpha: 0, duration: 0.25, overwrite: true });
    };

    const onMove = (event) => {
      show();
      gsap.set(dot, { x: event.clientX, y: event.clientY });
      ringX(event.clientX);
      ringY(event.clientY);
      spawnSmoke(event.clientX, event.clientY);

      const interactive = event.target.closest(
        "a, button, [role='button'], [data-cursor='interactive']"
      );
      const isText = event.target.closest("[data-cursor='text']");

      ring.classList.toggle("is-hovering", Boolean(interactive));
      ring.classList.toggle("is-text", Boolean(isText) && !interactive);
    };

    const onDown = () => ring.classList.add("is-pressed");
    const onUp = () => ring.classList.remove("is-pressed");
    const onLeave = () => hide();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      gsap.killTweensOf([dot, ring]);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div className={`cursor ${enabled ? "is-enabled" : ""}`.trim()} aria-hidden="true">
      <div className="cursor-smoke-layer" ref={smokeLayerRef} />
      <div className="cursor-ring" ref={ringRef}>
        <span className="cursor-ring-inner" />
      </div>
      <div className="cursor-dot" ref={dotRef} />
    </div>
  );
}
