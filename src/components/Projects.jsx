import { useEffect, useRef } from "react";
import { ArrowUpRight, GitFork } from "lucide-react";
import { projects } from "../data/portfolio";
import { gsap } from "../lib/gsap";
import { scrollToTarget } from "../lib/scroll";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectVisual from "./ProjectVisuals";
import MagneticButton from "./MagneticButton";

const toolLogos = {
  React: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#61DAFB" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L1.43 15.29a2 2 0 0 0 1.72 2.38h8.58l1.42 14.13a2 2 0 0 0 2 1.37 2 2 0 0 0 2-1.37l1.42-14.13h8.58a2 2 0 0 0 1.72-2.38z"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
  },
  "Node.js": {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8CC84B" stroke-width="2" stroke-linecap="round"><path d="M19.5 15.42A9.13 9.13 0 0 1 18 2H6a9 9 0 0 1-1.09-5.9 5.5 5.5 0 0 0 2.31 3.42 5.5 5.5 0 0 0 4.24-3.07 11.93 11.93 0 0 1 7.12 2.14z"/><path d="M9.9 5.06A9.13 9.13 0 0 1 11 2h6a9 9 0 0 1 1.09 5.9 5.5 5.5 0 0 0-2.31 3.42 5.5 5.5 0 0 0-4.24-3.07A11.93 11.93 0 0 1 9.9 5.06z"/></svg>',
  },
  Python: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3776AB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v3.5"/><path d="M14 2h5a2 2 0 0 1 2 2v7"/><path d="M19 14C19 21 16 21 13 18l-5-3L5 18l6 5L5 22l5-3c3 3 9 3 12 0l5 3z"/></svg>',
  },
  JavaScript: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F7DF1E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  },
  MongoDB: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#47A248" stroke-width="2" stroke-linecap="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  },
  FastAPI: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#009688" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><line x1="8" y1="15" x2="8" y2="3"/><line x1="16" y1="15" x2="16" y2="3"/></svg>',
  },
  Docker: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2496ED" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  },
  Git: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F05032" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="5" cy="5" r="3"/><path d="M5 10h14"/></svg>',
  },
  Express: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h12a2 2 0 0 1 2 2v2"/><path d="M8 8a4 4 0 0 0 4 4v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-4a4 4 0 0 0-4-4V8a2 2 0 0 1-2-2H4a2 2 0 0 1-2-2v-4"/></svg>',
  },
  Redis: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC382D" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="10" y1="10" x2="10" y2="18"/><line x1="14" y1="10" x2="14" y2="18"/></svg>',
  },
  Tailwind: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38B2AC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="12" y1="8" x2="12" y2="16"/></svg>',
  },
  SQL: {
    svg: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C78919" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 13h-2-3-4-1-7-1-2-3-2-2-3-4-3-9 2-2 3-2zm-7 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/><circle cx="9" cy="21" r="1"/></svg>',
  },
};

function ProjectLinks({ project, compact = false }) {
  return (
    <div className={`project-links ${compact ? "project-links--compact" : ""}`.trim()}>
      {project.links.map((link) => (
        <a
          key={link.href}
          className="project-link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.type === "github" ? (
            <GitFork size={14} strokeWidth={1.7} aria-hidden="true" />
          ) : (
            <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
          )}
          {link.label}
        </a>
      ))}
    </div>
  );
}

function ProjectCase({ project }) {
  return (
    <article
      id={`project-${project.id}`}
      className="project-case"
      style={{
        "--project-accent": project.accent,
        "--project-accent-rgb": project.accentRgb,
      }}
    >
      <span className="project-ghost" aria-hidden="true">
        {project.index}
      </span>

      <header className="container project-header">
        <div className="project-header-top">
          <p className="case-label">
            <span className="case-dot" aria-hidden="true" />
            Case {project.index} / 03
          </p>
          <p className="project-year">{project.year}</p>
        </div>

        <div className="project-name-row">
          <h3 className="project-name">
            {project.highlight && project.shortName.endsWith(project.highlight) ? (
              <>
                <span className="project-name-lead">
                  {project.shortName.slice(0, -project.highlight.length)}
                </span>
                <span className="project-name-highlight">{project.highlight}</span>
              </>
            ) : (
              project.shortName
            )}
            {project.suffix ? (
              <>
                {" "}
                <em>{project.suffix}</em>
              </>
            ) : null}
            <span className="project-name-dot" aria-hidden="true">.</span>
          </h3>
          <p className="project-kicker">{project.kicker}</p>
        </div>

        <div className="project-header-bottom">
          <p className="project-tagline">{project.tagline}</p>
          <ProjectLinks project={project} />
        </div>
      </header>

      <div className="container project-main">
        <div className="project-visual-column">
          <div className="project-visual-sticky">
            <div className="project-visual-motion">
              <div className="project-visual-glow" aria-hidden="true" />
              <div className="project-visual" data-cursor="interactive">
                <ProjectVisual type={project.visual} />
              </div>
            </div>
            <p className="project-visual-caption">
              <span aria-hidden="true" />
              {project.visualNote}
            </p>
          </div>
        </div>

        <div className="project-copy">
          <Reveal className="project-summary-block">
            <p className="project-summary">{project.summary}</p>
          </Reveal>

          <Reveal className="case-block">
            <div className="case-block-head">
              <span>01</span>
              <h4>The problem</h4>
            </div>
            <p>{project.problem}</p>
          </Reveal>

          <Reveal className="case-block">
            <div className="case-block-head">
              <span>02</span>
              <h4>The solution</h4>
            </div>
            <p>{project.solution}</p>
          </Reveal>

          <Reveal className="case-block case-block--challenges">
            <div className="case-block-head">
              <span>03</span>
              <h4>Engineering challenges</h4>
            </div>
            <ol className="challenge-list">
              {project.challenges.map((challenge, index) => (
                <li key={challenge}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{challenge}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>

      <div className="container project-dossier">
        {project.architecture?.nodes?.length ? (
          <Reveal className="project-architecture">
            <div className="dossier-head">
              <span className="micro-label">System architecture</span>
              <span>{project.architecture.label}</span>
            </div>
            <ol className="architecture-flow">
              {project.architecture.nodes.map((node, index) => (
                <li key={node.label}>
                  <span className="architecture-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="architecture-node">
                    <strong>{node.label}</strong>
                    <span>{node.meta}</span>
                  </div>
                  <span className="architecture-connector" aria-hidden="true" />
                </li>
              ))}
            </ol>
          </Reveal>
        ) : null}

        <Reveal className="project-outcomes">
          <div className="dossier-head">
            <span className="micro-label">Measured outcomes</span>
            <span>{project.year}</span>
          </div>
          <dl className="outcomes-grid">
            {project.outcomes.map((outcome, index) => (
              <div key={outcome.label ?? `${outcome.value}-${index}`}>
                <dt>{outcome.value}</dt>
                <dd>{outcome.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="project-stack-row">
          <div>
            <span className="micro-label">Built with</span>
            <ul className="project-stack">
              {project.stack.map((tool, i) => {
                const logo = toolLogos[tool] || {};
                return (
                  <li key={tool} className="project-stack-item">
                    {logo.svg ? (
                      <span className="project-stack-logo" aria-hidden="true">{logo.svg}</span>
                    ) : (
                      <span className="project-stack-dot" aria-hidden="true" />
                    )}
                    {tool}
                  </li>
                );
              })}
            </ul>
          </div>
          <ProjectLinks project={project} compact />
        </Reveal>
      </div>
    </article>
  );
}

export default function Projects() {
  const rootRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".project-case").forEach((projectElement) => {
        const visual = projectElement.querySelector(".project-visual-motion");
        const ghost = projectElement.querySelector(".project-ghost");

        if (visual) {
          gsap.fromTo(
            visual,
            { y: 28 },
            {
              y: -28,
              ease: "none",
              scrollTrigger: {
                trigger: projectElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );
        }

        if (ghost) {
          gsap.fromTo(
            ghost,
            { yPercent: -12 },
            {
              yPercent: 18,
              ease: "none",
              scrollTrigger: {
                trigger: projectElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        /* Card depth — subtle rise + settle as the case enters view.
           fromTo (no FOUC flash), opacity/transform only, once-only. */
        gsap.fromTo(
          projectElement,
          { y: 44, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: projectElement,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="work"
      data-section
      data-chapter="03"
      className="projects section"
      ref={rootRef}
      aria-labelledby="projects-title"
    >
      <div className="container projects-intro">
        <SectionHeading
          id="projects-title"
          eyebrow="Chapter 03 / The Builder"
          title="I don't just learn technology. I build with it."
          accent="build with it."
          intro="A selection of systems built end to end — data infrastructure, AI evaluation, and retrieval. Each one starts with a real constraint and ends with something that runs."
        />

        <div className="project-index-wrap">
          <div className="project-index-head">
            <span className="micro-label">Selected work</span>
            <span>2023 — 2026</span>
          </div>
          <div className="project-index">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.04} amount={0.5}>
                <a
                  href={`#project-${project.id}`}
                  className="project-index-row"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToTarget(`#project-${project.id}`, { offset: -20 });
                  }}
                >
                  <span className="project-index-number">{project.index}</span>
                  <span className="project-index-name">{project.name}</span>
                  <span className="project-index-type">{project.kicker}</span>
                  <span className="project-index-year">{project.year}</span>
                  <span className="project-index-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={1.6} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <ProjectCase key={project.id} project={project} />
        ))}
      </div>

      <div className="container github-explore-wrap">
        <a
          href="https://github.com/sangamsingh18"
          target="_blank"
          rel="noopener noreferrer"
          className="github-explore-btn"
        >
          <svg
            className="github-explore-icon"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          <span>Explore more on GitHub</span>
          <ArrowUpRight className="github-explore-arrow" size={18} strokeWidth={1.8} />
        </a>
      </div>
    </section>
  );
}
