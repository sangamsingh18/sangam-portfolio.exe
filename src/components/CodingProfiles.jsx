import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Code2,
  Flame,
  GitBranch,
  RefreshCw,
  Star,
  Trophy,
} from "lucide-react";
import { ScrollTrigger } from "../lib/gsap";
import {
  CODOLIO_PROFILE_URL,
  GITHUB_PROFILE_URL,
  fetchAllCodingProfiles,
} from "../lib/codingProfilesApi";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import CodingHeatmap from "./CodingHeatmap";

const LANG_SHADES = [
  "rgba(103, 232, 255, 0.95)",
  "rgba(103, 232, 255, 0.72)",
  "rgba(103, 232, 255, 0.52)",
  "rgba(103, 232, 255, 0.36)",
  "rgba(103, 232, 255, 0.24)",
  "rgba(103, 232, 255, 0.14)",
];

function formatNumber(value) {
  return Number(value || 0).toLocaleString("en-US");
}

function formatWhen(timestamp) {
  if (!timestamp) return "";
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function relativeTime(iso) {
  if (!iso) return "";
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

function DistributionBar({ label, count, share, tone = 0 }) {
  return (
    <div className="cod-dist-row">
      <span className="cod-dist-label">{label}</span>
      <span className="cod-dist-track" aria-hidden="true">
        <span
          className="cod-dist-fill"
          style={{
            width: `${Math.max(share > 0 ? 2 : 0, share)}%`,
            "--cod-dist-opacity": LANG_SHADES[Math.min(tone, 5)],
          }}
        />
      </span>
      <span className="cod-dist-value">
        {formatNumber(count)}
        <em>{share ? `${share.toFixed(0)}%` : ""}</em>
      </span>
    </div>
  );
}

function PanelError({ message, onRetry }) {
  return (
    <div className="cod-error" role="alert">
      <p>{message || "This source could not be reached right now."}</p>
      <button type="button" className="cod-retry" onClick={onRetry}>
        <RefreshCw size={13} strokeWidth={1.8} aria-hidden="true" />
        Retry sync
      </button>
    </div>
  );
}

export default function CodingProfiles() {
  const rootRef = useRef(null);
  const abortRef = useRef(null);
  const [entry, setEntry] = useState(null);
  const [loading, setLoading] = useState(false);
  const startedRef = useRef(false);

  const load = useCallback(async (force = false) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    try {
      const result = await fetchAllCodingProfiles({
        signal: controller.signal,
        force,
      });
      if (controller.signal.aborted) return;
      setEntry(result);
      /* Content height changed — keep later ScrollTriggers honest. */
      window.setTimeout(() => ScrollTrigger.refresh(), 120);
    } catch {
      /* fetchAllCodingProfiles reports per-source errors; a throw here
         means the request was aborted on unmount/remount. */
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  /* Lazy-start: only hit the APIs when the section approaches the viewport. */
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !startedRef.current) {
          startedRef.current = true;
          load(false);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      abortRef.current?.abort();
    };
  }, [load]);

  const codolio = entry?.codolio ?? null;
  const github = entry?.github ?? {};
  const ghProfile = github.profile ?? null;
  const ghRepos = github.repos ?? null;
  const ghContributions = github.contributions ?? null;
  const errors = entry?.errors ?? {};
  const hasData = Boolean(codolio || ghProfile || ghRepos || ghContributions);

  const difficulty = codolio?.difficulty ?? { easy: 0, medium: 0, hard: 0, basic: 0, school: 0 };
  const difficultyTotal =
    difficulty.easy + difficulty.medium + difficulty.hard + difficulty.basic + difficulty.school;

  const statCards = [
    {
      icon: Code2,
      value: codolio ? formatNumber(codolio.totalSolved) : "—",
      label: "DSA problems solved",
      note: "LeetCode + GeeksforGeeks, via Codolio",
    },
    {
      icon: Flame,
      value: codolio ? `${formatNumber(codolio.maxStreak)}d` : "—",
      label: "Maximum streak",
      note: codolio ? `${formatNumber(codolio.activeDays)} active days` : "Codolio activity",
    },
    {
      icon: GitBranch,
      value: ghContributions ? formatNumber(ghContributions.total) : "—",
      label: "Contributions",
      note: "Public activity, last 12 months",
    },
    {
      icon: Star,
      value: ghRepos ? formatNumber(ghRepos.totalStars) : "—",
      label: "Repository stars",
      note: ghProfile
        ? `${formatNumber(ghProfile.publicRepos)} public repositories`
        : "Across public repositories",
    },
  ];

  return (
    <section
      id="coding-profiles"
      className="coding-profiles section"
      ref={rootRef}
      aria-labelledby="coding-profiles-title"
      aria-busy={loading}
    >
      <span className="coding-profiles-ghost" aria-hidden="true">
        06+
      </span>

      <div className="container">
        <SectionHeading
          id="coding-profiles-title"
          eyebrow="Live signals / Coding profiles"
          title="Consistency, measured live."
          accent="live."
          intro="The numbers below are pulled directly from Codolio and GitHub — problems solved, streaks, contributions, and the repositories behind them. Sync any time to refresh."
        />

        <div className="cod-toolbar">
          <p className="cod-live" aria-live="polite">
            <span className="cod-live-dot" aria-hidden="true" />
            {loading
              ? "Syncing live data…"
              : entry
                ? `Live · synced ${formatWhen(entry.fetchedAt)}`
                : "Live data loads as this section nears"}
          </p>
          <button
            type="button"
            className="cod-sync"
            onClick={() => load(true)}
            disabled={loading}
          >
            <RefreshCw
              size={14}
              strokeWidth={1.8}
              aria-hidden="true"
              className={loading ? "cod-spin" : ""}
            />
            {loading ? "Syncing" : "Sync now"}
          </button>
        </div>

        <div className="cod-stats">
          {statCards.map((card, index) => (
            <Reveal
              key={card.label}
              className="cod-stat"
              delay={index * 0.05}
            >
              <div className="cod-stat-top">
                <card.icon
                  size={15}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="cod-stat-icon"
                />
                <span className="cod-stat-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="cod-stat-value">{card.value}</p>
              <p className="cod-stat-label">{card.label}</p>
              <p className="cod-stat-note">{card.note}</p>
            </Reveal>
          ))}
        </div>

        <div className="cod-panels">
          {/* ---------------- Codolio ---------------- */}
          <Reveal className="cod-panel" amount={0.15}>
            <header className="cod-panel-head">
              <div>
                <p className="cod-panel-platform">Codolio</p>
                <a
                  className="cod-panel-handle"
                  href={CODOLIO_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @{codolio?.profileName ?? "sangam_singh_"}
                  <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
                </a>
              </div>
              <span className={`cod-status${codolio ? " is-live" : ""}`}>
                {codolio ? "Live" : loading ? "Syncing" : "Offline"}
              </span>
            </header>

            {codolio ? (
              <>
                <ul className="cod-meta">
                  {codolio.rating ? (
                    <li>
                      <Trophy size={13} strokeWidth={1.7} aria-hidden="true" />
                      LeetCode {formatNumber(codolio.rating)}
                      {codolio.maxRank ? ` · rank ${codolio.maxRank}` : ""}
                    </li>
                  ) : null}
                  <li>
                    <CalendarDays size={13} strokeWidth={1.7} aria-hidden="true" />
                    {formatNumber(codolio.activeDays)} active days
                  </li>
                  <li>
                    <Flame size={13} strokeWidth={1.7} aria-hidden="true" />
                    {formatNumber(codolio.maxStreak)}-day max streak
                  </li>
                </ul>

                <div className="cod-dist">
                  <p className="cod-subhead">Difficulty distribution</p>
                  <DistributionBar
                    label="Easy"
                    count={difficulty.easy}
                    share={difficultyTotal ? (difficulty.easy / difficultyTotal) * 100 : 0}
                    tone={3}
                  />
                  <DistributionBar
                    label="Medium"
                    count={difficulty.medium}
                    share={difficultyTotal ? (difficulty.medium / difficultyTotal) * 100 : 0}
                    tone={1}
                  />
                  <DistributionBar
                    label="Hard"
                    count={difficulty.hard}
                    share={difficultyTotal ? (difficulty.hard / difficultyTotal) * 100 : 0}
                    tone={0}
                  />
                  {difficulty.basic > 0 ? (
                    <DistributionBar
                      label="Basic"
                      count={difficulty.basic}
                      share={difficultyTotal ? (difficulty.basic / difficultyTotal) * 100 : 0}
                      tone={4}
                    />
                  ) : null}
                </div>

                <p className="cod-subhead">Submission activity</p>
                <CodingHeatmap
                  days={codolio.submissionsByDay}
                  unit="submissions"
                  label="Codolio submission activity"
                />

                {codolio.topTopics.length ? (
                  <div className="cod-topics">
                    <p className="cod-subhead">Strongest topics</p>
                    <div className="cod-topic-chips">
                      {codolio.topTopics.map((topic) => (
                        <span key={topic.name} className="cod-topic-chip">
                          {topic.name}
                          <em>{formatNumber(topic.count)}</em>
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </>
            ) : loading ? (
              <div className="cod-skeleton" aria-hidden="true"><span /><span /><span /></div>
            ) : (
              <PanelError message={errors.codolio} onRetry={() => load(true)} />
            )}
          </Reveal>

          {/* ---------------- GitHub ---------------- */}
          <Reveal className="cod-panel" amount={0.15} delay={0.08}>
            <header className="cod-panel-head">
              <div className="cod-panel-id">
                {ghProfile?.avatarUrl ? (
                  <img
                    className="cod-avatar"
                    src={ghProfile.avatarUrl}
                    alt={`GitHub profile avatar for ${ghProfile.name || ghProfile.login}`}
                    width="40"
                    height="40"
                    loading="lazy"
                  />
                ) : null}
                <div>
                  <p className="cod-panel-platform">GitHub</p>
                  <a
                    className="cod-panel-handle"
                    href={ghProfile?.profileUrl ?? GITHUB_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @{ghProfile?.login ?? "sangamsingh18"}
                    <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <span
                className={`cod-status${
                  ghProfile || ghRepos || ghContributions ? " is-live" : ""
                }`}
              >
                {ghProfile || ghRepos || ghContributions
                  ? "Live"
                  : loading
                    ? "Syncing"
                    : "Offline"}
              </span>
            </header>

            {ghProfile || ghRepos || ghContributions ? (
              <>
                {ghProfile ? (
                  <ul className="cod-meta">
                    <li>
                      <GitBranch size={13} strokeWidth={1.7} aria-hidden="true" />
                      {formatNumber(ghProfile.publicRepos)} repositories
                    </li>
                    <li>
                      <Star size={13} strokeWidth={1.7} aria-hidden="true" />
                      {formatNumber(ghRepos?.totalStars ?? 0)} stars ·{" "}
                      {formatNumber(ghRepos?.totalForks ?? 0)} forks
                    </li>
                    <li>
                      {formatNumber(ghProfile.followers)} followers ·{" "}
                      {formatNumber(ghProfile.following)} following
                    </li>
                  </ul>
                ) : null}

                {ghRepos?.languages?.length ? (
                  <div className="cod-dist">
                    <p className="cod-subhead">Languages by repository</p>
                    {ghRepos.languages.map((lang, index) => (
                      <DistributionBar
                        key={lang.name}
                        label={lang.name}
                        count={lang.count}
                        share={lang.percent}
                        tone={index}
                      />
                    ))}
                  </div>
                ) : null}

                <p className="cod-subhead">Contribution activity</p>
                {ghContributions ? (
                  <CodingHeatmap
                    days={ghContributions.days}
                    unit="contributions"
                    label="GitHub contribution activity"
                  />
                ) : (
                  <PanelError
                    message={errors.githubContributions}
                    onRetry={() => load(true)}
                  />
                )}
              </>
            ) : loading ? (
              <div className="cod-skeleton" aria-hidden="true"><span /><span /><span /></div>
            ) : (
              <PanelError
                message={errors.githubProfile || errors.githubRepos}
                onRetry={() => load(true)}
              />
            )}
          </Reveal>
        </div>

        {/* ---------------- Recent repositories ---------------- */}
        <Reveal amount={0.12}>
          <div className="cod-repos-head">
            <h3>Recent repositories</h3>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cod-repos-link"
            >
              View all on GitHub
              <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>

          {ghRepos?.repos?.length ? (
            <div className="cod-repo-grid">
              {ghRepos.repos.slice(0, 6).map((repo, index) => (
                <a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cod-repo-card"
                >
                  <span className="cod-repo-top">
                    <span className="cod-repo-name">{repo.name}</span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="cod-repo-arrow"
                    />
                  </span>
                  <span className="cod-repo-desc">
                    {repo.description || "No description provided."}
                  </span>
                  <span className="cod-repo-foot">
                    {repo.language ? (
                      <span className="cod-repo-lang">
                        <span
                          className="cod-lang-dot"
                          style={{
                            background: LANG_SHADES[Math.min(index, 5)],
                          }}
                          aria-hidden="true"
                        />
                        {repo.language}
                      </span>
                    ) : (
                      <span className="cod-repo-lang">—</span>
                    )}
                    <span className="cod-repo-metric">
                      <Star size={12} strokeWidth={1.8} aria-hidden="true" />
                      {formatNumber(repo.stars)}
                    </span>
                    <span className="cod-repo-metric">
                      <GitBranch size={12} strokeWidth={1.8} aria-hidden="true" />
                      {formatNumber(repo.forks)}
                    </span>
                    <span className="cod-repo-updated">
                      {relativeTime(repo.updatedAt)}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          ) : loading ? (
            <div className="cod-skeleton cod-skeleton-wide" aria-hidden="true">
              <span /><span /><span />
            </div>
          ) : (
            <PanelError
              message={errors.githubRepos || "Repositories could not be loaded."}
              onRetry={() => load(true)}
            />
          )}
        </Reveal>

        <p className="sr-only" aria-live="polite">
          {entry
            ? hasData
              ? "Coding profiles loaded."
              : "Coding profile data unavailable."
            : ""}
        </p>
      </div>
    </section>
  );
}
