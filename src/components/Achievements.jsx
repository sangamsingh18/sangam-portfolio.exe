import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { achievements } from "../data/portfolio";
import { gsap } from "../lib/gsap";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function formatValue(value, decimals) {
  return decimals
    ? Number(value).toFixed(decimals)
    : Math.round(value).toLocaleString("en-US");
}

export default function Achievements() {
  const rootRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".stat-number").forEach((element) => {
        const target = Number(element.dataset.value);
        const decimals = Number(element.dataset.decimals || 0);
        const counter = { value: 0 };

        gsap.to(counter, {
          value: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            element.textContent = formatValue(counter.value, decimals);
          },
        });
      });

      gsap.fromTo(
        ".achievements-ghost",
        { yPercent: -10 },
        {
          yPercent: 16,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="achievements"
      data-section
      data-chapter="06"
      className="achievements section"
      ref={rootRef}
      aria-labelledby="achievements-title"
    >
      <span className="achievements-ghost" aria-hidden="true">
        06
      </span>

      <div className="container">
        <SectionHeading
          id="achievements-title"
          eyebrow={achievements.eyebrow}
          title={achievements.heading}
          accent="engineering process."
          intro={achievements.intro}
        />

        <div className="stats-grid">
          {achievements.stats.map((stat, index) => {
            const decimals = String(stat.value).includes(".") ? 2 : 0;
            return (
              <Reveal className="stat-cell" key={stat.label} delay={index * 0.04}>
                <div className="stat-cell-top">
                  <span className="stat-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="stat-note">{stat.note}</span>
                </div>
                <p className="stat-value">
                  <span className="sr-only">
                    {formatValue(stat.value, decimals)}
                    {stat.suffix}
                  </span>
                  <span
                    className="stat-number"
                    data-value={stat.value}
                    data-decimals={decimals}
                    aria-hidden="true"
                  >
                    {reduced ? formatValue(stat.value, decimals) : "0"}
                  </span>
                  <span className="stat-suffix" aria-hidden="true">
                    {stat.suffix}
                  </span>
                </p>
                <p className="stat-label">{stat.label}</p>
              </Reveal>
            );
          })}
        </div>

        <div className="achievements-body">
          <Reveal className="achievements-statement" amount={0.4}>
            <span className="achievement-quote-mark" aria-hidden="true">
              “
            </span>
            <p>{achievements.statement}</p>
          </Reveal>

          <div className="achievement-links">
            {achievements.links.map((link, index) => (
              <Reveal key={link.label} delay={index * 0.04}>
                <a
                  href={link.href}
                  className="achievement-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="achievement-link-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="achievement-link-body">
                    <strong>{link.label}</strong>
                    <span>{link.copy}</span>
                  </span>
                  <ArrowUpRight
                    className="achievement-link-arrow"
                    size={17}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="achievements-marquee" aria-hidden="true">
        <div className="achievements-marquee-track">
          {[0, 1].map((copy) => (
            <div className="achievements-marquee-group" key={copy}>
              <span>800+ problems solved</span>
              <i />
              <span>1800+ peak contest rating</span>
              <i />
              <span>30 public repositories</span>
              <i />
              <span>Continuous learning</span>
              <i />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
