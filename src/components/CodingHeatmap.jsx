import { useMemo } from "react";
import { dayKey } from "../lib/codingProfilesApi";

const DAY_MS = 24 * 60 * 60 * 1000;

function parseDay(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function toLevel(count, max) {
  if (count <= 0 || max <= 0) return 0;
  return Math.max(1, Math.min(4, Math.ceil((count / max) * 4)));
}

/**
 * Builds a GitHub-style week grid (Sunday-first columns) ending today.
 * `days` is a Map<yyyy-mm-dd, count> and/or falls back to level data
 * when entries are objects { date, count, level }.
 */
function buildWeeks(days, weeks = 53) {
  const byDay = new Map();
  let max = 0;

  const ingest = (key, count, level) => {
    if (!key) return;
    const c = Number(count) || 0;
    byDay.set(key, { count: c, level });
    if (c > max) max = c;
  };

  if (days instanceof Map) {
    days.forEach((count, key) => ingest(key, count, undefined));
  } else if (Array.isArray(days)) {
    days.forEach(({ date, count, level }) => ingest(date, count, level));
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  /* Sunday of the current week, then step back (weeks - 1) weeks. */
  const endSunday = new Date(today.getTime() - today.getDay() * DAY_MS);
  const startSunday = new Date(
    endSunday.getTime() - (weeks - 1) * 7 * DAY_MS
  );

  const columns = [];
  for (let w = 0; w < weeks; w += 1) {
    const weekStart = new Date(startSunday.getTime() + w * 7 * DAY_MS);
    const cells = [];
    for (let d = 0; d < 7; d += 1) {
      const date = new Date(weekStart.getTime() + d * DAY_MS);
      const key = dayKey(date);
      const entry = byDay.get(key);
      const count = entry?.count ?? 0;
      cells.push({
        key,
        date,
        future: date > today,
        count,
        level: entry?.level ?? toLevel(count, max),
      });
    }
    columns.push({ start: weekStart, cells });
  }

  /* Month label at the first column whose month differs from the previous. */
  const monthLabels = columns.map((col, index) => {
    const month = col.start.getMonth();
    const prevMonth = index > 0 ? columns[index - 1].start.getMonth() : null;
    return month !== prevMonth
      ? col.start.toLocaleDateString([], { month: "short" })
      : "";
  });

  return { columns, monthLabels };
}

export default function CodingHeatmap({
  days,
  unit = "contributions",
  label,
  weeks = 53,
}) {
  const { columns, monthLabels } = useMemo(
    () => buildWeeks(days, weeks),
    [days, weeks]
  );
  const total = useMemo(() => {
    let sum = 0;
    if (days instanceof Map) days.forEach((c) => (sum += Number(c) || 0));
    else if (Array.isArray(days))
      days.forEach((d) => (sum += Number(d.count) || 0));
    return sum;
  }, [days]);

  return (
    <div className="cod-heatmap-wrap">
      <div className="cod-heatmap-scroll">
        <div
          className="cod-heatmap"
          style={{ "--cod-weeks": columns.length }}
          role="img"
          aria-label={`${label}: ${total} ${unit} in the last year`}
        >
          <div className="cod-heatmap-months" aria-hidden="true">
            {monthLabels.map((text, index) => (
              <span key={index}>{text}</span>
            ))}
          </div>

          <div className="cod-heatmap-weeks" aria-hidden="true">
            {columns.map((week) => (
              <div className="cod-heatmap-week" key={week.start.toISOString()}>
                {week.cells.map((cell) => {
                  const tip = cell.future
                    ? ""
                    : `${cell.count} ${unit} · ${cell.date.toLocaleDateString(
                        [],
                        { month: "short", day: "numeric", year: "numeric" }
                      )}`;
                  return (
                    <span
                      key={cell.key}
                      className={`cod-heatmap-cell${
                        cell.future ? " is-future" : ""
                      }`}
                      data-level={cell.level}
                      data-tip={tip || undefined}
                      title={tip || undefined}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="cod-heatmap-legend" aria-hidden="true">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span
            key={level}
            className="cod-heatmap-cell is-legend"
            data-level={level}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
