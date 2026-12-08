import { useEffect, useRef } from "react";
import { story } from "../data/portfolio";
import { gsap } from "../lib/gsap";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Story() {
  const rootRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".story-ghost",
        { yPercent: -8 },
        {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".story-timeline-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".story-timeline",
            start: "top 78%",
            end: "bottom 55%",
            scrub: 0.7,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="journey"
      data-section
      data-chapter="01"
      className="story section"
      ref={rootRef}
      aria-labelledby="story-title"
    >
      <span className="story-ghost" aria-hidden="true">
        01
      </span>

      <div className="container">
        <SectionHeading
          id="story-title"
          eyebrow={story.eyebrow}
          title={story.heading}
          accent={story.accent}
          className="story-heading"
        />

        <div className="story-layout">
          <div className="story-content">
            <Reveal>
              <p className="story-lede">
                <span className="story-lede-mark" aria-hidden="true" />
                {story.intro}
              </p>
            </Reveal>

            <div className="story-body">
              {story.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.04}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="story-quote-wrap" amount={0.35}>
              <blockquote className="story-quote">
                <span className="story-quote-mark" aria-hidden="true">
                  “
                </span>
                <p>{story.quote}</p>
              </blockquote>
            </Reveal>
          </div>

          <aside className="story-aside">
            <div className="story-facts">
              <div className="story-facts-head">
                <span className="micro-label">At a glance</span>
                <span className="story-fact-index">01</span>
              </div>
              <dl>
                {story.facts.map((fact) => (
                  <div key={fact.label} className="story-fact-row">
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="story-timeline-wrap">
              <div className="story-timeline-head">
                <span className="micro-label">The record so far</span>
                <span className="story-timeline-range">2023 — 2027</span>
              </div>
              <ol className="story-timeline">
                <span className="story-timeline-line" aria-hidden="true" />
                {story.timeline.map((item) => (
                  <li
                    key={item.year}
                    className={item.year === "2026" ? "is-now" : ""}
                  >
                    <span className="story-year">{item.year}</span>
                    <span className="story-dot" aria-hidden="true" />
                    <p>{item.label}</p>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>

      <div className="story-meta" aria-hidden="true">
        <div className="container story-meta-inner">
          <span>Chapter 01 / 09</span>
          <span>Parul University</span>
          <span>CGPA 8.25 / 10</span>
          <span>Expected 2027</span>
          <span>Vadodara, IN</span>
        </div>
      </div>
    </section>
  );
}
