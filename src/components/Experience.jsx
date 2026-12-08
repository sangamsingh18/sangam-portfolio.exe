import { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { experience } from "../data/portfolio";
import { gsap } from "../lib/gsap";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  const rootRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".experience-spine",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".experience-list",
            start: "top 75%",
            end: "bottom 60%",
            scrub: 0.8,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="experience"
      data-section
      data-chapter="04"
      className="experience section"
      ref={rootRef}
      aria-labelledby="experience-title"
    >
      <div className="container">
        <SectionHeading
          id="experience-title"
          eyebrow={experience.eyebrow}
          title={experience.heading}
          accent="real-world experience."
          intro={experience.intro}
        />

        <div className="experience-list">
          <span className="experience-spine" aria-hidden="true" />

          {experience.roles.map((role) => (
            <article
              className={`experience-item ${role.current ? "is-current" : ""}`.trim()}
              key={role.company}
            >
              <span className="experience-node" aria-hidden="true">
                <span />
              </span>

              <Reveal className="experience-side">
                <span className="experience-index">{role.index}</span>
                <p className="experience-period">{role.period}</p>
                <p className="experience-location">
                  <MapPin size={11} strokeWidth={1.6} aria-hidden="true" />
                  {role.location}
                </p>
                {role.current ? <span className="experience-now">Now</span> : null}
              </Reveal>

              <div className="experience-content">
                <Reveal>
                  <div className="experience-heading">
                    <p className="experience-company">
                      {role.company}
                      <span>{role.legalName}</span>
                    </p>
                    <h3>{role.role}</h3>
                  </div>
                </Reveal>

                <Reveal delay={0.06}>
                  <p className="experience-summary">{role.summary}</p>
                </Reveal>

                <Reveal delay={0.1}>
                  <ul className="experience-bullets">
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.14}>
                  <ul className="experience-tags" aria-label="Technologies used">
                    {role.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
