import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS_DIR = path.join(ROOT, 'assets', 'generated');
const README_PATH = path.join(ROOT, 'README.md');
fs.mkdirSync(ASSETS_DIR, { recursive: true });

const GH_USER = 'yatish-code26';
const LC_USER = 'Yatish-code';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';

const THEMES = {
  dark: {
    bg: '#07080A',
    surface: '#0D0F14',
    surfaceElevated: '#13161E',
    border: '#1E2433',
    textPrimary: '#F4F5F7',
    textSecondary: '#A1A8B8',
    textMuted: '#7B8498',
    indigo: '#6366F1',
    cyan: '#22D3EE',
    amber: '#F59E0B',
    emptyCell: '#13161E',
    levels: ['#13161E', '#312E81', '#4F46E5', '#0891B2', '#22D3EE'],
  },
  light: {
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceElevated: '#F1F5F9',
    border: '#CBD5E1',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#64748B',
    indigo: '#4F46E5',
    cyan: '#0891B2',
    amber: '#D97706',
    emptyCell: '#E2E8F0',
    levels: ['#E2E8F0', '#C7D2FE', '#818CF8', '#22D3EE', '#0891B2'],
  },
};

const FONT_SANS = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

function writeSvgSafe(filename, content) {
  if (!content) return;
  fs.writeFileSync(path.join(ASSETS_DIR, filename), content.trim() + '\n', 'utf8');
}

async function fetchJson(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchLeetCode() {
  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        submitStats: submitStatsGlobal {
          acSubmissionNum { difficulty count }
        }
        profile { ranking }
      }
    }`;
  const data = await fetchJson('https://leetcode.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Referer': 'https://leetcode.com' },
    body: JSON.stringify({ query, variables: { username: LC_USER } }),
  });
  const ac = data?.data?.matchedUser?.submitStats?.acSubmissionNum;
  if (!Array.isArray(ac)) throw new Error('Invalid LeetCode response');
  const get = (d) => ac.find((x) => x.difficulty === d)?.count ?? 0;
  const total = get('All');
  if (!total) throw new Error('Zero LeetCode total');
  return {
    total,
    easy: get('Easy'),
    medium: get('Medium'),
    hard: get('Hard'),
    ranking: data?.data?.matchedUser?.profile?.ranking ?? null,
  };
}

async function fetchGitHub() {
  const headers = {
    'User-Agent': 'yatish-code26-profile-updater',
    'Accept': 'application/vnd.github+json',
  };
  if (GITHUB_TOKEN) headers['Authorization'] = `Bearer ${GITHUB_TOKEN}`;

  let totalContributions = null;
  let calendarDays = [];
  let publicRepos = 0;
  let totalPRs = 0;
  let mergedPRs = 0;
  let languages = {};

  if (GITHUB_TOKEN) {
    const gql = `
      query($login: String!) {
        user(login: $login) {
          repositories(first: 100, privacy: PUBLIC, isFork: false) {
            totalCount
            nodes {
              name
              pushedAt
              languages(first: 6, orderBy: {field: SIZE, direction: DESC}) {
                edges { size node { name color } }
              }
            }
          }
          pullRequests { totalCount }
          mergedPRs: pullRequests(states: MERGED) { totalCount }
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays { date contributionCount contributionLevel }
              }
            }
          }
        }
      }`;
    const res = await fetchJson('https://api.github.com/graphql', {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: gql, variables: { login: GH_USER } }),
    });
    const u = res?.data?.user;
    if (u) {
      publicRepos = u.repositories?.totalCount ?? 0;
      totalPRs = u.pullRequests?.totalCount ?? 0;
      mergedPRs = u.mergedPRs?.totalCount ?? 0;
      const cal = u.contributionsCollection?.contributionCalendar;
      totalContributions = cal?.totalContributions ?? 0;
      const levelMap = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
      calendarDays = (cal?.weeks ?? []).flatMap((w) =>
        w.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
          level: levelMap[d.contributionLevel] ?? 0,
        }))
      );
      for (const repo of u.repositories?.nodes ?? []) {
        if (['langchain', 'zulip'].includes((repo.name || '').toLowerCase())) continue;
        for (const edge of repo.languages?.edges ?? []) {
          const name = edge.node?.name;
          if (name) languages[name] = (languages[name] || 0) + edge.size;
        }
      }
    }
  } else {
    const [user, repos, allPrs, mergedPrsRes, contrib] = await Promise.all([
      fetchJson(`https://api.github.com/users/${GH_USER}`, { headers }),
      fetchJson(`https://api.github.com/users/${GH_USER}/repos?per_page=100&type=owner`, { headers }),
      fetchJson(`https://api.github.com/search/issues?q=author:${GH_USER}+type:pr`, { headers }),
      fetchJson(`https://api.github.com/search/issues?q=author:${GH_USER}+type:pr+is:merged`, { headers }),
      fetchJson(`https://github-contributions-api.jogruber.de/v4/${GH_USER}?y=last`, { headers }).catch(() => null),
    ]);
    publicRepos = user.public_repos ?? repos.length;
    totalPRs = allPrs.total_count ?? 0;
    mergedPRs = mergedPrsRes.total_count ?? 0;
    for (const r of repos) {
      if (!r.fork && !['langchain', 'zulip'].includes((r.name || '').toLowerCase()) && r.language) {
        languages[r.language] = (languages[r.language] || 0) + Math.max(1, r.size || 1);
      }
    }
    if (contrib?.contributions) {
      calendarDays = contrib.contributions.map((d) => ({ date: d.date, count: d.count, level: d.level }));
      totalContributions = contrib.contributions.reduce((s, d) => s + d.count, 0);
    }
  }

  // Recent public commits & PRs + latest pushed repos
  const [events, recentRepos] = await Promise.all([
    fetchJson(`https://api.github.com/users/${GH_USER}/events/public?per_page=30`, { headers }).catch(() => []),
    fetchJson(`https://api.github.com/users/${GH_USER}/repos?per_page=10&sort=pushed`, { headers }).catch(() => []),
  ]);

  const activityItems = [];
  for (const ev of Array.isArray(events) ? events : []) {
    const repo = ev.repo?.name;
    const date = (ev.created_at || '').slice(0, 10);
    if (ev.type === 'PushEvent' && Array.isArray(ev.payload?.commits)) {
      for (const c of ev.payload.commits) {
        const msg = (c.message || '').split('\n')[0].slice(0, 72);
        const sha = (c.sha || '').slice(0, 7);
        activityItems.push(`- \`${date}\` · Commit [\`${sha}\`](https://github.com/${repo}/commit/${c.sha}) in [\`${repo}\`](https://github.com/${repo}): ${msg}`);
      }
    } else if (ev.type === 'PullRequestEvent' && ev.payload?.pull_request) {
      const pr = ev.payload.pull_request;
      const action = ev.payload.action === 'closed' && pr.merged ? 'Merged PR' : `PR (${ev.payload.action || 'updated'})`;
      const title = (pr.title || 'Pull request').slice(0, 72);
      const prUrl = pr.html_url || `https://github.com/${repo}/pull/${pr.number}`;
      activityItems.push(`- \`${date}\` · ${action} [#${pr.number}](${prUrl}) in [\`${repo}\`](https://github.com/${repo}): ${title}`);
    }
    if (activityItems.length >= 5) break;
  }

  const excludedRepos = new Set([
    'yatish-code26/hostel-management-system',
    'yatish-code26/hostel-management-room-module',
    'yatish-code26/sih-gov',
  ]);
  const pushedRepos = (Array.isArray(recentRepos) ? recentRepos : [])
    .filter((r) => !r.private && !excludedRepos.has((r.full_name || '').toLowerCase()))
    .slice(0, 4)
    .map((r) => `[\`${r.name}\`](${r.html_url})`);

  return { totalContributions, calendarDays, publicRepos, totalPRs, mergedPRs, languages, activityItems: activityItems.slice(0, 5), pushedRepos };
}

function computeStreak(days) {
  if (!days.length) return { current: 0, longest: 0, activeDays: 0 };
  let longest = 0;
  let run = 0;
  let activeDays = 0;
  for (const d of days) {
    if (d.count > 0) {
      run++;
      activeDays++;
      if (run > longest) longest = run;
    } else {
      run = 0;
    }
  }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i === days.length - 1) continue; // today may have 0 so far
    else break;
  }
  return { current, longest, activeDays };
}

function renderLeetCodeSvg(themeName, t, lc) {
  const r = 46;
  const circ = 2 * Math.PI * r;
  const eLen = (lc.easy / lc.total) * circ;
  const mLen = (lc.medium / lc.total) * circ;
  const hLen = (lc.hard / lc.total) * circ;
  const barMax = 210;
  const eBar = Math.max(8, (lc.easy / lc.total) * barMax);
  const mBar = Math.max(8, (lc.medium / lc.total) * barMax);
  const hBar = Math.max(8, (lc.hard / lc.total) * barMax);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 210" width="580" height="210" role="img" aria-label="LeetCode stats: ${lc.total} solved">
  <style>@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }</style>
  <rect width="580" height="210" rx="16" fill="${t.surface}" stroke="${t.border}" />
  <text x="26" y="34" fill="${t.amber}" font-family="${FONT_MONO}" font-size="11" font-weight="600">LEETCODE · @${LC_USER}</text>
  <rect x="384" y="18" width="170" height="24" rx="12" fill="${t.surfaceElevated}" stroke="${t.border}" />
  <text x="469" y="34" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">200-Day Badge 2026</text>

  <g transform="translate(86, 118)">
    <circle cx="0" cy="0" r="${r}" fill="none" stroke="${t.surfaceElevated}" stroke-width="10" />
    <circle cx="0" cy="0" r="${r}" fill="none" stroke="${t.cyan}" stroke-width="10" stroke-dasharray="${eLen.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90)">
      <animate attributeName="stroke-dashoffset" from="${circ.toFixed(1)}" to="0" dur="1.1s" fill="freeze" />
    </circle>
    <circle cx="0" cy="0" r="${r}" fill="none" stroke="${t.indigo}" stroke-width="10" stroke-dasharray="${mLen.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-eLen).toFixed(1)}" transform="rotate(-90)" />
    <circle cx="0" cy="0" r="${r}" fill="none" stroke="${t.amber}" stroke-width="10" stroke-dasharray="${hLen.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-(eLen + mLen)).toFixed(1)}" transform="rotate(-90)" />
    <text x="0" y="5" text-anchor="middle" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="24" font-weight="800">${lc.total}</text>
    <text x="0" y="22" text-anchor="middle" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="10">SOLVED</text>
  </g>

  <g transform="translate(174, 70)">
    <text x="0" y="12" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="12" font-weight="600">Easy</text>
    <text x="376" y="12" text-anchor="end" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="12" font-weight="700">${lc.easy}</text>
    <rect x="74" y="3" width="${barMax}" height="8" rx="4" fill="${t.surfaceElevated}" />
    <rect x="74" y="3" width="${eBar.toFixed(1)}" height="8" rx="4" fill="${t.cyan}">
      <animate attributeName="width" from="0" to="${eBar.toFixed(1)}" dur="0.9s" fill="freeze" />
    </rect>

    <text x="0" y="48" fill="${t.indigo}" font-family="${FONT_MONO}" font-size="12" font-weight="600">Medium</text>
    <text x="376" y="48" text-anchor="end" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="12" font-weight="700">${lc.medium}</text>
    <rect x="74" y="39" width="${barMax}" height="8" rx="4" fill="${t.surfaceElevated}" />
    <rect x="74" y="39" width="${mBar.toFixed(1)}" height="8" rx="4" fill="${t.indigo}">
      <animate attributeName="width" from="0" to="${mBar.toFixed(1)}" dur="1.1s" fill="freeze" />
    </rect>

    <text x="0" y="84" fill="${t.amber}" font-family="${FONT_MONO}" font-size="12" font-weight="600">Hard</text>
    <text x="376" y="84" text-anchor="end" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="12" font-weight="700">${lc.hard}</text>
    <rect x="74" y="75" width="${barMax}" height="8" rx="4" fill="${t.surfaceElevated}" />
    <rect x="74" y="75" width="${hBar.toFixed(1)}" height="8" rx="4" fill="${t.amber}">
      <animate attributeName="width" from="0" to="${hBar.toFixed(1)}" dur="1.3s" fill="freeze" />
    </rect>
  </g>
</svg>`;
}

function renderGitHubSvg(themeName, t, gh) {
  const cells = [
    { label: 'CONTRIBUTIONS (1Y)', val: gh.totalContributions ?? 0, color: t.cyan },
    { label: 'PUBLIC REPOS', val: gh.publicRepos, color: t.indigo },
    { label: 'PULL REQUESTS', val: gh.totalPRs, color: t.textPrimary },
    { label: 'MERGED PRS', val: gh.mergedPRs, color: t.amber },
  ];
  const grid = cells.map((c, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 26 + col * 270;
    const y = 56 + row * 70;
    return `<rect x="${x}" y="${y}" width="254" height="58" rx="10" fill="${t.surfaceElevated}" stroke="${t.border}" />
      <text x="${x + 14}" y="${y + 22}" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="10.5">${c.label}</text>
      <text x="${x + 14}" y="${y + 46}" fill="${c.color}" font-family="${FONT_SANS}" font-size="22" font-weight="800">${c.val.toLocaleString('en-US')}</text>`;
  }).join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 210" width="580" height="210" role="img" aria-label="GitHub totals for ${GH_USER}">
  <rect width="580" height="210" rx="16" fill="${t.surface}" stroke="${t.border}" />
  <text x="26" y="34" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="11" font-weight="600">GITHUB TOTALS · @${GH_USER}</text>
  ${grid}
</svg>`;
}

function renderStreakSvg(themeName, t, streak) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 210" width="580" height="210" role="img" aria-label="Commit streak: ${streak.current} current, ${streak.longest} longest">
  <rect width="580" height="210" rx="16" fill="${t.surface}" stroke="${t.border}" />
  <text x="26" y="34" fill="${t.indigo}" font-family="${FONT_MONO}" font-size="11" font-weight="600">COMMIT CADENCE · LAST 365 DAYS</text>

  <g transform="translate(26, 56)">
    <rect x="0" y="0" width="166" height="126" rx="12" fill="${t.surfaceElevated}" stroke="${t.border}" />
    <text x="83" y="34" text-anchor="middle" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="10.5">CURRENT STREAK</text>
    <text x="83" y="84" text-anchor="middle" fill="${t.cyan}" font-family="${FONT_SANS}" font-size="38" font-weight="800">${streak.current}</text>
    <text x="83" y="108" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">days</text>

    <rect x="180" y="0" width="166" height="126" rx="12" fill="${t.surfaceElevated}" stroke="${t.border}" />
    <text x="263" y="34" text-anchor="middle" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="10.5">LONGEST STREAK</text>
    <text x="263" y="84" text-anchor="middle" fill="${t.indigo}" font-family="${FONT_SANS}" font-size="38" font-weight="800">${streak.longest}</text>
    <text x="263" y="108" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">days</text>

    <rect x="360" y="0" width="168" height="126" rx="12" fill="${t.surfaceElevated}" stroke="${t.border}" />
    <text x="444" y="34" text-anchor="middle" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="10.5">ACTIVE DAYS</text>
    <text x="444" y="84" text-anchor="middle" fill="${t.amber}" font-family="${FONT_SANS}" font-size="38" font-weight="800">${streak.activeDays}</text>
    <text x="444" y="108" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">in past year</text>
  </g>
</svg>`;
}

function renderLanguagesSvg(themeName, t, languages) {
  const entries = Object.entries(languages).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const total = entries.reduce((s, [, v]) => s + v, 0) || 1;
  const palette = [t.indigo, t.cyan, t.amber, '#10B981', '#8B5CF6'];

  let barX = 0;
  const barWidth = 528;
  const segments = entries.map(([name, val], i) => {
    const w = (val / total) * barWidth;
    const seg = `<rect x="${barX.toFixed(1)}" y="0" width="${w.toFixed(1)}" height="12" fill="${palette[i % palette.length]}">
      <animate attributeName="width" from="0" to="${w.toFixed(1)}" dur="1s" fill="freeze" />
    </rect>`;
    barX += w;
    return seg;
  }).join('\n    ');

  const legend = entries.map(([name, val], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 26 + col * 268;
    const y = 104 + row * 30;
    const pct = ((val / total) * 100).toFixed(1);
    return `<circle cx="${x + 6}" cy="${y - 4}" r="5" fill="${palette[i % palette.length]}" />
      <text x="${x + 20}" y="${y}" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="12.5">${name}</text>
      <text x="${x + 240}" y="${y}" text-anchor="end" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="12">${pct}%</text>`;
  }).join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 210" width="580" height="210" role="img" aria-label="Language breakdown across public repositories">
  <defs>
    <clipPath id="lang-clip-${themeName}">
      <rect x="0" y="0" width="${barWidth}" height="12" rx="6" />
    </clipPath>
  </defs>
  <rect width="580" height="210" rx="16" fill="${t.surface}" stroke="${t.border}" />
  <text x="26" y="34" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="11" font-weight="600">LANGUAGES · PUBLIC REPOS</text>
  <g transform="translate(26, 56)" clip-path="url(#lang-clip-${themeName})">
    <rect x="0" y="0" width="${barWidth}" height="12" rx="6" fill="${t.surfaceElevated}" />
    ${segments}
  </g>
  ${legend}
</svg>`;
}

function renderHeatmapSvg(themeName, t, days) {
  const recent = days.slice(-364);
  const weeks = [];
  for (let i = 0; i < recent.length; i += 7) weeks.push(recent.slice(i, i + 7));
  const cellSize = 15;
  const gap = 5;
  const offsetX = 76;
  const offsetY = 48;

  const rects = weeks.map((week, wIdx) =>
    week.map((day, dIdx) => {
      const x = offsetX + wIdx * (cellSize + gap);
      const y = offsetY + dIdx * (cellSize + gap);
      const fill = t.levels[Math.min(4, Math.max(0, day.level))];
      const delay = ((wIdx % 12) * 0.12).toFixed(2);
      const anim = day.level > 0
        ? `<animate attributeName="opacity" values="0.72;1;0.72" dur="3.6s" begin="${delay}s" repeatCount="indefinite" />`
        : '';
      return `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="3.5" fill="${fill}">${anim}</rect>`;
    }).join('')
  ).join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 196" width="1200" height="196" role="img" aria-label="Contribution heatmap">
  <style>@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }</style>
  <rect width="1200" height="196" rx="16" fill="${t.surface}" stroke="${t.border}" />
  <text x="76" y="30" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="12" font-weight="600">CONTRIBUTION HEATMAP (PAST 52 WEEKS)</text>
  <text x="1120" y="30" text-anchor="end" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="11">Less ▸ More</text>
  ${rects}
</svg>`;
}

function updateReadmeActivity(activityItems, pushedRepos) {
  if (!fs.existsSync(README_PATH)) return;
  const raw = fs.readFileSync(README_PATH, 'utf8');
  const startTag = '<!-- ACTIVITY:START -->';
  const endTag = '<!-- ACTIVITY:END -->';
  const sIdx = raw.indexOf(startTag);
  const eIdx = raw.indexOf(endTag);
  if (sIdx === -1 || eIdx === -1 || eIdx <= sIdx) return;

  const lines = activityItems.length
    ? activityItems.join('\n')
    : '- Recent activity synced via GitHub Actions.';
  const reposLine = pushedRepos.length
    ? `\n\n**Recently pushed:** ${pushedRepos.join(' · ')}`
    : '';
  const updated = `${raw.slice(0, sIdx + startTag.length)}\n${lines}${reposLine}\n${raw.slice(eIdx)}`;
  fs.writeFileSync(README_PATH, updated, 'utf8');
}

async function main() {
  let lc = null;
  let gh = null;

  try {
    lc = await fetchLeetCode();
    console.log(`LeetCode: ${lc.total} solved (${lc.easy}E/${lc.medium}M/${lc.hard}H)`);
  } catch (err) {
    console.warn('LeetCode fetch failed, keeping previous SVGs:', err.message);
  }

  try {
    gh = await fetchGitHub();
    console.log(`GitHub: ${gh.totalContributions} contributions, ${gh.publicRepos} public repos, ${gh.totalPRs} PRs (${gh.mergedPRs} merged)`);
  } catch (err) {
    console.warn('GitHub fetch failed, keeping previous SVGs:', err.message);
  }

  for (const [themeName, t] of Object.entries(THEMES)) {
    if (lc) writeSvgSafe(`stat-leetcode-${themeName}.svg`, renderLeetCodeSvg(themeName, t, lc));
    if (gh) {
      writeSvgSafe(`stat-github-${themeName}.svg`, renderGitHubSvg(themeName, t, gh));
      const streak = computeStreak(gh.calendarDays);
      writeSvgSafe(`stat-streak-${themeName}.svg`, renderStreakSvg(themeName, t, streak));
      writeSvgSafe(`stat-languages-${themeName}.svg`, renderLanguagesSvg(themeName, t, gh.languages));
      if (gh.calendarDays.length) writeSvgSafe(`heatmap-${themeName}.svg`, renderHeatmapSvg(themeName, t, gh.calendarDays));
    }
  }

  if (gh && (gh.activityItems.length || gh.pushedRepos.length)) {
    updateReadmeActivity(gh.activityItems, gh.pushedRepos);
  }
}

main().catch((err) => {
  console.warn('Non-fatal updater error:', err.message);
  process.exit(0);
});
