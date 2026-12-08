import { motion } from "framer-motion";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

function tokenize(title, accent) {
  if (!accent || !title.includes(accent)) {
    return title.split(" ").map((word) => ({ word, accent: false }));
  }

  const accentStart = title.indexOf(accent);
  const accentEnd = accentStart + accent.length;
  let cursor = 0;

  return title.split(" ").map((word) => {
    const start = title.indexOf(word, cursor);
    const end = start + word.length;
    cursor = end;
    const isAccent = start < accentEnd && end > accentStart;
    return { word, accent: isAccent };
  });
}

export default function SectionHeading({
  eyebrow,
  title,
  accent = "",
  intro,
  className = "",
  children,
  id,
}) {
  const reduced = usePrefersReducedMotion();
  const words = tokenize(title, accent);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.035, delayChildren: 0.05 } },
  };

  const child = {
    hidden: { y: "115%", rotate: 1.5 },
    visible: {
      y: "0%",
      rotate: 0,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <header className={`section-heading ${className}`.trim()}>
      {eyebrow ? (
        <motion.p
          className="eyebrow"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow-mark" aria-hidden="true" />
          {eyebrow}
        </motion.p>
      ) : null}

      <motion.h2
        id={id}
        className="section-title"
        variants={container}
        initial={reduced ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        aria-label={title}
      >
        {words.map(({ word, accent: isAccent }, index) => (
          <span key={`${word}-${index}`}>
            <span className="word-mask" aria-hidden="true">
              <motion.span
                className={isAccent ? "word serif" : "word"}
                variants={reduced ? undefined : child}
              >
                {word}
              </motion.span>
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </motion.h2>

      {intro ? (
        <motion.p
          className="section-intro"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {intro}
        </motion.p>
      ) : null}

      {children}
    </header>
  );
}
