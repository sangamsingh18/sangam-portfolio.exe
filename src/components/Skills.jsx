import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function SkillLogo({ name }) {
  const key = name.toLowerCase();

  if (key.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3c-3 0-4.5 1.3-4.5 3.5V9h4.5v1.5H6.5C4.5 10.5 3 12 3 14.5S4.5 18.5 6.5 18.5H8V16c0-2 1.5-3.5 3.5-3.5h5c1.7 0 3-1.3 3-3V6.5C19.5 4.3 17 3 12 3z" />
        <circle cx="10" cy="6.2" r="0.8" fill="currentColor" />
      </svg>
    );
  }
  if (key.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (key.includes("node")) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
        <polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7" />
        <path d="M9.5 14.5V9.5l5 5V9.5" />
      </svg>
    );
  }
  if (key.includes("next")) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 15V9l7 8M15 9v4" />
      </svg>
    );
  }
  if (key.includes("mongo")) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3c3.5 3.5 5 7 5 10.5 0 3-2 5.5-5 7.5-3-2-5-4.5-5-7.5C7 10 8.5 6.5 12 3z" />
        <path d="M12 8v13" />
      </svg>
    );
  }
  if (key.includes("sql") || key.includes("postgres") || key.includes("supabase") || key.includes("chroma")) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
        <ellipse cx="12" cy="6" rx="7.5" ry="3" />
        <path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
        <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
      </svg>
    );
  }
  if (key.includes("git")) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="6" cy="6" r="2.2" />
        <circle cx="18" cy="8" r="2.2" />
        <circle cx="6" cy="18" r="2.2" />
        <path d="M6 8.2v7.6M8.2 6h4.5c2.5 0 5.3 0 5.3 2" />
      </svg>
    );
  }
  if (key.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="4" y="10" width="3" height="3" />
        <rect x="8" y="10" width="3" height="3" />
        <rect x="12" y="10" width="3" height="3" />
        <rect x="8" y="6" width="3" height="3" />
        <path d="M2 14h18c0 3.5-3 6-8.5 6S2 17.5 2 14z" />
      </svg>
    );
  }
  if (key.includes("tensor") || key.includes("pytorch") || key.includes("scikit") || key.includes("lang") || key.includes("llm") || key.includes("rag")) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="5" r="2" />
        <circle cx="5" cy="18" r="2" />
        <circle cx="19" cy="18" r="2" />
        <path d="M12 7v5M12 12l-5.5 4.5M12 12l5.5 4.5" />
      </svg>
    );
  }

  const abbr = name
    .replace(/[^a-zA-Z0-9+]/g, " ")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.02em" }}>
      {abbr || "SK"}
    </span>
  );
}
import { skills } from "../data/portfolio";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  const categories = skills?.categories || [];
  const [activeId, setActiveId] = useState(categories[0]?.id);
  const tabRefs = useRef([]);
  const reduced = usePrefersReducedMotion();

  // Safely find the active category by id
  const activeIndex =
    categories.findIndex((cat) => cat?.id === activeId) ?? -1;
  // Safely get the active category object, fallback to first category
  const active =
    activeIndex >= 0 ? categories[activeIndex] : categories[0] || {};

  const totalTools = useMemo(
    () =>
      categories.reduce((total, cat) => total + (cat?.tools?.length || 0), 0),
    []
  );

  const handleKeyDown = (event) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;

    event.preventDefault();
    let nextIndex = activeIndex;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (activeIndex + 1) % (categories.length || 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex =
        (activeIndex - 1 + (categories.length || 1)) % (categories.length || 1);
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = (categories.length || 1) - 1;
    }

    setActiveId(categories[nextIndex]?.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="skills"
      data-section
      data-chapter="05"
      className="skills section"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <div className="skills-head">
          <SectionHeading
            id="skills-title"
            eyebrow={skills?.eyebrow}
            title={skills?.heading}
            accent="ideas."
            intro={skills?.intro}
          />
          <div className="skills-ledger" aria-hidden="true">
            <div>
              <strong>{String(categories.length).padStart(2, "0")}</strong>
              <span>disciplines</span>
            </div>
            <div>
              <strong>{totalTools}</strong>
              <span>tools</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>still learning</span>
            </div>
          </div>
        </div>

        <div className="skills-layout">
          <div
            className="skills-index"
            role="tablist"
            aria-label="Technical skill categories"
            aria-orientation="vertical"
            onKeyDown={handleKeyDown}
          >
            {categories.map((category, index) => {
              const Icon = category?.icon || ArrowUpRight;
              const isActive = category?.id === activeId;
              return (
                <button
                  key={category?.id || `${index}`}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`skill-tab-${category?.id || `${index}`}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="skill-panel"
                  tabIndex={isActive ? 0 : -1}
                  className={isActive ? "is-active" : ""}
                  onClick={() => setActiveId(category?.id)}
                >
                  <span className="skill-index-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="skill-index-label">
                    {category?.label || "Unnamed"}
                  </span>
                  <span className="skill-index-icon">
                    <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="skill-index-arrow"
                    size={14}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div
            className="skills-panel"
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`skill-tab-${active?.id || 'skill-panel'}`}
            tabIndex={0}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active?.id || 'skill-panel'}
                className="skill-panel-inner"
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="skill-panel-head">
                  <span className="skill-panel-icon">
                    <ArrowUpRight
                      size={22}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <span className="micro-label">
                      Discipline {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                    <h3>{active?.label || "Skills"}</h3>
                  </div>
                  <span className="skill-panel-count">
                    {String(active?.tools?.length || 0).padStart(2, "0")} tools
                  </span>
                </div>

                <p className="skill-panel-description">
                  {active?.description || "No description available"}
                </p>

                <ul className="skill-tools">
                  {active?.tools?.map((tool, index) => (
                    <motion.li
                      key={`${active?.id || 'skill'} - ${tool}`}
                      initial={reduced ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.04 + index * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <span className="skill-tool-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="skill-tool-logo" aria-hidden="true">
                        <SkillLogo name={tool} />
                      </span>
                      <span className="skill-tool-name">{tool}</span>
                      <span className="skill-tool-rule" aria-hidden="true" />
                    </motion.li>
                  ))}
                </ul>

                <div className="skill-panel-foot">
                  <span className="micro-label">In practice</span>
                  <p>{active?.note || "No description available"}</p>
                </div>

                <span className="skill-watermark" aria-hidden="true">
                  {active?.label || "Skills"}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}