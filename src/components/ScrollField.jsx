import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

/**
 * Fixed, non-interactive ambient layer:
 * - a 1px cyan scroll-progress hairline under the nav
 * - two ultra-soft cyan dust fields drifting with scroll (parallax),
 *   kept at very low opacity so the tech-noir theme stays intact.
 * Respects prefers-reduced-motion (renders nothing animated).
 */
export default function ScrollField() {
  const reduced = usePrefersReducedMotion();
  const progressRef = useRef(null);
  const dustRef = useRef(null);
  const dust2Ref = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: "max",
            scrub: 0.3,
          },
        });
      }

      if (dustRef.current) {
        gsap.fromTo(
          dustRef.current,
          { yPercent: -4 },
          {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              start: 0,
              end: "max",
              scrub: 1.2,
            },
          }
        );
      }

      if (dust2Ref.current) {
        gsap.fromTo(
          dust2Ref.current,
          { yPercent: 6 },
          {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              start: 0,
              end: "max",
              scrub: 1.6,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [reduced]);

  if (reduced) return null;

  return (
    <div className="scroll-field" aria-hidden="true">
      <span className="scroll-progress" ref={progressRef} />
      <span className="scroll-dust scroll-dust--a" ref={dustRef} />
      <span className="scroll-dust scroll-dust--b" ref={dust2Ref} />
    </div>
  );
}
