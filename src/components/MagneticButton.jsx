import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import { scrollToTarget } from "../lib/scroll";

export default function MagneticButton({
  children,
  href,
  variant = "solid",
  className = "",
  external = false,
  download = false,
  arrow = true,
  icon = null,
  onClick,
  ariaLabel,
  type = "button",
}) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 16, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 180, damping: 16, mass: 0.3 });

  const handleMove = (event) => {
    if (reduced || event.pointerType === "touch" || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    x.set((event.clientX - (bounds.left + bounds.width / 2)) * 0.2);
    y.set((event.clientY - (bounds.top + bounds.height / 2)) * 0.2);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (event) => {
    if (href?.startsWith("#")) {
      event.preventDefault();
      scrollToTarget(href);
    }
    onClick?.(event);
  };

  const classes = `btn btn--${variant} ${className}`.trim();
  const content = (
    <>
      <span className="btn-label">{children}</span>
      {icon ? <span className="btn-icon">{icon}</span> : null}
      {arrow ? (
        <span className="btn-icon btn-icon--arrow" aria-hidden="true">
          <ArrowUpRight size={15} strokeWidth={1.8} />
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        className={classes}
        style={reduced ? undefined : { x: springX, y: springY }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onClick={handleClick}
        aria-label={ariaLabel}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        download={download || undefined}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      className={classes}
      style={reduced ? undefined : { x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={handleClick}
      aria-label={ariaLabel}
    >
      {content}
    </motion.button>
  );
}
