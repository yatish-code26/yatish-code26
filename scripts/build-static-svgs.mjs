import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.resolve(__dirname, '..', 'assets');
fs.mkdirSync(ASSETS_DIR, { recursive: true });

const THEMES = {
  dark: {
    bg: '#07080A',
    surface: '#0D0F14',
    surfaceElevated: '#13161E',
    border: '#1E2433',
    borderSubtle: 'rgba(255,255,255,0.08)',
    textPrimary: '#F4F5F7',
    textSecondary: '#A1A8B8',
    textMuted: '#7B8498',
    indigo: '#6366F1',
    cyan: '#22D3EE',
    amber: '#F59E0B',
    gridStroke: 'rgba(148,163,184,0.08)',
    auroraOpacity: '0.26',
    chipBg: '#13161E',
    chipBorder: '#262E40',
  },
  light: {
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceElevated: '#F1F5F9',
    border: '#CBD5E1',
    borderSubtle: 'rgba(15,23,42,0.10)',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#64748B',
    indigo: '#4F46E5',
    cyan: '#0891B2',
    amber: '#D97706',
    gridStroke: 'rgba(15,23,42,0.06)',
    auroraOpacity: '0.14',
    chipBg: '#F1F5F9',
    chipBorder: '#CBD5E1',
  },
};

const FONT_SANS = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

function writeSvg(name, content) {
  fs.writeFileSync(path.join(ASSETS_DIR, name), content.trim() + '\n', 'utf8');
}

function buildHero(themeName, t) {
  const isDark = themeName === 'dark';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Yatish P — Building AI systems and developer tools">
  <defs>
    <linearGradient id="hero-bg-${themeName}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bg}" />
      <stop offset="55%" stop-color="${t.surface}" />
      <stop offset="100%" stop-color="${isDark ? '#0E1320' : '#EFF6FF'}" />
    </linearGradient>

    <linearGradient id="shimmer-${themeName}" x1="0%" y1="0%" x2="200%" y2="0%">
      <stop offset="0%" stop-color="${t.textPrimary}" />
      <stop offset="35%" stop-color="${t.textPrimary}" />
      <stop offset="50%" stop-color="${t.cyan}" />
      <stop offset="65%" stop-color="${t.indigo}" />
      <stop offset="80%" stop-color="${t.textPrimary}" />
      <stop offset="100%" stop-color="${t.textPrimary}" />
      <animate attributeName="x1" values="-100%;100%;-100%" dur="8s" repeatCount="indefinite" />
      <animate attributeName="x2" values="100%;300%;100%" dur="8s" repeatCount="indefinite" />
    </linearGradient>

    <linearGradient id="accent-grad-${themeName}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.indigo}" />
      <stop offset="65%" stop-color="${t.cyan}" />
      <stop offset="100%" stop-color="${t.amber}" />
    </linearGradient>

    <radialGradient id="aurora-1-${themeName}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.indigo}" stop-opacity="${t.auroraOpacity}" />
      <stop offset="100%" stop-color="${t.indigo}" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="aurora-2-${themeName}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.cyan}" stop-opacity="${t.auroraOpacity}" />
      <stop offset="100%" stop-color="${t.cyan}" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="grid-fade-${themeName}" cx="50%" cy="48%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </radialGradient>
    <mask id="grid-mask-${themeName}">
      <rect width="1200" height="420" fill="url(#grid-fade-${themeName})" />
    </mask>

    <pattern id="grid-${themeName}" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${t.gridStroke}" stroke-width="1" />
    </pattern>

    <filter id="grain-${themeName}" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="noise" />
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" />
    </filter>

    <clipPath id="typewriter-${themeName}">
      <rect x="76" y="210" width="920" height="40">
        <animate attributeName="width" from="120" to="920" dur="1.6s" begin="0s" fill="freeze" />
      </rect>
    </clipPath>
  </defs>

  <rect width="1200" height="420" rx="20" fill="url(#hero-bg-${themeName})" />

  <!-- Drifting Aurora Blobs -->
  <circle cx="240" cy="110" r="280" fill="url(#aurora-1-${themeName})">
    <animate attributeName="cx" values="240;330;210;240" dur="14s" repeatCount="indefinite" />
    <animate attributeName="cy" values="110;155;95;110" dur="11s" repeatCount="indefinite" />
  </circle>
  <circle cx="960" cy="300" r="300" fill="url(#aurora-2-${themeName})">
    <animate attributeName="cx" values="960;860;1010;960" dur="16s" repeatCount="indefinite" />
    <animate attributeName="cy" values="300;240;320;300" dur="13s" repeatCount="indefinite" />
  </circle>

  <!-- Subtle Animated Grid -->
  <g mask="url(#grid-mask-${themeName})">
    <rect width="1200" height="420" fill="url(#grid-${themeName})">
      <animateTransform attributeName="transform" type="translate" values="0,0;40,40;0,0" dur="24s" repeatCount="indefinite" />
    </rect>
  </g>

  <!-- Subtle Grain -->
  <rect width="1200" height="420" rx="20" filter="url(#grain-${themeName})" opacity="0.6" />

  <!-- Floating Particles -->
  <g fill="${t.cyan}">
    <circle cx="910" cy="95" r="2.2" opacity="0.45">
      <animate attributeName="cy" values="95;75;95" dur="5s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.2;0.7;0.2" dur="5s" repeatCount="indefinite" />
    </circle>
    <circle cx="1040" cy="150" r="1.8" opacity="0.35">
      <animate attributeName="cy" values="150;125;150" dur="6.5s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.15;0.6;0.15" dur="6.5s" repeatCount="indefinite" />
    </circle>
    <circle cx="980" cy="240" r="2.5" fill="${t.indigo}" opacity="0.45">
      <animate attributeName="cy" values="240;215;240" dur="7s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.2;0.75;0.2" dur="7s" repeatCount="indefinite" />
    </circle>
    <circle cx="1110" cy="280" r="1.6" fill="${t.amber}" opacity="0.45">
      <animate attributeName="cy" values="280;258;280" dur="4.8s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.2;0.65;0.2" dur="4.8s" repeatCount="indefinite" />
    </circle>
    <circle cx="845" cy="310" r="1.8" opacity="0.3">
      <animate attributeName="cy" values="310;288;310" dur="5.8s" repeatCount="indefinite" />
    </circle>
  </g>

  <!-- Glass Card Border -->
  <rect x="0.5" y="0.5" width="1199" height="419" rx="19.5" fill="none" stroke="${t.border}" />

  <!-- Top Eyebrow & Accent Bar -->
  <rect x="76" y="72" width="72" height="4" rx="2" fill="url(#accent-grad-${themeName})" />
  <text x="164" y="79" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="13" font-weight="600" letter-spacing="1.2">
    @YATISH-CODE26 · BENGALURU, INDIA
  </text>

  <!-- Shimmering Name -->
  <text x="76" y="168" fill="url(#shimmer-${themeName})" font-family="${FONT_SANS}" font-size="72" font-weight="800" letter-spacing="-2">
    Yatish P
  </text>

  <!-- Typewriter Positioning Line -->
  <g clip-path="url(#typewriter-${themeName})">
    <text x="76" y="236" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="21" font-weight="400">
      Third-year B.E. AI &amp; ML student at BNMIT building AI systems &amp; developer tools.
    </text>
  </g>
  <rect x="76" y="218" width="2" height="22" fill="${t.cyan}" opacity="0.9">
    <animate attributeName="x" from="76" to="804" dur="2.2s" begin="0.2s" fill="freeze" />
    <animate attributeName="opacity" values="0.9;0;0.9" dur="1s" repeatCount="indefinite" />
  </rect>

  <!-- Credential Badge Row -->
  <g transform="translate(76, 294)">
    <rect x="0" y="0" width="332" height="38" rx="19" fill="${t.chipBg}" stroke="${t.chipBorder}" />
    <circle cx="20" cy="19" r="4" fill="${t.cyan}">
      <animate attributeName="opacity" values="1;0.4;1" dur="2.6s" repeatCount="indefinite" />
    </circle>
    <text x="34" y="24" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="12.5" font-weight="500">
      Google Student Ambassador · #TeamGemini
    </text>

    <rect x="348" y="0" width="256" height="38" rx="19" fill="${t.chipBg}" stroke="${t.chipBorder}" />
    <circle cx="368" cy="19" r="4" fill="${t.indigo}" />
    <text x="382" y="24" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="12.5" font-weight="500">
      Meta Global AI Developer 2026
    </text>

    <rect x="620" y="0" width="194" height="38" rx="19" fill="${t.chipBg}" stroke="${t.chipBorder}" />
    <circle cx="640" cy="19" r="4" fill="${t.amber}" />
    <text x="654" y="24" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="12.5" font-weight="500">
      NCETT 2026 Presenter
    </text>
  </g>
</svg>`;
}

function buildDivider(themeName, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 24" width="1200" height="24" role="presentation">
  <defs>
    <linearGradient id="div-line-${themeName}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.indigo}" stop-opacity="0" />
      <stop offset="20%" stop-color="${t.indigo}" stop-opacity="0.55" />
      <stop offset="50%" stop-color="${t.cyan}" stop-opacity="0.75" />
      <stop offset="80%" stop-color="${t.indigo}" stop-opacity="0.55" />
      <stop offset="100%" stop-color="${t.indigo}" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="div-pulse-${themeName}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.cyan}" stop-opacity="0" />
      <stop offset="50%" stop-color="${t.cyan}" stop-opacity="1" />
      <stop offset="100%" stop-color="${t.amber}" stop-opacity="0" />
    </linearGradient>
  </defs>
  <rect x="0" y="11" width="1200" height="1.5" fill="url(#div-line-${themeName})" />
  <rect x="-180" y="10.5" width="180" height="2.5" rx="1.25" fill="url(#div-pulse-${themeName})">
    <animate attributeName="x" from="-180" to="1200" dur="4.2s" repeatCount="indefinite" />
  </rect>
</svg>`;
}

function buildPill(themeName, t, label, dotColor, iconPath) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 40" width="176" height="40" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="pill-accent-${themeName}-${label}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.indigo}" />
      <stop offset="100%" stop-color="${t.cyan}" />
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="175" height="39" rx="19.5" fill="${t.surface}" stroke="${t.border}" />
  <g transform="translate(18, 12)" fill="none" stroke="${dotColor}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    ${iconPath}
  </g>
  <text x="44" y="25" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="13.5" font-weight="600">${label}</text>
  <circle cx="154" cy="20" r="3" fill="${dotColor}">
    <animate attributeName="opacity" values="0.45;1;0.45" dur="2.8s" repeatCount="indefinite" />
  </circle>
  <rect x="28" y="37" width="120" height="1.5" rx="0.75" fill="url(#pill-accent-${themeName}-${label})" opacity="0.6" />
</svg>`;
}

function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function buildProjectCard(themeName, t, cfg) {
  const chipsSvg = cfg.chips
    .map((chip, idx) => {
      const w = chip.length * 7.6 + 20;
      const x = cfg.chips.slice(0, idx).reduce((acc, c) => acc + c.length * 7.6 + 28, 0);
      return `<rect x="${x}" y="0" width="${w}" height="24" rx="6" fill="${t.chipBg}" stroke="${t.chipBorder}" />
      <text x="${x + w / 2}" y="16" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">${escXml(chip)}</text>`;
    })
    .join('\n    ');

  const aria = escXml(`${cfg.title} — ${cfg.line1} ${cfg.line2}`);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 220" width="580" height="220" role="img" aria-label="${aria}">
  <defs>
    <linearGradient id="card-bg-${themeName}-${cfg.id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.surface}" />
      <stop offset="100%" stop-color="${t.surfaceElevated}" />
    </linearGradient>
    <linearGradient id="card-top-${themeName}-${cfg.id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.indigo}" />
      <stop offset="100%" stop-color="${t.cyan}" />
    </linearGradient>
  </defs>
  <rect width="580" height="220" rx="16" fill="url(#card-bg-${themeName}-${cfg.id})" />
  <rect x="0.5" y="0.5" width="579" height="219" rx="15.5" fill="none" stroke="${t.border}" />
  <rect x="28" y="1" width="120" height="2" rx="1" fill="url(#card-top-${themeName}-${cfg.id})" opacity="0.85" />

  <text x="28" y="42" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="11" font-weight="600" letter-spacing="0.8">${escXml(cfg.eyebrow)}</text>
  <text x="28" y="74" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="24" font-weight="700">${escXml(cfg.title)}</text>
  <text x="28" y="106" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="14">${escXml(cfg.line1)}</text>
  <text x="28" y="128" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="14">${escXml(cfg.line2)}</text>

  <g transform="translate(28, 166)">
    ${chipsSvg}
  </g>

  <g transform="translate(430, 34)">
    ${cfg.motif(t)}
  </g>
</svg>`;
}

function buildOpenSourceCard(themeName, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 190" width="1200" height="190" role="img" aria-label="Open source contributions: Zulip PR 40778 and LangChain fork">
  <defs>
    <linearGradient id="os-bg-${themeName}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.surface}" />
      <stop offset="100%" stop-color="${t.surfaceElevated}" />
    </linearGradient>
  </defs>
  <rect width="1200" height="190" rx="16" fill="url(#os-bg-${themeName})" />
  <rect x="0.5" y="0.5" width="1199" height="189" rx="15.5" fill="none" stroke="${t.border}" />

  <!-- Animated Git Graph Motif -->
  <g transform="translate(36, 36)">
    <line x1="14" y1="16" x2="14" y2="104" stroke="${t.indigo}" stroke-width="2.5" />
    <path d="M 14 44 C 42 44, 42 74, 14 74" fill="none" stroke="${t.cyan}" stroke-width="2.5" stroke-dasharray="90" stroke-dashoffset="90">
      <animate attributeName="stroke-dashoffset" values="90;0;0;90" dur="4.5s" repeatCount="indefinite" />
    </path>
    <circle cx="14" cy="16" r="5.5" fill="${t.indigo}" />
    <circle cx="34" cy="59" r="5" fill="${t.cyan}">
      <animate attributeName="r" values="4.5;6.5;4.5" dur="2.5s" repeatCount="indefinite" />
    </circle>
    <circle cx="14" cy="104" r="5.5" fill="${t.amber}" />
  </g>

  <!-- Left: Zulip PR #40778 -->
  <text x="108" y="44" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="12" font-weight="600">ZULIP / ZULIP · PR #40778 · CLOSED (4 FILES, +46/-4)</text>
  <text x="108" y="76" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="17.5" font-weight="700">emoji_picker: Prevent self-closing on touchscreens when keyboard opens</text>
  <text x="108" y="106" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="14">Fixes #28703 (continues #40337). Added iPadOS touch detection in is_mobile, guarded popover teardown</text>
  <text x="108" y="128" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="14">when child input holds focus, and kept the emoji picker visible when virtual keyboards hide its anchor.</text>

  <line x1="790" y1="28" x2="790" y2="162" stroke="${t.border}" stroke-width="1" />

  <!-- Right: LangChain Study Fork -->
  <text x="820" y="44" fill="${t.indigo}" font-family="${FONT_MONO}" font-size="12" font-weight="600">YATISH-CODE26 / LANGCHAIN · STUDY FORK</text>
  <text x="820" y="76" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="20" font-weight="700">LangChain Partner SDK Study</text>
  <text x="820" y="106" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="14">Public fork of langchain-ai/langchain (master)</text>
  <text x="820" y="128" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="14">exploring Anthropic/Groq validation &amp; pytest.</text>
  <rect x="820" y="144" width="142" height="24" rx="6" fill="${t.chipBg}" stroke="${t.chipBorder}" />
  <text x="891" y="160" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">langchain-anthropic</text>
  <rect x="972" y="144" width="124" height="24" rx="6" fill="${t.chipBg}" stroke="${t.chipBorder}" />
  <text x="1034" y="160" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">langchain-groq</text>
</svg>`;
}

function buildMarquee(themeName, t) {
  const row1 = ['Python 3', 'FastAPI', 'LangChain', 'Groq', 'Gemini API', 'Shapely', 'SQLAlchemy', 'PostgreSQL', 'SQLite'];
  const row2 = ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Node.js', 'MapLibre GL', 'pytest', 'Vitest', 'Java', 'Docker'];

  const renderTrack = (items, y, color) => {
    let x = 0;
    const chips = items.map((label) => {
      const w = label.length * 8.4 + 34;
      const chip = `<rect x="${x}" y="${y}" width="${w}" height="36" rx="10" fill="${t.surface}" stroke="${t.border}" />
        <circle cx="${x + 15}" cy="${y + 18}" r="3.5" fill="${color}" />
        <text x="${x + 26}" y="${y + 23}" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="13">${label}</text>`;
      x += w + 14;
      return chip;
    });
    return { svg: chips.join('\n      '), totalWidth: x };
  };

  const track1 = renderTrack(row1, 20, t.cyan);
  const track2 = renderTrack(row2, 74, t.indigo);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 132" width="1200" height="132" role="img" aria-label="Technology stack marquee">
  <defs>
    <linearGradient id="mq-fade-${themeName}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0" />
      <stop offset="8%" stop-color="#FFFFFF" stop-opacity="1" />
      <stop offset="92%" stop-color="#FFFFFF" stop-opacity="1" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </linearGradient>
    <mask id="mq-mask-${themeName}">
      <rect width="1200" height="132" fill="url(#mq-fade-${themeName})" />
    </mask>
  </defs>
  <rect width="1200" height="132" rx="16" fill="${t.bg}" stroke="${t.border}" />
  <g mask="url(#mq-mask-${themeName})">
    <g>
      <g>${track1.svg}</g>
      <g transform="translate(${track1.totalWidth}, 0)">${track1.svg}</g>
      <animateTransform attributeName="transform" type="translate" from="0 0" to="-${track1.totalWidth} 0" dur="28s" repeatCount="indefinite" />
    </g>
    <g>
      <g>${track2.svg}</g>
      <g transform="translate(${track2.totalWidth}, 0)">${track2.svg}</g>
      <animateTransform attributeName="transform" type="translate" from="-${track2.totalWidth} 0" to="0 0" dur="32s" repeatCount="indefinite" />
    </g>
  </g>
</svg>`;
}

const CARDS = [
  {
    id: 'routex',
    eyebrow: 'AI & TRAVEL RECOVERY',
    title: 'RouteX',
    line1: 'Deterministic travel disruption recovery:',
    line2: 'AI proposes, code verifies MCT & Schengen.',
    chips: ['React', 'TypeScript', 'Node.js', 'Groq', 'Vitest'],
    motif: (t) => `
      <rect x="0" y="0" width="120" height="120" rx="14" fill="${t.bg}" stroke="${t.border}" />
      <path d="M 20 88 Q 58 22 100 42" fill="none" stroke="${t.cyan}" stroke-width="2.5" stroke-dasharray="130" stroke-dashoffset="130">
        <animate attributeName="stroke-dashoffset" values="130;0;0;130" dur="4s" repeatCount="indefinite" />
      </path>
      <circle cx="20" cy="88" r="4.5" fill="${t.indigo}" />
      <circle cx="62" cy="48" r="4" fill="${t.amber}" />
      <circle cx="100" cy="42" r="4.5" fill="${t.cyan}">
        <animate attributeName="r" values="4;6.5;4" dur="2.2s" repeatCount="indefinite" />
      </circle>`,
  },
  {
    id: 'freightguard',
    eyebrow: 'FINTECH & AUDIT SYSTEMS',
    title: 'FreightGuard',
    line1: 'Freight invoice audit, BM25 MSA ranking,',
    line2: 'exact-cents checks & PayPal Payouts.',
    chips: ['Python', 'FastAPI', 'PayPal API', 'SQLite', 'pytest'],
    motif: (t) => `
      <rect x="0" y="0" width="120" height="120" rx="14" fill="${t.bg}" stroke="${t.border}" />
      <rect x="18" y="24" width="84" height="8" rx="4" fill="${t.border}" />
      <rect x="18" y="44" width="60" height="8" rx="4" fill="${t.border}" />
      <rect x="18" y="64" width="72" height="8" rx="4" fill="${t.indigo}" opacity="0.6" />
      <path d="M 28 92 L 42 104 L 84 74" fill="none" stroke="${t.cyan}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="90" stroke-dashoffset="90">
        <animate attributeName="stroke-dashoffset" values="90;0;0;90" dur="3.6s" repeatCount="indefinite" />
      </path>`,
  },
  {
    id: 'gap',
    eyebrow: 'NCETT 2026 · DSCE',
    title: 'Research Gap Analyzer',
    line1: 'Structured academic literature synthesis',
    line2: 'surfacing under-explored research paths.',
    chips: ['Applied AI', 'Research Synthesis', 'NCETT 2026'],
    motif: (t) => `
      <rect x="0" y="0" width="120" height="120" rx="14" fill="${t.bg}" stroke="${t.border}" />
      <line x1="28" y1="34" x2="62" y2="62" stroke="${t.indigo}" stroke-width="2" />
      <line x1="92" y1="34" x2="62" y2="62" stroke="${t.indigo}" stroke-width="2" />
      <line x1="62" y1="62" x2="62" y2="94" stroke="${t.cyan}" stroke-width="2" stroke-dasharray="40" stroke-dashoffset="40">
        <animate attributeName="stroke-dashoffset" values="40;0;0;40" dur="3.2s" repeatCount="indefinite" />
      </line>
      <circle cx="28" cy="34" r="6" fill="${t.indigo}" />
      <circle cx="92" cy="34" r="6" fill="${t.indigo}" />
      <circle cx="62" cy="62" r="7" fill="${t.cyan}" />
      <circle cx="62" cy="94" r="7" fill="${t.amber}">
        <animate attributeName="r" values="5;8;5" dur="2.2s" repeatCount="indefinite" />
      </circle>`,
  },
  {
    id: 'landstack',
    eyebrow: 'SIH 2026 · GIS INFRASTRUCTURE',
    title: 'LandStack',
    line1: 'Parcel-centric ULPIN GIS uniting 11 layers,',
    line2: 'dual-temporal drone diff & 6-role RBAC.',
    chips: ['FastAPI', 'Shapely', 'MapLibre GL', 'React'],
    motif: (t) => `
      <rect x="0" y="0" width="120" height="120" rx="14" fill="${t.bg}" stroke="${t.border}" />
      <path d="M 20 40 H 100 M 20 80 H 100 M 40 20 V 100 M 80 20 V 100" stroke="${t.gridStroke}" stroke-width="1" />
      <polygon points="34,34 86,28 94,76 42,88" fill="${t.cyan}" fill-opacity="0.12" stroke="${t.cyan}" stroke-width="2.2" stroke-dasharray="240" stroke-dashoffset="240">
        <animate attributeName="stroke-dashoffset" values="240;0;0;240" dur="4.2s" repeatCount="indefinite" />
      </polygon>`,
  },
];

const PILLS = [
  { key: 'portfolio', label: 'Portfolio', dot: (t) => t.cyan, icon: '<circle cx="8" cy="8" r="6.5"/><path d="M1.5 8h13M8 1.5a10 10 0 0 1 0 13M8 1.5a10 10 0 0 0 0 13"/>' },
  { key: 'linkedin', label: 'LinkedIn', dot: (t) => t.indigo, icon: '<rect x="1.5" y="1.5" width="13" height="13" rx="2.5"/><path d="M5 7v5M5 4.8v.2M8 12V7m0 2c0-1.5 3-1.5 3 0v3"/>' },
  { key: 'email', label: 'Email', dot: (t) => t.cyan, icon: '<rect x="1.5" y="3" width="13" height="10" rx="2"/><path d="m2 4 6 4.5L14 4"/>' },
  { key: 'leetcode', label: 'LeetCode', dot: (t) => t.amber, icon: '<path d="m6 4-4 4 4 4M10 4l4 4-4 4"/>' },
];

for (const [themeName, t] of Object.entries(THEMES)) {
  writeSvg(`hero-${themeName}.svg`, buildHero(themeName, t));
  writeSvg(`divider-${themeName}.svg`, buildDivider(themeName, t));
  writeSvg(`opensource-${themeName}.svg`, buildOpenSourceCard(themeName, t));
  writeSvg(`stack-${themeName}.svg`, buildMarquee(themeName, t));
  for (const cfg of CARDS) {
    writeSvg(`card-${cfg.id}-${themeName}.svg`, buildProjectCard(themeName, t, cfg));
  }
  for (const p of PILLS) {
    writeSvg(`pill-${p.key}-${themeName}.svg`, buildPill(themeName, t, p.label, p.dot(t), p.icon));
  }
}

console.log('Generated static dark/light SVGs in assets/.');
