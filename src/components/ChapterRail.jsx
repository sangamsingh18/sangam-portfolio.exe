import { chapters } from "../data/portfolio";
import { scrollToTarget } from "../lib/scroll";

export default function ChapterRail({ activeId }) {
  return (
    <aside className="chapter-rail" aria-label="Chapter navigation">
      <span className="rail-caption">Chapters</span>
      <span className="rail-spine" aria-hidden="true" />
      <ul>
        {chapters.map((chapter) => {
          const active = chapter.id === activeId;
          return (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                className={active ? "is-active" : ""}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToTarget(`#${chapter.id}`);
                }}
                aria-label={`Chapter ${chapter.index}: ${chapter.label}`}
                aria-current={active ? "true" : undefined}
              >
                <span className="rail-label">{chapter.label}</span>
                <span className="rail-index">{chapter.index}</span>
                <span className="rail-tick" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
