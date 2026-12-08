import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

export default function Loader({ onComplete, reducedMotion }) {
  const rootRef = useRef(null);
  const countRef = useRef(null);
  const barRef = useRef(null);
  const progressRef = useRef({ value: 0 });
  const completedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) return undefined;

    document.body.classList.add("is-loading");
    const root = rootRef.current;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      gsap.set(countRef.current, { textContent: "000" });
      gsap.set(barRef.current, { scaleX: 0 });

      timeline
        .from(".loader-meta, .loader-foot", {
          autoAlpha: 0,
          y: 14,
          duration: 0.55,
          stagger: 0.08,
        })
        .from(
          ".loader-name-inner",
          {
            yPercent: 118,
            opacity: 0,
            filter: "blur(18px)",
            duration: 1.5,
            stagger: 0.12,
            ease: "expo.out",
          },
          "-=0.25"
        )
        .from(
          ".loader-role, .loader-orbit",
          { autoAlpha: 0, duration: 0.7, stagger: 0.08 },
          "-=0.55"
        )
        .to(
          progressRef.current,
          {
            value: 100,
            duration: 1.25,
            ease: "power2.inOut",
            snap: { value: 1 },
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = String(
                  Math.round(progressRef.current.value)
                ).padStart(3, "0");
              }
            },
          },
          0.2
        )
        .to(
          barRef.current,
          { scaleX: 1, duration: 1.25, ease: "power2.inOut" },
          0.2
        )
        .to(".loader-center", { y: -14, duration: 0.5, ease: "power2.in" }, "-=0.15")
        .call(() => {
          if (completedRef.current) return;
          completedRef.current = true;
          document.body.classList.remove("is-loading");
          onComplete?.();
        })
        .to(
          root,
          {
            yPercent: -100,
            duration: 0.85,
            ease: "expo.inOut",
          },
          "+=0.08"
        )
        .set(root, { display: "none" });
    }, root);

    return () => {
      ctx.revert();
      document.body.classList.remove("is-loading");
    };
  }, [onComplete, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className="loader" ref={rootRef} role="status" aria-live="polite">
      <div className="loader-grid" aria-hidden="true" />
      <div className="loader-top">
        <div className="loader-meta">
          <span className="loader-meta-mark">SS</span>
          <span>Portfolio / 2026</span>
        </div>
        <div className="loader-meta loader-meta--right">
          <span>Vadodara, India</span>
          <span className="loader-status">
            <i aria-hidden="true" /> Available for work
          </span>
        </div>
      </div>

      <div className="loader-orbit" aria-hidden="true">
        <span />
        <span />
      </div>

      <div className="loader-center">
        <p className="loader-name">
          <span className="loader-name-line">
            <span className="loader-name-inner">Sangam</span>
          </span>
          <span className="loader-name-line loader-name-line--outline">
            <span className="loader-name-inner">Singh</span>
          </span>
        </p>
        <p className="loader-role">Full Stack Developer · AI / ML Engineer</p>
      </div>

      <div className="loader-foot">
        <div className="loader-progress">
          <div className="loader-track">
            <span ref={barRef} />
          </div>
          <span className="loader-caption">Opening the story</span>
        </div>
        <div className="loader-count" ref={countRef} aria-hidden="true">
          000
        </div>
      </div>
    </div>
  );
}
