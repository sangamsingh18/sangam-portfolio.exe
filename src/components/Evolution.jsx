import { useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { evolution } from "../data/portfolio";
import { gsap } from "../lib/gsap";
import { getLenis, scrollToTarget } from "../lib/scroll";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import SectionHeading from "./SectionHeading";
import EvolutionVisual from "./EvolutionVisual";

export default function Evolution() {
  const rootRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeStage, setActiveStage] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !rootRef.current) return undefined;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const pin = pinRef.current;
      if (!track || !pin) return undefined;

      const getTravel = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getTravel(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${Math.max(getTravel(), 1)}`,
          pin: pin,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.round(self.progress * (evolution.stages.length - 1));
            setActiveStage((previous) => (previous === index ? previous : index));
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${0.025 + self.progress * 0.975})`;
            }
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger;

      return () => {
        scrollTriggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, [reduced]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    if (!media.matches) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const index = Number(visible.target.dataset.stageIndex);
          setActiveStage(Number.isFinite(index) ? index : 0);
        }
      },
      { rootMargin: "-32% 0px -48% 0px", threshold: [0, 0.2, 0.5, 0.8] }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const goToStage = (index) => {
    const scrollTrigger = scrollTriggerRef.current;

    if (scrollTrigger && window.innerWidth >= 1024) {
      const progress = index / (evolution.stages.length - 1);
      const target =
        scrollTrigger.start + progress * (scrollTrigger.end - scrollTrigger.start);
      const lenis = getLenis();

      if (lenis) {
        lenis.scrollTo(target + 1, { duration: 1 });
      } else {
        window.scrollTo({ top: target + 1, behavior: "smooth" });
      }
    } else {
      const card = cardRefs.current[index];
      if (card) scrollToTarget(card);
    }

    setActiveStage(index);
  };

  return (
    <section
      id="evolution"
      data-section
      data-chapter="02"
      className={`evolution ${reduced ? "evolution--static" : ""}`.trim()}
      ref={rootRef}
      aria-labelledby="evolution-title"
    >
      <div className="evolution-pin" ref={pinRef}>
        <div className="container evolution-head">
          <SectionHeading
            id="evolution-title"
            eyebrow={evolution.eyebrow}
            title={evolution.heading}
            accent="building intelligence."
            intro={evolution.intro}
            className="evolution-heading"
          />
        </div>

        <div className="evolution-viewport">
          <div className="evolution-track" ref={trackRef}>
            {evolution.stages.map((stage, index) => (
              <article
                key={stage.number}
                className={`evolution-card ${
                  index === activeStage ? "is-active" : ""
                }`.trim()}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                data-stage-index={index}
              >
                <div className="evolution-card-top">
                  <span className="evolution-card-index">{stage.number}</span>
                  <span className="evolution-card-kicker">{stage.kicker}</span>
                </div>

                <div className="evolution-card-visual">
                  <EvolutionVisual type={stage.visual} />
                </div>

                <div className="evolution-card-copy">
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                  <ul className="evolution-tags" aria-label="Related technologies">
                    {stage.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
            <span className="evolution-track-tail" aria-hidden="true" />
          </div>
        </div>

        <div className="container evolution-foot">
          <div className="evolution-progress" aria-hidden="true">
            <span ref={progressRef} />
          </div>
          <div className="evolution-controls">
            <p className="evolution-instruction">
              <MoveHorizontal size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>{reduced ? "Six stages, one direction" : "Scroll to move through the stack"}</span>
            </p>

            <div
              className="evolution-steps"
              role="group"
              aria-label="Jump to an evolution stage"
            >
              {evolution.stages.map((stage, index) => (
                <button
                  key={stage.number}
                  type="button"
                  className={index === activeStage ? "is-active" : ""}
                  onClick={() => goToStage(index)}
                  aria-label={`Go to stage ${stage.number}: ${stage.title}`}
                  aria-current={index === activeStage ? "step" : undefined}
                >
                  {stage.number}
                </button>
              ))}
            </div>

            <p className="evolution-counter" aria-live="polite">
              <span>{String(activeStage + 1).padStart(2, "0")}</span>
              <span>/ 06</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
