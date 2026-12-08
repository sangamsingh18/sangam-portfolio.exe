import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Download, Mail, X } from "lucide-react";
import { chapters, navigation, profile, socials } from "../data/portfolio";
import { lockScroll, scrollToTarget, unlockScroll } from "../lib/scroll";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

const menuVariants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.65, ease: [0.77, 0, 0.175, 1] },
  },
  exit: {
    clipPath: "inset(100% 0 0 0)",
    transition: { duration: 0.5, ease: [0.77, 0, 0.175, 1], delay: 0.1 },
  },
};

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.055, delayChildren: 0.22 },
  },
};

const itemVariants = {
  hidden: { y: 42, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Navigation({ activeChapter }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const closeRef = useRef(null);
  const menuRef = useRef(null);
  const scrollTimer = useRef(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.2,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previousActive = document.activeElement;
    document.body.classList.add("menu-open");
    lockScroll();
    closeRef.current?.focus();
    window.setTimeout(() => closeRef.current?.focus(), 80);

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = menuRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("menu-open");
      unlockScroll();
      (previousActive instanceof HTMLElement ? previousActive : toggleRef.current)?.focus();
    };
  }, [open]);

  useEffect(
    () => () => {
      if (scrollTimer.current) window.clearTimeout(scrollTimer.current);
    },
    []
  );

  const handleMenuNavigate = (event, href) => {
    event.preventDefault();
    setOpen(false);
    if (scrollTimer.current) window.clearTimeout(scrollTimer.current);
    scrollTimer.current = window.setTimeout(() => scrollToTarget(href), 380);
  };

  const handleDesktopNavigate = (event, href) => {
    event.preventDefault();
    scrollToTarget(href);
  };

  const navEntries = navigation.map((item) => {
    const chapter = chapters.find((entry) => entry.id === item.navId);
    return { ...item, chapter };
  });

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""}`.trim()}>
        <div className="nav-inner">
          <div className="nav-brand">
            <a
              className="brand"
              href="#home"
              aria-label="SS — Sangam Singh, back to top"
              onClick={(event) => handleDesktopNavigate(event, "#home")}
            >
              <span className="brand-mark">SS</span>
              <span className="brand-dot" aria-hidden="true" />
            </a>
            <span className="nav-rule" aria-hidden="true" />
            <div className="nav-chapter" aria-hidden="true">
              <span className="nav-chapter-key">CH</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeChapter.id}
                  className="nav-chapter-value"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <span>{activeChapter.index}</span> / {activeChapter.label}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <nav className="nav-links" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeChapter.navId === item.navId ? "is-active" : ""}
                onClick={(event) => handleDesktopNavigate(event, item.href)}
                aria-current={activeChapter.navId === item.navId ? "page" : undefined}
              >
                {item.label}
                {activeChapter.navId === item.navId ? (
                  <motion.span
                    className="nav-active-line"
                    layoutId="nav-active-line"
                    transition={{ type: "spring", stiffness: 350, damping: 32 }}
                  />
                ) : null}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              className="nav-resume"
              href={profile.resume}
              download
              aria-label="Download Sangam Singh's résumé"
            >
              <span>Résumé</span>
              <Download size={13} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className={`nav-toggle ${open ? "is-open" : ""}`.trim()}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <motion.div
          className="nav-progress"
          style={{ scaleX: reduced ? scrollYProgress : smoothProgress }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="mobile-menu-grid" aria-hidden="true" />

            <div className="mobile-menu-top">
              <span className="mobile-brand">
                <span className="brand-mark">SS</span>
                <span className="mobile-brand-name">Sangam Singh</span>
              </span>
              <button
                ref={closeRef}
                type="button"
                className="mobile-close"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <span>Close</span>
                <X size={20} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <motion.nav
              className="mobile-nav"
              aria-label="Mobile navigation"
              variants={listVariants}
              initial="hidden"
              animate="visible"
            >
              {navEntries.map((item) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  variants={itemVariants}
                  className={activeChapter.navId === item.navId ? "is-active" : ""}
                  onClick={(event) => handleMenuNavigate(event, item.href)}
                >
                  <span className="mobile-nav-index">
                    {item.chapter?.index ?? "00"}
                  </span>
                  <span className="mobile-nav-label">{item.label}</span>
                  <span className="mobile-nav-sub">{item.chapter?.label}</span>
                  <ArrowUpRight
                    className="mobile-nav-arrow"
                    size={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </motion.a>
              ))}
            </motion.nav>

            <motion.div
              className="mobile-menu-foot"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58, duration: 0.55 }}
            >
              <div className="mobile-menu-contact">
                <a href={`mailto:${profile.email}`}>
                  <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
                  {profile.email}
                </a>
                <div className="mobile-socials">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
              <a className="mobile-resume" href={profile.resume} download>
                Download résumé
                <Download size={16} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <p className="mobile-chapter-now">
                Currently reading — CH {activeChapter.index} / {activeChapter.label}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
