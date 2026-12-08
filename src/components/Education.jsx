import { education } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section
      id="education"
      data-section
      data-chapter="07"
      className="education section"
      aria-labelledby="education-title"
    >
      <div className="container">
        <SectionHeading
          id="education-title"
          eyebrow={education.eyebrow}
          title={education.heading}
          accent="engineering journey."
          intro={education.intro}
        />

        <div className="education-layout">
          <Reveal className="degree-card" amount={0.25}>
            <div className="degree-top">
              <span className="micro-label">Education</span>
              <span className="degree-period">{education.degree.period}</span>
            </div>

            <div className="degree-main">
              <div className="degree-copy">
                <span className="degree-kicker">Vadodara, Gujarat</span>
                <h3>{education.degree.institution}</h3>
                <p className="degree-title">
                  {education.degree.degree}
                  <span>{education.degree.field}</span>
                </p>
              </div>

              <div
                className="degree-cgpa"
                style={{
                  "--cgpa-progress": `${(Number(education.degree.cgpa) / Number(education.degree.cgpaMax)) * 100
                    }%`,
                }}
                aria-label="CGPA 8.25 out of 10"
              >
                <span className="degree-cgpa-ring" aria-hidden="true">
                  <span />
                </span>
                <strong>{education.degree.cgpa}</strong>
                <small>CGPA / {education.degree.cgpaMax}</small>
              </div>
            </div>

            <div className="degree-meta">
              <div>
                <span>Graduating</span>
                <strong>{education.degree.expected}</strong>
              </div>
              <div>
                <span>Level</span>
                <strong>Undergraduate</strong>
              </div>
              <div>
                <span>Focus</span>
                <strong>Computer Science</strong>
              </div>
            </div>

            <div className="degree-coursework">
              <span className="micro-label">Relevant coursework</span>
              <ul>
                {education.degree.coursework.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </div>

            <span className="degree-watermark" aria-hidden="true">
              PU
            </span>
          </Reveal>

          <div className="certifications">
            <div className="certifications-head">
              <span className="micro-label">Certifications</span>
              <span>04 completed / 2024</span>
            </div>

            {education.certifications.map((certification, index) => (
              <Reveal key={certification.title} delay={index * 0.04} amount={0.4}>
                <article className="cert-row">
                  <span className="cert-index">{certification.index}</span>
                  <div className="cert-body">
                    <h3>{certification.title}</h3>
                    <p>{certification.description}</p>
                  </div>
                  <div className="cert-meta">
                    <span>{certification.issuer}</span>
                    <span>{certification.year}</span>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal className="cert-note">
              <p>
                Each certificate represents a completed program: coursework,
                assessments, and a verified record of completion.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
