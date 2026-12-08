import { useRef } from "react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import { profile, socials } from "../data/portfolio";
import { scrollToTarget } from "../lib/scroll";
import MagneticButton from "./MagneticButton";
import OrbitalCanvas from "./OrbitalCanvas";

const titleLines = ["SANGAM", "SINGH"];

export default function Hero({ ready }) {
  const rootRef = useRef(null);

  return (
    <section
      id="home"
      data-section
      data-chapter="00"
      className="hero"
      ref={rootRef}
      aria-labelledby="hero-title"
    >
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-halo" />
        <div className="hero-orbital">
          <OrbitalCanvas />
        </div>
        <figure className={`hero-portrait${ready ? " hero-portrait-in" : ""}`}>
          <span className="hero-portrait-frame">
            <img
              src="/sangam-portrait.jpeg"
              alt="Portrait of Sangam Singh, Software Developer & AI Engineer"
              width={1254}
              height={1254}
              decoding="async"
              fetchPriority="high"
            />
            <span className="hero-portrait-stars" aria-hidden="true" />
          </span>
          <span className="hero-portrait-ring" />
        </figure>
        <div className="hero-grid" />
      </div>

      <div className="container hero-inner">
        <div className="hero-top">
          <p className={`eyebrow hero-eyebrow ${ready ? "hero-eyebrow-in" : ""}`}>
            <span className="hero-status" role="status" aria-label="Available for opportunities">
              <span className="hero-status-dot" aria-hidden="true" />
              Available for opportunities
            </span>
          </p>
          <p className={`hero-edition ${ready ? "hero-edition-in" : ""}`}>Portfolio — 2026 edition</p>
        </div>

        <div className="hero-title-wrap">
          <h1 id="hero-title" className="hero-title" aria-label="Sangam Singh">
            {titleLines.map((line, lineIndex) => (
              <span
                className={`hero-line ${
                  lineIndex === titleLines.length - 1 ? "hero-line--outline" : ""
                }${ready ? " hero-line-in" : ""}`}
                aria-hidden="true"
                key={line}
              >
                <span
                  className="hero-line-inner"
                  style={ready ? { animationDelay: `${0.35 + lineIndex * 0.18}s` } : undefined}
                >
                  {line.split("").map((character, index) => (
                    <span className="char" key={`${character}-${index}`}>
                      {character}
                    </span>
                  ))}
                  {lineIndex === titleLines.length - 1 ? (
                    <span className="hero-title-dot">.</span>
                  ) : null}
                </span>
              </span>
            ))}
          </h1>

          <div className="hero-signature" aria-hidden="true">
            <span className="hero-signature-line" />
            <span>2023 — 2027</span>
          </div>
        </div>

        <div className="hero-rule" aria-hidden="true" />

        <div className="hero-bottom">
          <div className="hero-lead">
            <p className="hero-headline">
              <span className={`hero-headline-line${ready ? " hero-headline-line-in" : ""}`}>
                <span>Turning ideas into</span>
              </span>
              <span className={`hero-headline-line${ready ? " hero-headline-line-in" : ""}`}>
                <span>
                  <em>intelligent</em> experiences.
                </span>
              </span>
            </p>

            <p className="hero-role">{profile.role}</p>

            <div className={`hero-ctas${ready ? " hero-ctas-in" : ""}`}>
              <MagneticButton href="#work" variant="solid">
                Explore the work
              </MagneticButton>
              <MagneticButton
                href={profile.resume}
                variant="ghost"
                download
                arrow={false}
                icon={<Download size={15} strokeWidth={1.7} aria-hidden="true" />}
              >
                Download résumé
              </MagneticButton>
            </div>
          </div>

          <div className="hero-aside">
            <div className="hero-facts">
              <div className="hero-fact">
                <span className="hero-fact-label">Now</span>
                <p>
                  Full Stack Developer Intern
                  <span>Ricoz Innovation</span>
                </p>
              </div>
              <div className="hero-fact">
                <span className="hero-fact-label">Study</span>
                <p>
                  B.Tech, Computer Science
                  <span>Parul University · 2027</span>
                </p>
              </div>
            </div>

            <div className="hero-socials" aria-label="Social profiles">
              {socials.slice(0, 3).map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                  <ArrowUpRight size={11} strokeWidth={1.8} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={`hero-scroll-row${ready ? " hero-scroll-row-in" : ""}`}>
          <a
            href="#journey"
            className="hero-scroll"
            onClick={(event) => {
              event.preventDefault();
              scrollToTarget("#journey");
            }}
          >
            <span className="hero-scroll-icon" aria-hidden="true">
              <ArrowDown size={13} strokeWidth={1.6} />
            </span>
            <span>Scroll to begin the story</span>
          </a>
          <p className="hero-coords">22.3072° N / 73.1812° E</p>
        </div>
      </div>
    </section>
  );
}
