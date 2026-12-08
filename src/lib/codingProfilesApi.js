/**
 * Coding Profiles API service — Codolio + GitHub.
 *
 * Addition-only module: nothing in the existing portfolio depends on this
 * file. All endpoints are public, unauthenticated, and CORS-enabled.
 * No secrets are involved; usernames can be overridden at build time via
 * VITE_CODOLIO_USER_KEY / VITE_GITHUB_USERNAME.
 */

const CODOLIO_USER_KEY =
  import.meta.env?.VITE_CODOLIO_USER_KEY || "sangam_singh_";
const GITHUB_USERNAME =
  import.meta.env?.VITE_GITHUB_USERNAME || "sangamsingh18";

/* Verified against the Codolio API response (`profileName: "sangam_singh_"`).
   Kept separate from the userKey, per spec. */
export const CODOLIO_PROFILE_URL = `https://codolio.com/profile/${CODOLIO_USER_KEY}`;
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

export const CODOLIO_API_URL = `https://api.codolio.com/profile?userKey=${encodeURIComponent(
  CODOLIO_USER_KEY
)}`;
export const GITHUB_PROFILE_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}`;
export const GITHUB_REPOS_API_URL = `${GITHUB_PROFILE_API_URL}/repos?sort=updated&direction=desc&per_page=100`;
/* Primary endpoint as specified; it is a third-party service and may be
   unavailable, so fetchGithubContributions falls back to a mirror. */
export const GITHUB_CONTRIBUTIONS_PRIMARY_URL = `https://github-contributions-api.deno.dev/${GITHUB_USERNAME}.json`;
const GITHUB_CONTRIBUTIONS_FALLBACK_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;

const CACHE_KEY = "coding-profiles-cache-v1";
const CACHE_TTL_MS = 30 * 60 * 1000;
const STALE_TTL_MS = 24 * 60 * 60 * 1000;

const memoryCache = new Map();

/* Codolio calendars are Maps — serialize as entry arrays for storage. */
function serializeEntry(entry) {
  if (!entry?.codolio) return entry;
  return {
    ...entry,
    codolio: {
      ...entry.codolio,
      submissionsByDay: [...entry.codolio.submissionsByDay],
      platforms: entry.codolio.platforms.map((p) => ({
        ...p,
        submissionsByDay: [...p.submissionsByDay],
      })),
    },
  };
}

function deserializeEntry(entry) {
  if (!entry?.codolio) return entry;
  const toMap = (value) =>
    value instanceof Map ? value : new Map(value || []);
  return {
    ...entry,
    codolio: {
      ...entry.codolio,
      submissionsByDay: toMap(entry.codolio.submissionsByDay),
      platforms: (entry.codolio.platforms || []).map((p) => ({
        ...p,
        submissionsByDay: toMap(p.submissionsByDay),
      })),
    },
  };
}

function readStoredEntry() {
  if (memoryCache.has("entry")) return memoryCache.get("entry");
  try {
    const raw =
      localStorage.getItem(CACHE_KEY) || sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const entry = deserializeEntry(JSON.parse(raw));
    memoryCache.set("entry", entry);
    return entry;
  } catch {
    /* storage unavailable — fall through to network */
  }
  return null;
}

function readCache() {
  const entry = readStoredEntry();
  if (entry && Date.now() - entry.fetchedAt < CACHE_TTL_MS) return entry;
  return null;
}

function writeCache(entry) {
  memoryCache.set("entry", entry);
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(serializeEntry(entry)));
  } catch {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(serializeEntry(entry)));
    } catch {
      /* non-fatal */
    }
  }
}

async function fetchJson(url, signal) {
  const response = await fetch(url, {
    signal,
    headers: { Accept: "application/json" },
  });

  if (response.status === 403 || response.status === 429) {
    const reset = response.headers.get("x-ratelimit-reset");
    const when = reset
      ? new Date(Number(reset) * 1000).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      : null;
    throw new Error(
      `Rate limited by the API${when ? ` — retries reset around ${when}` : ""}.`
    );
  }
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${url}`);
  }
  return response.json();
}

const pad2 = (n) => String(n).padStart(2, "0");

/** Local calendar-day key (yyyy-mm-dd) for a Date. */
export function dayKey(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(
    date.getDate()
  )}`;
}

/** Calendar-day key from a unix timestamp in seconds (UTC day). */
function unixDayKey(seconds) {
  const d = new Date(seconds * 1000);
  return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(
    d.getUTCDate()
  )}`;
}

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

/* ------------------------------------------------------------------ */
/* Codolio                                                             */
/* ------------------------------------------------------------------ */

function normalizeCodolioPlatform(entry) {
  const stats = entry?.totalQuestionStats ?? {};
  const daily = entry?.dailyActivityStatsResponse ?? {};
  const calendar = daily?.submissionCalendar ?? {};

  const submissionsByDay = new Map();
  Object.entries(calendar).forEach(([unix, count]) => {
    const key = unixDayKey(Number(unix));
    submissionsByDay.set(key, (submissionsByDay.get(key) || 0) + num(count));
  });

  const topics = entry?.topicAnalysisStats?.topicWiseDistribution ?? {};

  return {
    platform: entry?.platform ?? "",
    handle: entry?.userStats?.handle ?? null,
    rating: num(entry?.userStats?.currentRating) || null,
    maxRating: num(entry?.userStats?.maxRating) || null,
    maxRank: entry?.userStats?.maxRank ?? null,
    total: num(stats.totalQuestionCounts),
    easy: num(stats.easyQuestionCounts),
    medium: num(stats.mediumQuestionCounts),
    hard: num(stats.hardQuestionCounts),
    basic: num(stats.basicQuestionCounts),
    school: num(stats.schoolQuestionCounts),
    maxStreak: num(daily?.maxStreak),
    totalActiveDays: daily?.totalActiveDays ?? null,
    submissionsByDay,
    topTopics: Object.entries(topics)
      .map(([name, count]) => ({ name, count: num(count) }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8),
  };
}

export function normalizeCodolio(payload) {
  const data = payload?.data ?? {};
  const entries = data?.platformProfiles?.platformProfiles ?? [];
  const platforms = entries
    .map(normalizeCodolioPlatform)
    .filter((p) => p.platform);

  const submissionsByDay = new Map();
  platforms.forEach((p) => {
    p.submissionsByDay.forEach((count, key) => {
      submissionsByDay.set(key, (submissionsByDay.get(key) || 0) + count);
    });
  });

  const leetcode = platforms.find((p) => p.platform === "leetcode") ?? null;

  return {
    profileName: data.profileName ?? CODOLIO_USER_KEY,
    displayName: [data.firstName, data.secondName]
      .filter(Boolean)
      .join(" ")
      .trim(),
    avatarUrl: data.imageUrl ?? null,
    profileViews: num(data.profileViews),
    platforms,
    totalSolved: platforms.reduce((sum, p) => sum + p.total, 0),
    difficulty: {
      easy: platforms.reduce((sum, p) => sum + p.easy, 0),
      medium: platforms.reduce((sum, p) => sum + p.medium, 0),
      hard: platforms.reduce((sum, p) => sum + p.hard, 0),
      basic: platforms.reduce((sum, p) => sum + p.basic, 0),
      school: platforms.reduce((sum, p) => sum + p.school, 0),
    },
    /* Derived from the union of both platform calendars. */
    activeDays: submissionsByDay.size,
    maxStreak: platforms.reduce((max, p) => Math.max(max, p.maxStreak), 0),
    rating: leetcode?.rating ?? null,
    maxRating: leetcode?.maxRating ?? null,
    maxRank: leetcode?.maxRank ?? null,
    submissionsByDay,
    topTopics: leetcode?.topTopics ?? [],
  };
}

/* ------------------------------------------------------------------ */
/* GitHub                                                              */
/* ------------------------------------------------------------------ */

export function normalizeGithubProfile(payload) {
  if (!payload) return null;
  return {
    login: payload.login,
    name: payload.name ?? payload.login,
    avatarUrl: payload.avatar_url ?? null,
    profileUrl: payload.html_url ?? GITHUB_PROFILE_URL,
    bio: payload.bio ?? "",
    location: payload.location ?? "",
    publicRepos: num(payload.public_repos),
    followers: num(payload.followers),
    following: num(payload.following),
    createdAt: payload.created_at ?? null,
  };
}

export function normalizeGithubRepos(payload) {
  const repos = (Array.isArray(payload) ? payload : [])
    .filter((repo) => repo && !repo.private)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      url: repo.html_url,
      description: repo.description ?? "",
      language: repo.language ?? null,
      stars: num(repo.stargazers_count),
      forks: num(repo.forks_count),
      updatedAt: repo.updated_at ?? repo.pushed_at ?? null,
    }))
    /* API already sorts by updated desc; keep a defensive sort. */
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));

  const languageCounts = new Map();
  repos.forEach((repo) => {
    if (!repo.language) return;
    languageCounts.set(
      repo.language,
      (languageCounts.get(repo.language) || 0) + 1
    );
  });
  const totalWithLanguage = [...languageCounts.values()].reduce(
    (sum, n) => sum + n,
    0
  );
  const languages = [...languageCounts.entries()]
    .map(([name, count]) => ({
      name,
      count,
      percent: totalWithLanguage ? (count / totalWithLanguage) * 100 : 0,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return {
    repos,
    totalStars: repos.reduce((sum, r) => sum + r.stars, 0),
    totalForks: repos.reduce((sum, r) => sum + r.forks, 0),
    languages,
  };
}

export function normalizeGithubContributions(payload) {
  const days = (payload?.contributions ?? []).map((d) => ({
    date: d.date,
    count: num(d.count),
    level: Math.min(4, Math.max(0, num(d.level))),
  }));
  const total =
    num(payload?.total?.lastYear) ||
    days.reduce((sum, d) => sum + d.count, 0);
  return {
    total,
    days,
    activeDays: days.filter((d) => d.count > 0).length,
    bestDay: days.reduce((max, d) => Math.max(max, d.count), 0),
  };
}

/* ------------------------------------------------------------------ */
/* Fetchers                                                            */
/* ------------------------------------------------------------------ */

export async function fetchCodolioProfile(signal) {
  const payload = await fetchJson(CODOLIO_API_URL, signal);
  if (!payload?.data) throw new Error("Unexpected Codolio response shape.");
  return normalizeCodolio(payload);
}

export async function fetchGithubProfile(signal) {
  return normalizeGithubProfile(await fetchJson(GITHUB_PROFILE_API_URL, signal));
}

export async function fetchGithubRepos(signal) {
  return normalizeGithubRepos(await fetchJson(GITHUB_REPOS_API_URL, signal));
}

export async function fetchGithubContributions(signal) {
  try {
    return normalizeGithubContributions(
      await fetchJson(GITHUB_CONTRIBUTIONS_PRIMARY_URL, signal)
    );
  } catch {
    if (signal?.aborted) throw new Error("Aborted.");
    /* Third-party primary is down/unreachable — use the mirror, which
       serves the same { total, contributions } shape. */
    return normalizeGithubContributions(
      await fetchJson(GITHUB_CONTRIBUTIONS_FALLBACK_URL, signal)
    );
  }
}

/**
 * Fetch every source independently so one failure never blanks the section.
 * Returns { codolio, github: { profile, repos, contributions }, errors, fetchedAt }
 * with nulls where a source failed and a message in `errors`.
 */
export async function fetchAllCodingProfiles({ signal, force = false } = {}) {
  if (!force) {
    const cached = readCache();
    if (cached) return cached;
  }

  const errors = {};
  const wrap = async (key, fn) => {
    try {
      return await fn();
    } catch (error) {
      errors[key] = error?.aborted || signal?.aborted
        ? "Request cancelled."
        : error?.message || "Failed to load.";
      return null;
    }
  };

  const [codolio, profile, repos, contributions] = await Promise.all([
    wrap("codolio", () => fetchCodolioProfile(signal)),
    wrap("githubProfile", () => fetchGithubProfile(signal)),
    wrap("githubRepos", () => fetchGithubRepos(signal)),
    wrap("githubContributions", () => fetchGithubContributions(signal)),
  ]);

  const entry = {
    codolio,
    github: { profile, repos, contributions },
    errors,
    fetchedAt: Date.now(),
  };

  /* Rate-limit / outage fallback: serve the last good payload (up to 24h)
     for any source that just failed, instead of blanking that panel. */
  if (!signal?.aborted) {
    const stale = readStoredEntry();
    if (stale && Date.now() - stale.fetchedAt < STALE_TTL_MS) {
      if (!entry.codolio && stale.codolio) {
        entry.codolio = stale.codolio;
        delete entry.errors.codolio;
      }
      if (!entry.github.profile && stale.github?.profile) {
        entry.github.profile = stale.github.profile;
        delete entry.errors.githubProfile;
      }
      if (!entry.github.repos && stale.github?.repos) {
        entry.github.repos = stale.github.repos;
        delete entry.errors.githubRepos;
      }
      if (!entry.github.contributions && stale.github?.contributions) {
        entry.github.contributions = stale.github.contributions;
        delete entry.errors.githubContributions;
      }
    }
  }

  /* Only cache a (mostly) successful round-trip. */
  if (!signal?.aborted && entry.codolio && (entry.github.profile || entry.github.repos)) {
    entry.fetchedAt = Date.now();
    writeCache(entry);
  }
  return entry;
}
