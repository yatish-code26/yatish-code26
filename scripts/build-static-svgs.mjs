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
    textPrimary: '#F4F5F7',
    textSecondary: '#A1A8B8',
    textMuted: '#7B8498',
    indigo: '#6366F1',
    cyan: '#22D3EE',
    amber: '#F59E0B',
    emerald: '#10B981',
    gridStroke: 'rgba(148,163,184,0.09)',
    auroraOpacity: '0.28',
    chipBg: '#13161E',
    chipBorder: '#262E40',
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
    emerald: '#059669',
    gridStroke: 'rgba(15,23,42,0.07)',
    auroraOpacity: '0.15',
    chipBg: '#F1F5F9',
    chipBorder: '#CBD5E1',
  },
};

const FONT_SANS = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const REDUCED_MOTION = `<style>@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }</style>`;

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function writeSvg(name, content) {
  fs.writeFileSync(path.join(ASSETS_DIR, name), content.trim() + '\n', 'utf8');
}

function buildHero(themeName, t) {
  const isDark = themeName === 'dark';
  // Perspective grid lines
  const pLines = [];
  for (let i = -6; i <= 6; i++) {
    const xBottom = 600 + i * 130;
    const xTop = 600 + i * 32;
    pLines.push(`<line x1="${xTop}" y1="220" x2="${xBottom}" y2="460" stroke="${t.gridStroke}" stroke-width="1" />`);
  }
  for (const y of [245, 275, 315, 365, 420]) {
    pLines.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}" stroke="${t.gridStroke}" stroke-width="1" />`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 460" width="1200" height="460" role="img" aria-label="Yatish P — Building AI systems and developer tools">
  ${REDUCED_MOTION}
  <defs>
    <linearGradient id="hero-bg-${themeName}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bg}" />
      <stop offset="55%" stop-color="${t.surface}" />
      <stop offset="100%" stop-color="${isDark ? '#0E1322' : '#EFF6FF'}" />
    </linearGradient>
    <linearGradient id="shimmer-${themeName}" x1="0%" y1="0%" x2="200%" y2="0%">
      <stop offset="0%" stop-color="${t.textPrimary}" />
      <stop offset="35%" stop-color="${t.textPrimary}" />
      <stop offset="50%" stop-color="${t.cyan}" />
      <stop offset="65%" stop-color="${t.indigo}" />
      <stop offset="80%" stop-color="${t.textPrimary}" />
      <stop offset="100%" stop-color="${t.textPrimary}" />
      <animate attributeName="x1" values="-100%;100%;-100%" dur="7.5s" repeatCount="indefinite" />
      <animate attributeName="x2" values="100%;300%;100%" dur="7.5s" repeatCount="indefinite" />
    </linearGradient>
    <linearGradient id="accent-grad-${themeName}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.indigo}" />
      <stop offset="65%" stop-color="${t.cyan}" />
      <stop offset="100%" stop-color="${t.amber}" />
    </linearGradient>
    <radialGradient id="aur1-${themeName}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.indigo}" stop-opacity="${t.auroraOpacity}" />
      <stop offset="100%" stop-color="${t.indigo}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="aur2-${themeName}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.cyan}" stop-opacity="${t.auroraOpacity}" />
      <stop offset="100%" stop-color="${t.cyan}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="aur3-${themeName}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.amber}" stop-opacity="${isDark ? '0.12' : '0.08'}" />
      <stop offset="100%" stop-color="${t.amber}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="pgrid-fade-${themeName}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0" />
      <stop offset="40%" stop-color="#FFFFFF" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.2" />
    </linearGradient>
    <mask id="pgrid-mask-${themeName}">
      <rect x="0" y="210" width="1200" height="250" fill="url(#pgrid-fade-${themeName})" />
    </mask>
    <filter id="grain-${themeName}" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" />
    </filter>
    <clipPath id="typewriter-${themeName}">
      <rect x="76" y="214" width="940" height="44">
        <animate attributeName="width" from="160" to="940" dur="1.8s" begin="0s" fill="freeze" />
      </rect>
    </clipPath>
  </defs>

  <rect width="1200" height="460" rx="22" fill="url(#hero-bg-${themeName})" />

  <!-- Layered Drifting Auroras -->
  <circle cx="240" cy="120" r="300" fill="url(#aur1-${themeName})">
    <animate attributeName="cx" values="240;360;200;240" dur="15s" repeatCount="indefinite" />
    <animate attributeName="cy" values="120;170;95;120" dur="12s" repeatCount="indefinite" />
  </circle>
  <circle cx="960" cy="300" r="320" fill="url(#aur2-${themeName})">
    <animate attributeName="cx" values="960;840;1020;960" dur="18s" repeatCount="indefinite" />
    <animate attributeName="cy" values="300;230;330;300" dur="14s" repeatCount="indefinite" />
  </circle>
  <circle cx="620" cy="70" r="220" fill="url(#aur3-${themeName})">
    <animate attributeName="cx" values="620;700;560;620" dur="20s" repeatCount="indefinite" />
  </circle>

  <!-- Perspective Grid -->
  <g mask="url(#pgrid-mask-${themeName})">
    ${pLines.join('\n    ')}
  </g>

  <!-- Grain -->
  <rect width="1200" height="460" rx="22" filter="url(#grain-${themeName})" opacity="0.55" />

  <!-- Floating Particles & Light Orbs -->
  <g>
    <circle cx="920" cy="96" r="2.5" fill="${t.cyan}" opacity="0.5">
      <animate attributeName="cy" values="96;72;96" dur="5.2s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.2;0.8;0.2" dur="5.2s" repeatCount="indefinite" />
    </circle>
    <circle cx="1050" cy="148" r="2" fill="${t.indigo}" opacity="0.5">
      <animate attributeName="cy" values="148;120;148" dur="6.4s" repeatCount="indefinite" />
    </circle>
    <circle cx="990" cy="240" r="3" fill="${t.cyan}" opacity="0.45">
      <animate attributeName="cy" values="240;212;240" dur="7.2s" repeatCount="indefinite" />
    </circle>
    <circle cx="1105" cy="292" r="2" fill="${t.amber}" opacity="0.55">
      <animate attributeName="cy" values="292;266;292" dur="4.8s" repeatCount="indefinite" />
    </circle>
    <circle cx="860" cy="340" r="1.8" fill="${t.indigo}" opacity="0.4">
      <animate attributeName="cy" values="340;318;340" dur="5.8s" repeatCount="indefinite" />
    </circle>
  </g>

  <rect x="0.5" y="0.5" width="1199" height="459" rx="21.5" fill="none" stroke="${t.border}" />

  <!-- Eyebrow -->
  <rect x="76" y="74" width="76" height="4" rx="2" fill="url(#accent-grad-${themeName})" />
  <text x="168" y="81" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="13" font-weight="600" letter-spacing="1.2">
    @YATISH-CODE26 · BENGALURU, INDIA
  </text>

  <!-- Shimmering Name + Animated Glowing Underline -->
  <text x="76" y="172" fill="url(#shimmer-${themeName})" font-family="${FONT_SANS}" font-size="76" font-weight="800" letter-spacing="-2.2">
    Yatish P
  </text>
  <rect x="76" y="190" width="290" height="3" rx="1.5" fill="url(#accent-grad-${themeName})" opacity="0.85">
    <animate attributeName="width" values="180;310;180" dur="5s" repeatCount="indefinite" />
  </rect>

  <!-- Typewriter Positioning Line -->
  <g clip-path="url(#typewriter-${themeName})">
    <text x="76" y="244" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="21" font-weight="400">
      Third-year B.E. AI &amp; ML student at BNMIT building AI systems &amp; developer tools.
    </text>
  </g>

  <!-- Credential Badges (no Google logo) -->
  <g transform="translate(76, 316)">
    <rect x="0" y="0" width="332" height="40" rx="20" fill="${t.chipBg}" stroke="${t.chipBorder}" />
    <circle cx="20" cy="20" r="4" fill="${t.cyan}">
      <animate attributeName="opacity" values="1;0.35;1" dur="2.6s" repeatCount="indefinite" />
    </circle>
    <text x="34" y="25" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="12.5" font-weight="500">
      Google Student Ambassador · #TeamGemini
    </text>

    <rect x="348" y="0" width="328" height="40" rx="20" fill="${t.chipBg}" stroke="${t.chipBorder}" />
    <circle cx="368" cy="20" r="4" fill="${t.indigo}" />
    <text x="382" y="25" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="12.5" font-weight="500">
      Meta Global AI Developer Hackathon 2026
    </text>

    <rect x="692" y="0" width="194" height="40" rx="20" fill="${t.chipBg}" stroke="${t.chipBorder}" />
    <circle cx="712" cy="20" r="4" fill="${t.amber}" />
    <text x="726" y="25" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="12.5" font-weight="500">
      NCETT 2026 presenter
    </text>
  </g>
</svg>`;
}

function buildSectionHeader(themeName, t, id, eyebrow, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 54" width="1200" height="54" role="img" aria-label="${esc(title)}">
  ${REDUCED_MOTION}
  <defs>
    <linearGradient id="hdr-grad-${themeName}-${id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.indigo}" />
      <stop offset="60%" stop-color="${t.cyan}" />
      <stop offset="100%" stop-color="${t.cyan}" stop-opacity="0" />
    </linearGradient>
  </defs>
  <text x="4" y="16" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="11" font-weight="600" letter-spacing="1.4">${esc(eyebrow)}</text>
  <text x="4" y="40" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="24" font-weight="700" letter-spacing="-0.4">${esc(title)}</text>
  <rect x="4" y="49" width="220" height="2.5" rx="1.25" fill="url(#hdr-grad-${themeName}-${id})">
    <animate attributeName="width" values="140;280;140" dur="5.5s" repeatCount="indefinite" />
  </rect>
</svg>`;
}

function buildDivider(themeName, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 24" width="1200" height="24" role="presentation">
  ${REDUCED_MOTION}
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

function buildCurrentlyCard(themeName, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 210" width="580" height="210" role="img" aria-label="Currently building and learning">
  ${REDUCED_MOTION}
  <rect width="580" height="210" rx="16" fill="${t.surface}" stroke="${t.border}" />
  <circle cx="34" cy="36" r="5" fill="${t.emerald}">
    <animate attributeName="opacity" values="1;0.35;1" dur="2s" repeatCount="indefinite" />
  </circle>
  <circle cx="34" cy="36" r="9" fill="none" stroke="${t.emerald}" stroke-width="1.5" opacity="0.5">
    <animate attributeName="r" values="5;12;5" dur="2s" repeatCount="indefinite" />
    <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
  </circle>
  <text x="50" y="40" fill="${t.emerald}" font-family="${FONT_MONO}" font-size="11.5" font-weight="600" letter-spacing="1">CURRENTLY ACTIVE</text>

  <g transform="translate(28, 66)">
    <rect x="0" y="0" width="524" height="36" rx="8" fill="${t.surfaceElevated}" stroke="${t.border}" />
    <text x="14" y="23" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="12" font-weight="600">BUILDING</text>
    <text x="96" y="23" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="13.5">RouteX deterministic recovery &amp; FreightGuard audit engine</text>

    <rect x="0" y="46" width="524" height="36" rx="8" fill="${t.surfaceElevated}" stroke="${t.border}" />
    <text x="14" y="69" fill="${t.indigo}" font-family="${FONT_MONO}" font-size="12" font-weight="600">STUDYING</text>
    <text x="96" y="69" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="13.5">LangChain partner SDK validation (Anthropic &amp; Groq)</text>

    <rect x="0" y="92" width="524" height="36" rx="8" fill="${t.surfaceElevated}" stroke="${t.border}" />
    <text x="14" y="115" fill="${t.amber}" font-family="${FONT_MONO}" font-size="12" font-weight="600">PRACTICE</text>
    <text x="96" y="115" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="13.5">Daily DSA on LeetCode (200-Day Badge 2026)</text>
  </g>
</svg>`;
}

function buildTerminalCard(themeName, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 210" width="580" height="210" role="img" aria-label="Terminal whoami intro">
  ${REDUCED_MOTION}
  <defs>
    <clipPath id="term-l1-${themeName}"><rect x="28" y="60" width="520" height="24"><animate attributeName="width" values="0;520;520;0" keyTimes="0;0.18;0.9;1" dur="9s" repeatCount="indefinite" /></rect></clipPath>
    <clipPath id="term-l2-${themeName}"><rect x="28" y="96" width="520" height="24"><animate attributeName="width" values="0;0;520;520;0" keyTimes="0;0.2;0.38;0.9;1" dur="9s" repeatCount="indefinite" /></rect></clipPath>
    <clipPath id="term-l3-${themeName}"><rect x="28" y="132" width="520" height="24"><animate attributeName="width" values="0;0;520;520;0" keyTimes="0;0.42;0.6;0.9;1" dur="9s" repeatCount="indefinite" /></rect></clipPath>
  </defs>
  <rect width="580" height="210" rx="16" fill="${t.surface}" stroke="${t.border}" />
  <circle cx="30" cy="24" r="5" fill="#EF4444" opacity="0.85" />
  <circle cx="48" cy="24" r="5" fill="${t.amber}" opacity="0.85" />
  <circle cx="66" cy="24" r="5" fill="${t.emerald}" opacity="0.85" />
  <text x="290" y="28" text-anchor="middle" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="11.5">zsh — yatish@bnmit</text>
  <line x1="0" y1="44" x2="580" y2="44" stroke="${t.border}" />

  <g clip-path="url(#term-l1-${themeName})">
    <text x="28" y="76" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="13">$ whoami</text>
    <text x="108" y="76" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="13">Yatish P (@yatish-code26) · Bengaluru</text>
  </g>
  <g clip-path="url(#term-l2-${themeName})">
    <text x="28" y="112" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="13">$ edu</text>
    <text x="108" y="112" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="13">B.E. AI &amp; ML (3rd Year) · BNMIT</text>
  </g>
  <g clip-path="url(#term-l3-${themeName})">
    <text x="28" y="148" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="13">$ focus</text>
    <text x="108" y="148" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="13">AI Systems · FinTech Audit · OSS</text>
  </g>

  <text x="28" y="184" fill="${t.indigo}" font-family="${FONT_MONO}" font-size="13">$ _</text>
  <rect x="44" y="172" width="8" height="15" fill="${t.cyan}">
    <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
  </rect>
</svg>`;
}

function buildProjectCard(themeName, t, cfg) {
  const chipsSvg = cfg.chips
    .map((chip, idx) => {
      const w = chip.length * 7.6 + 20;
      const x = cfg.chips.slice(0, idx).reduce((acc, c) => acc + c.length * 7.6 + 28, 0);
      return `<rect x="${x}" y="0" width="${w}" height="24" rx="6" fill="${t.chipBg}" stroke="${t.chipBorder}" />
      <text x="${x + w / 2}" y="16" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">${esc(chip)}</text>`;
    })
    .join('\n    ');

  const aria = esc(`${cfg.title} — ${cfg.line1} ${cfg.line2}`);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 230" width="580" height="230" role="img" aria-label="${aria}">
  ${REDUCED_MOTION}
  <defs>
    <linearGradient id="card-bg-${themeName}-${cfg.id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.surface}" />
      <stop offset="100%" stop-color="${t.surfaceElevated}" />
    </linearGradient>
    <linearGradient id="card-run-${themeName}-${cfg.id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.indigo}" />
      <stop offset="50%" stop-color="${t.cyan}" />
      <stop offset="100%" stop-color="${t.amber}" />
    </linearGradient>
  </defs>
  <rect width="580" height="230" rx="16" fill="url(#card-bg-${themeName}-${cfg.id})" />
  <rect x="0.5" y="0.5" width="579" height="229" rx="15.5" fill="none" stroke="${t.border}" />
  <!-- Running-light border -->
  <rect x="1" y="1" width="578" height="228" rx="15" fill="none" stroke="url(#card-run-${themeName}-${cfg.id})" stroke-width="1.5" stroke-dasharray="180 1430" opacity="0.75">
    <animate attributeName="stroke-dashoffset" from="0" to="-1610" dur="7s" repeatCount="indefinite" />
  </rect>

  <text x="28" y="44" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="11" font-weight="600" letter-spacing="0.8">${esc(cfg.eyebrow)}</text>
  <text x="28" y="76" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="24" font-weight="700">${esc(cfg.title)}</text>
  <text x="28" y="108" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="14">${esc(cfg.line1)}</text>
  <text x="28" y="130" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="14">${esc(cfg.line2)}</text>

  <g transform="translate(28, 174)">
    ${chipsSvg}
  </g>

  <g transform="translate(430, 38)">
    ${cfg.motif(t)}
  </g>
</svg>`;
}

function buildOrbitStack(themeName, t) {
  const inner = ['Python', 'FastAPI', 'TypeScript', 'React', 'Node.js'];
  const outer = ['LangChain', 'Groq', 'PostgreSQL', 'Vite', 'Tailwind', 'pytest', 'Docker', 'Java'];

  const placeRing = (items, radius, dur, dir, color) => {
    const chips = items.map((label, idx) => {
      const angle = (idx / items.length) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const w = label.length * 7.6 + 24;
      return `<g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
        <g>
          <animateTransform attributeName="transform" type="rotate" from="${dir > 0 ? 360 : 0} 0 0" to="${dir > 0 ? 0 : 360} 0 0" dur="${dur}s" repeatCount="indefinite" />
          <rect x="${(-w / 2).toFixed(1)}" y="-13" width="${w.toFixed(1)}" height="26" rx="13" fill="${t.surfaceElevated}" stroke="${t.border}" />
          <circle cx="${(-w / 2 + 11).toFixed(1)}" cy="0" r="3" fill="${color}" />
          <text x="5" y="4" text-anchor="middle" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="11.5">${esc(label)}</text>
        </g>
      </g>`;
    }).join('\n    ');

    return `<g>
      <animateTransform attributeName="transform" type="rotate" from="${dir > 0 ? 0 : 360} 0 0" to="${dir > 0 ? 360 : 0} 0 0" dur="${dur}s" repeatCount="indefinite" />
      ${chips}
    </g>`;
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 390" width="1200" height="390" role="img" aria-label="Orbiting technology stack">
  ${REDUCED_MOTION}
  <rect width="1200" height="390" rx="18" fill="${t.surface}" stroke="${t.border}" />
  <g transform="translate(600, 195)">
    <circle cx="0" cy="0" r="98" fill="none" stroke="${t.border}" stroke-dasharray="4 6" />
    <circle cx="0" cy="0" r="162" fill="none" stroke="${t.border}" stroke-dasharray="4 6" />
    <circle cx="0" cy="0" r="34" fill="${t.surfaceElevated}" stroke="${t.cyan}" stroke-width="1.5" />
    <text x="0" y="6" text-anchor="middle" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="16" font-weight="700">YP</text>
    ${placeRing(inner, 98, 36, 1, t.cyan)}
    ${placeRing(outer, 162, 54, -1, t.indigo)}
  </g>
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
        <text x="${x + 26}" y="${y + 23}" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="13">${esc(label)}</text>`;
      x += w + 14;
      return chip;
    });
    return { svg: chips.join('\n      '), totalWidth: x };
  };

  const track1 = renderTrack(row1, 20, t.cyan);
  const track2 = renderTrack(row2, 74, t.indigo);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 132" width="1200" height="132" role="img" aria-label="Technology stack marquee">
  ${REDUCED_MOTION}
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

function buildTimeline(themeName, t) {
  const milestones = [
    { x: 110, date: 'DEC 2024', title: 'Prodothon', sub: '48h Product Sprint', color: t.indigo },
    { x: 305, date: '2025 – 2026', title: 'Hostel Java', sub: 'Student Module M1', color: t.cyan },
    { x: 500, date: 'MAR 2026', title: 'NCETT 2026', sub: 'Research Gap Analyzer', color: t.amber },
    { x: 695, date: '2026', title: 'RouteX & FreightGuard', sub: 'Meta AI & PayPal API', color: t.cyan },
    { x: 890, date: '2026 S2', title: 'Google Ambassador', sub: '#TeamGemini India', color: t.indigo },
    { x: 1085, date: '2026', title: 'Open Source', sub: 'Zulip PR #40778', color: t.amber },
  ];

  const nodes = milestones.map((m, idx) => `
    <g transform="translate(${m.x}, 98)">
      <circle cx="0" cy="0" r="7" fill="${t.surface}" stroke="${m.color}" stroke-width="3">
        <animate attributeName="r" values="6.5;9;6.5" dur="3.4s" begin="${(idx * 0.45).toFixed(2)}s" repeatCount="indefinite" />
      </circle>
      <text x="0" y="-24" text-anchor="middle" fill="${m.color}" font-family="${FONT_MONO}" font-size="11" font-weight="600">${esc(m.date)}</text>
      <text x="0" y="30" text-anchor="middle" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="14" font-weight="700">${esc(m.title)}</text>
      <text x="0" y="48" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">${esc(m.sub)}</text>
    </g>`).join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 186" width="1200" height="186" role="img" aria-label="Engineering journey timeline">
  ${REDUCED_MOTION}
  <defs>
    <linearGradient id="tl-grad-${themeName}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.indigo}" />
      <stop offset="50%" stop-color="${t.cyan}" />
      <stop offset="100%" stop-color="${t.amber}" />
    </linearGradient>
  </defs>
  <rect width="1200" height="186" rx="16" fill="${t.surface}" stroke="${t.border}" />
  <line x1="90" y1="98" x2="1110" y2="98" stroke="${t.border}" stroke-width="2" />
  <line x1="90" y1="98" x2="1110" y2="98" stroke="url(#tl-grad-${themeName})" stroke-width="2.5" stroke-dasharray="1020" stroke-dashoffset="1020">
    <animate attributeName="stroke-dashoffset" from="1020" to="0" dur="2.2s" fill="freeze" />
  </line>
  ${nodes}
</svg>`;
}

function buildOpenSourceCard(themeName, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 195" width="1200" height="195" role="img" aria-label="Open source spotlight: Zulip PR 40778">
  ${REDUCED_MOTION}
  <rect width="1200" height="195" rx="16" fill="${t.surface}" stroke="${t.border}" />
  <g transform="translate(38, 38)">
    <line x1="14" y1="16" x2="14" y2="108" stroke="${t.indigo}" stroke-width="2.5" />
    <path d="M 14 44 C 42 44, 42 76, 14 76" fill="none" stroke="${t.cyan}" stroke-width="2.5" stroke-dasharray="90" stroke-dashoffset="90">
      <animate attributeName="stroke-dashoffset" values="90;0;0;90" dur="4.5s" repeatCount="indefinite" />
    </path>
    <circle cx="14" cy="16" r="5.5" fill="${t.indigo}" />
    <circle cx="34" cy="60" r="5" fill="${t.cyan}">
      <animate attributeName="r" values="4.5;6.5;4.5" dur="2.5s" repeatCount="indefinite" />
    </circle>
    <circle cx="14" cy="108" r="5.5" fill="${t.amber}" />
  </g>

  <text x="108" y="46" fill="${t.cyan}" font-family="${FONT_MONO}" font-size="12" font-weight="600">ZULIP / ZULIP · PR #40778 · CLOSED · 4 FILES CHANGED (+46 / -4)</text>
  <text x="108" y="78" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="20" font-weight="700">emoji_picker: Prevent self-closing on touchscreens when keyboard opens</text>
  <text x="108" y="108" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="14">Fixes #28703 (continues #40337). Added iPadOS touch detection in is_mobile, guarded popover teardown</text>
  <text x="108" y="130" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="14">while a child input holds focus, and preserved the emoji picker when virtual keyboards obscure its anchor.</text>

  <rect x="108" y="148" width="110" height="24" rx="6" fill="${t.chipBg}" stroke="${t.chipBorder}" />
  <text x="163" y="164" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">TypeScript</text>
  <rect x="228" y="148" width="124" height="24" rx="6" fill="${t.chipBg}" stroke="${t.chipBorder}" />
  <text x="290" y="164" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">util.test.cjs</text>
  <rect x="362" y="148" width="112" height="24" rx="6" fill="${t.chipBg}" stroke="${t.chipBorder}" />
  <text x="418" y="164" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="11">Popper / Tippy</text>
</svg>`;
}

function buildFooter(themeName, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" width="1200" height="120" role="img" aria-label="Footer wave">
  ${REDUCED_MOTION}
  <defs>
    <linearGradient id="wave-grad-${themeName}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.indigo}" stop-opacity="0.35" />
      <stop offset="50%" stop-color="${t.cyan}" stop-opacity="0.35" />
      <stop offset="100%" stop-color="${t.amber}" stop-opacity="0.25" />
    </linearGradient>
  </defs>
  <rect width="1200" height="120" rx="16" fill="${t.surface}" stroke="${t.border}" />
  <path fill="url(#wave-grad-${themeName})">
    <animate attributeName="d" dur="8s" repeatCount="indefinite"
      values="M0,74 C240,42 420,104 640,70 C860,36 1020,96 1200,66 L1200,120 L0,120 Z;
              M0,64 C240,98 420,38 640,74 C860,102 1020,46 1200,76 L1200,120 L0,120 Z;
              M0,74 C240,42 420,104 640,70 C860,36 1020,96 1200,66 L1200,120 L0,120 Z" />
  </path>
  <text x="600" y="48" text-anchor="middle" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="16" font-weight="600">
    Bengaluru, India · Open to AI &amp; systems engineering collaborations
  </text>
</svg>`;
}

function buildPill(themeName, t, label, dotColor, iconPath) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 40" width="176" height="40" role="img" aria-label="${esc(label)}">
  ${REDUCED_MOTION}
  <defs>
    <linearGradient id="pill-acc-${themeName}-${label}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.indigo}" />
      <stop offset="100%" stop-color="${t.cyan}" />
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="175" height="39" rx="19.5" fill="${t.surface}" stroke="${t.border}" />
  <g transform="translate(18, 12)" fill="none" stroke="${dotColor}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    ${iconPath}
  </g>
  <text x="44" y="25" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="13.5" font-weight="600">${esc(label)}</text>
  <circle cx="154" cy="20" r="3" fill="${dotColor}">
    <animate attributeName="opacity" values="0.45;1;0.45" dur="2.8s" repeatCount="indefinite" />
  </circle>
  <rect x="28" y="37" width="120" height="1.5" rx="0.75" fill="url(#pill-acc-${themeName}-${label})" opacity="0.65" />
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
      <rect x="18" y="64" width="72" height="8" rx="4" fill="${t.indigo}" opacity="0.65" />
      <path d="M 28 92 L 42 104 L 84 74" fill="none" stroke="${t.cyan}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="90" stroke-dashoffset="90">
        <animate attributeName="stroke-dashoffset" values="90;0;0;90" dur="3.6s" repeatCount="indefinite" />
      </path>`,
  },
  {
    id: 'zulip',
    eyebrow: 'OPEN SOURCE · PR #40778',
    title: 'Zulip Emoji Picker',
    line1: 'Prevented emoji picker self-closing on',
    line2: 'touchscreens when virtual keyboards open.',
    chips: ['TypeScript', 'Tippy / Popper', 'util.test.cjs'],
    motif: (t) => `
      <rect x="0" y="0" width="120" height="120" rx="14" fill="${t.bg}" stroke="${t.border}" />
      <line x1="36" y1="22" x2="36" y2="98" stroke="${t.indigo}" stroke-width="2.5" />
      <path d="M 36 42 C 74 42, 74 78, 36 78" fill="none" stroke="${t.cyan}" stroke-width="2.5" stroke-dasharray="100" stroke-dashoffset="100">
        <animate attributeName="stroke-dashoffset" values="100;0;0;100" dur="4s" repeatCount="indefinite" />
      </path>
      <circle cx="36" cy="22" r="5" fill="${t.indigo}" />
      <circle cx="64" cy="60" r="5" fill="${t.cyan}" />
      <circle cx="36" cy="98" r="5" fill="${t.amber}" />`,
  },
  {
    id: 'langchain',
    eyebrow: 'OPEN SOURCE STUDY FORK',
    title: 'LangChain Fork',
    line1: 'Source-level study of Anthropic & Groq',
    line2: 'model validation and tool-calling guards.',
    chips: ['Python', 'pytest', 'ruff', 'mypy'],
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
];

const HEADERS = [
  ['currently', 'LIVE SNAPSHOT', 'Currently & Environment'],
  ['work', 'PUBLIC REPOSITORIES', 'Selected Work'],
  ['stack', 'ARCHITECTURE & TOOLING', 'Tech Stack'],
  ['journey', 'MILESTONES', 'Engineering Journey'],
  ['stats', 'TELEMETRY', 'Numbers & Cadence'],
  ['oss', 'COMMUNITY', 'Open Source Spotlight'],
  ['activity', 'REAL-TIME FEED', 'Latest Activity'],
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
  writeSvg(`currently-${themeName}.svg`, buildCurrentlyCard(themeName, t));
  writeSvg(`terminal-${themeName}.svg`, buildTerminalCard(themeName, t));
  writeSvg(`orbit-${themeName}.svg`, buildOrbitStack(themeName, t));
  writeSvg(`stack-${themeName}.svg`, buildMarquee(themeName, t));
  writeSvg(`timeline-${themeName}.svg`, buildTimeline(themeName, t));
  writeSvg(`opensource-${themeName}.svg`, buildOpenSourceCard(themeName, t));
  writeSvg(`footer-${themeName}.svg`, buildFooter(themeName, t));

  for (const cfg of CARDS) {
    writeSvg(`card-${cfg.id}-${themeName}.svg`, buildProjectCard(themeName, t, cfg));
  }
  for (const [id, eyebrow, title] of HEADERS) {
    writeSvg(`header-${id}-${themeName}.svg`, buildSectionHeader(themeName, t, id, eyebrow, title));
  }
  for (const p of PILLS) {
    writeSvg(`pill-${p.key}-${themeName}.svg`, buildPill(themeName, t, p.label, p.dot(t), p.icon));
  }
}

console.log('Generated all V3 static dark/light SVGs in assets/.');
