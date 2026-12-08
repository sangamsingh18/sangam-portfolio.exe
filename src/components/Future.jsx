import { future } from "../data/portfolio";
import Reveal from "./Reveal";

export default function Future() {
  return (
    <section
      id="future"
      data-section
      data-chapter="08"
      className="future"
      aria-labelledby="future-title"
    >
      <div className="future-atmosphere" aria-hidden="true">
        <span className="future-glow" />
        <span className="future-ring future-ring--one" />
        <span className="future-ring future-ring--two" />
        <span className="future-horizon" />
        <span className="future-star future-star--one" />
        <span className="future-star future-star--two" />
        <span className="future-star future-star--three" />
      </div>

      <div className="container future-inner">
        <div className="future-top">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            {future.eyebrow}
          </p>
          <p className="future-stamp">Open to what's next</p>
        </div>

        <div className="future-title-wrap">
          <Reveal>
            <h2 id="future-title" className="future-title">
              The journey is
              <br />
              <em>still being written.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="future-intro-wrap">
            <p className="future-intro">{future.intro}</p>
          </Reveal>
        </div>

        <div className="future-divider" aria-hidden="true">
          <span />
          <span>Directions</span>
          <span>08 / 09</span>
        </div>

        <div className="future-interests">
          {future.interests.map((interest, index) => (
            <Reveal key={interest.title} delay={(index % 2) * 0.05} amount={0.35}>
              <article className="future-interest">
                <span className="future-interest-index">{interest.index}</span>
                <h3>{interest.title}</h3>
                <p>{interest.copy}</p>
                <span className="future-interest-line" aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="future-closing" amount={0.5}>
          <span className="future-closing-mark" aria-hidden="true">
            ✳
          </span>
          <p>{future.closing}</p>
        </Reveal>
      </div>
    </section>
  );
}
