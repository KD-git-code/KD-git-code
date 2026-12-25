import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = join(__dirname, "..", "assets");
mkdirSync(ASSETS_DIR, { recursive: true });

// Cohesive Digital Observatory Palette (matches kd-observatory.vercel.app)
const P = {
  bg: "#111114",
  surface: "#18181B",
  border: "rgba(250,250,250,0.12)",
  borderSoft: "rgba(250,250,250,0.06)",
  text: "#FAFAFA",
  muted: "#A1A1AA",
  slate: "#64748B",
  accent: "#60A5FA",
  fontSans:
    "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  fontMono:
    "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
};

const ASCII_RAMP = " .:-=+*#%@";

function writePair(name, renderFn) {
  writeFileSync(join(ASSETS_DIR, `${name}-motion.svg`), renderFn(true), "utf8");
  writeFileSync(join(ASSETS_DIR, `${name}-still.svg`), renderFn(false), "utf8");
}

function gridPattern(id) {
  return `
    <pattern id="${id}" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(250,250,250,0.032)" stroke-width="1"/>
    </pattern>
  `;
}

/**
 * Generates a mathematically perfect, Lambertian-shaded 3D ASCII sphere
 * using explicit (x, y) coordinates per glyph so GitHub's SVG sanitizer
 * can NEVER collapse whitespace or distort the sphere.
 */
function buildAsciiSphereRows(cx, cy, radius, cellW, cellH, motion) {
  const rows = [];
  const halfRows = Math.floor(radius / cellH);
  const halfCols = Math.floor(radius / cellW);
  const lx = -0.52;
  const ly = -0.45;
  const lz = 0.72;

  for (let r = -halfRows; r <= halfRows; r++) {
    const dy = (r * cellH) / radius;
    const cells = [];
    for (let c = -halfCols; c <= halfCols; c++) {
      const dx = (c * cellW) / radius;
      const d2 = dx * dx + dy * dy;
      if (d2 > 0.96) continue;
      const dz = Math.sqrt(Math.max(0, 1 - d2));
      let diff = dx * lx + dy * ly + dz * lz;
      // Subtle latitude band modulation
      const band = Math.sin(dy * 7.5 + dx * 1.2) * 0.07;
      const lum = Math.max(0.08, Math.min(0.99, diff * 0.78 + 0.28 + band));
      const idx = Math.min(
        ASCII_RAMP.length - 1,
        Math.max(1, Math.floor(lum * (ASCII_RAMP.length - 1)))
      );
      const ch = ASCII_RAMP[idx];
      const fill =
        lum > 0.74 ? "#FAFAFA" : lum > 0.44 ? "#D4D4D8" : "#71717A";
      const opacity = (0.38 + lum * 0.6).toFixed(2);
      const px = (cx + c * cellW).toFixed(1);
      const py = (cy + r * cellH).toFixed(1);
      cells.push(
        `<text x="${px}" y="${py}" text-anchor="middle" dominant-baseline="central" fill="${fill}" opacity="${opacity}">${ch}</text>`
      );
    }

    if (cells.length > 0) {
      // Equator-outward mechanical lidar scan stagger
      const distFromEq = Math.abs(r);
      const delay = (0.28 + distFromEq * 0.055).toFixed(2);
      const cls = motion ? ` class="sphere-row" style="animation-delay:${delay}s"` : "";
      rows.push(`<g${cls}>${cells.join("")}</g>`);
    }
  }
  return rows.join("\n        ");
}

// 1. HERO BANNER (1200x340)
// Mechanical calibration entrance (reticle lock + ring trace + equator-outward lidar scan + shutter text reveal),
// then settles static with ultra-subtle ambient planet bobble & tiny star flicker.
function renderHero(motion) {
  const stars = [
    [664, 46, "·", 0], [728, 78, ".", 1.4], [798, 36, "+", 2.6],
    [1082, 54, "·", 0.8], [1136, 94, ".", 3.1], [1152, 224, "+", 1.9],
    [704, 272, ".", 2.2], [786, 298, "·", 0.5], [1054, 292, "·", 2.9],
    [1116, 266, ".", 1.1], [964, 38, ".", 3.7], [866, 304, "+", 0.3],
  ];

  const sphereSvg = buildAsciiSphereRows(924, 174, 74, 8.6, 12.2, motion);

  const css = motion
    ? `
    <style>
      /* Mechanical shutter reveals for typography */
      .shutter-1 { transform: translateY(58px); animation: shutterUp 0.72s cubic-bezier(0.16,1,0.3,1) 0.12s forwards; }
      .shutter-2 { transform: translateY(36px); animation: shutterUp 0.72s cubic-bezier(0.16,1,0.3,1) 0.32s forwards; }
      .rule-draw { stroke-dasharray: 64; stroke-dashoffset: 64; animation: drawLine 0.55s cubic-bezier(0.22,1,0.36,1) 0.28s forwards; }
      .cta-lock { opacity: 0; transform: translateX(-10px); animation: slideLock 0.6s cubic-bezier(0.16,1,0.3,1) 0.56s forwards; }

      /* Mechanical calibration reticle + ring trace */
      .reticle-spin {
        transform-origin: 924px 174px;
        opacity: 0;
        transform: rotate(-22deg) scale(1.06);
        animation: reticleLock 1.05s cubic-bezier(0.16,1,0.3,1) 0.08s forwards;
      }
      .ring-trace {
        stroke-dasharray: 980;
        stroke-dashoffset: 980;
        animation: drawLine 1.15s cubic-bezier(0.22,1,0.36,1) 0.22s forwards;
      }
      .sphere-row {
        opacity: 0;
        animation: rowLock 0.36s ease-out forwards;
      }
      .scan-sweep {
        opacity: 0;
        animation: lidarSweep 1.1s cubic-bezier(0.4,0,0.2,1) 0.24s forwards;
      }

      /* Settled ultra-subtle ambient life */
      .planet-bob { animation: gentleBob 9.5s ease-in-out 1.6s infinite; }
      .star-twinkle { animation: subtleTwinkle 6s ease-in-out infinite; }

      @keyframes shutterUp { to { transform: translateY(0); } }
      @keyframes drawLine { to { stroke-dashoffset: 0; } }
      @keyframes slideLock { to { opacity: 1; transform: translateX(0); } }
      @keyframes reticleLock {
        0% { opacity: 0; transform: rotate(-22deg) scale(1.06); }
        100% { opacity: 1; transform: rotate(0deg) scale(1); }
      }
      @keyframes rowLock {
        0% { opacity: 0; }
        60% { opacity: 1; }
        100% { opacity: 1; }
      }
      @keyframes lidarSweep {
        0% { opacity: 0; transform: translateY(-76px); }
        18% { opacity: 0.75; }
        82% { opacity: 0.65; }
        100% { opacity: 0; transform: translateY(76px); }
      }
      @keyframes gentleBob {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-2.2px); }
      }
      @keyframes subtleTwinkle {
        0%, 100% { opacity: 0.25; }
        50% { opacity: 0.68; }
      }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 340" width="1200" height="340" role="img" aria-label="Krishneal Dutta — Explore. Build. Discover.">
  <defs>
    ${gridPattern("heroGrid")}
    <radialGradient id="heroVig" cx="77%" cy="51%" r="52%">
      <stop offset="0%" stop-color="#1E2028" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#111114" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="clipHeadline"><rect x="48" y="88" width="600" height="62"/></clipPath>
    <clipPath id="clipName"><rect x="48" y="176" width="420" height="42"/></clipPath>
  </defs>
  ${css}
  <rect width="1200" height="340" rx="6" fill="${P.bg}"/>
  <rect width="1200" height="340" rx="6" fill="url(#heroGrid)"/>
  <rect width="1200" height="340" rx="6" fill="url(#heroVig)"/>
  <rect x="0.75" y="0.75" width="1198.5" height="338.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <!-- Top telemetry header -->
  <g>
    <circle cx="54" cy="44" r="3.5" fill="${P.accent}"/>
    <text x="68" y="48" fill="${P.muted}" font-family="${P.fontMono}" font-size="11.5" letter-spacing="2.4">KD // OBSERVATORY</text>
    <text x="1146" y="48" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="2">ORBITAL_STATE // LOCKED</text>
  </g>

  <!-- Left Typography: Mechanical Shutter Reveal -->
  <g clip-path="url(#clipHeadline)">
    <text x="54" y="138" fill="${P.text}" font-family="${P.fontSans}" font-size="48" font-weight="600" letter-spacing="-1.4" class="shutter-1">Explore. Build. Discover.</text>
  </g>

  <line x1="54" y1="164" x2="118" y2="164" stroke="${P.accent}" stroke-width="1.5" stroke-opacity="0.75" class="rule-draw"/>

  <g clip-path="url(#clipName)">
    <text x="54" y="206" fill="${P.muted}" font-family="${P.fontSans}" font-size="24" font-weight="400" letter-spacing="-0.3" class="shutter-2">Krishneal Dutta</text>
  </g>

  <!-- Clean Custom CTA Button (Zero Overflow) -->
  <g class="cta-lock">
    <rect x="54" y="246" width="286" height="40" rx="2" fill="${P.surface}" stroke="rgba(250,250,250,0.22)" stroke-width="1"/>
    <rect x="54" y="246" width="3" height="40" fill="${P.accent}" opacity="0.85"/>
    <text x="74" y="270" fill="${P.text}" font-family="${P.fontMono}" font-size="11.5" letter-spacing="1.7">OPEN DIGITAL OBSERVATORY</text>
    <text x="318" y="270" text-anchor="end" fill="${P.accent}" font-family="${P.fontMono}" font-size="13">↗</text>
  </g>

  <!-- Tiny softly flickering background stars -->
  <g>
    ${stars
      .map(
        ([x, y, ch, delay]) =>
          `<text x="${x}" y="${y}" fill="${P.muted}" font-family="${P.fontMono}" font-size="12" opacity="0.42" class="star-twinkle" style="animation-delay:${delay}s">${ch}</text>`
      )
      .join("\n    ")}
  </g>

  <!-- Right Side: Mechanical Calibration Reticle + Perfect ASCII Sphere + Orbital Rings -->
  <g class="planet-bob">
    <!-- Outer Mechanical Calibration Reticle -->
    <g class="reticle-spin" stroke="rgba(250,250,250,0.14)" stroke-width="1" fill="none">
      <circle cx="924" cy="174" r="108" stroke-dasharray="2 8"/>
      <!-- 4 Precision Corner Brackets -->
      <path d="M 804 82 L 804 68 L 818 68"/>
      <path d="M 1030 68 L 1044 68 L 1044 82"/>
      <path d="M 804 266 L 804 280 L 818 280"/>
      <path d="M 1030 280 L 1044 280 L 1044 266"/>
      <!-- Axis ticks -->
      <line x1="924" y1="54" x2="924" y2="66"/>
      <line x1="924" y1="282" x2="924" y2="294"/>
    </g>

    <!-- Back Orbital Ring -->
    <ellipse cx="924" cy="174" rx="184" ry="42" transform="rotate(-17 924 174)" fill="none" stroke="rgba(148,163,184,0.28)" stroke-width="1.1" class="ring-trace"/>
    <ellipse cx="924" cy="174" rx="148" ry="32" transform="rotate(-17 924 174)" fill="none" stroke="rgba(96,165,250,0.34)" stroke-width="1" class="ring-trace"/>

    <!-- Mathematically Perfect 3D Shaded ASCII Sphere -->
    <g font-family="${P.fontMono}" font-size="11">
      ${sphereSvg}
    </g>

    <!-- One-time mechanical lidar sweep across sphere during boot -->
    ${motion ? `<line x1="842" y1="174" x2="1006" y2="174" stroke="${P.accent}" stroke-width="1.2" class="scan-sweep"/>` : ""}

    <!-- Front Orbital Arc Highlight + Moons -->
    <path d="M 748 228 A 184 42 -17 0 0 1100 120" fill="none" stroke="rgba(250,250,250,0.44)" stroke-width="1.1" class="ring-trace"/>
    <circle cx="1074" cy="128" r="3.8" fill="${P.text}"/>
    <circle cx="776" cy="220" r="2.6" fill="${P.accent}"/>
  </g>
</svg>`;
}

// 2. FULL-WIDTH FLAGSHIP: ADVANCED NIDS (1200x290)
function renderNids(motion) {
  const datasets = [
    ["NF-UNSW-NB15-v3", 78],
    ["NF-ToN-IoT-v3", 112],
    ["NF-BoT-IoT-v3", 146],
    ["NF-CSE-CIC-2018", 180],
  ];

  const css = motion
    ? `
    <style>
      .flow-line { stroke-dasharray: 6 6; animation: dashFlow 2.6s linear infinite; }
      .pulse-node { animation: nodePulse 3.2s ease-in-out infinite; }
      .shield-ring { animation: shieldBreath 4s ease-in-out infinite; }
      @keyframes dashFlow { to { stroke-dashoffset: -24; } }
      @keyframes nodePulse { 0%,100% { opacity: 0.45; } 50% { opacity: 1; } }
      @keyframes shieldBreath { 0%,100% { stroke-opacity: 0.3; } 50% { stroke-opacity: 0.85; } }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 290" width="1200" height="290" role="img" aria-label="Advanced NIDS — Live telemetry, neural detection, and active defense harness">
  <defs>${gridPattern("nidsGrid")}</defs>
  ${css}
  <rect width="1200" height="290" rx="6" fill="${P.bg}"/>
  <rect width="1200" height="290" rx="6" fill="url(#nidsGrid)"/>
  <rect x="0.75" y="0.75" width="1198.5" height="288.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <text x="40" y="38" fill="${P.text}" font-family="${P.fontMono}" font-size="11" letter-spacing="2">00 // ACTIVE FLAGSHIP</text>
  <text x="1160" y="38" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="11" letter-spacing="2">TELEMETRY → DETECTION → RESPONSE HARNESS</text>

  ${datasets
    .map(
      ([label, y], idx) => `
    <rect x="44" y="${y - 16}" width="184" height="24" rx="2" fill="${P.surface}" stroke="${P.border}"/>
    <text x="58" y="${y}" fill="${P.muted}" font-family="${P.fontMono}" font-size="10.5">${label}</text>
    <path d="M 228 ${y - 4} C 310 ${y - 4}, 320 128, 396 128" fill="none" stroke="${idx === 1 ? P.accent : "rgba(161,161,170,0.35)"}" stroke-width="1.2" class="flow-line"/>
  `
    )
    .join("")}

  <rect x="396" y="74" width="270" height="108" rx="3" fill="${P.surface}" stroke="rgba(250,250,250,0.22)"/>
  <text x="414" y="98" fill="${P.accent}" font-family="${P.fontMono}" font-size="10" letter-spacing="1.8">DETECTION ENGINE</text>
  <text x="414" y="122" fill="${P.text}" font-family="${P.fontMono}" font-size="12">NEURAL + UNSUPERVISED</text>
  <text x="414" y="144" fill="${P.muted}" font-family="${P.fontMono}" font-size="10.5">CROSS-DATASET GENERALIZATION</text>
  <text x="414" y="164" fill="${P.slate}" font-family="${P.fontMono}" font-size="10">LIVE STREAM // ANOMALY SCORING</text>

  <line x1="666" y1="128" x2="778" y2="128" stroke="${P.accent}" stroke-width="1.4" class="flow-line"/>
  <circle cx="722" cy="128" r="3.5" fill="${P.text}" class="pulse-node"/>

  <rect x="778" y="64" width="378" height="128" rx="3" fill="${P.surface}" stroke="${P.accent}" stroke-opacity="0.5" class="shield-ring"/>
  <circle cx="798" cy="88" r="3.5" fill="${P.accent}" class="pulse-node"/>
  <text x="812" y="92" fill="${P.text}" font-family="${P.fontMono}" font-size="11" letter-spacing="1.6">ACTIVE RESPONSE HARNESS</text>
  <text x="798" y="118" fill="${P.muted}" font-family="${P.fontMono}" font-size="10.5">[01] LIVE ATTACK-DENSE LAB TELEMETRY</text>
  <text x="798" y="140" fill="${P.muted}" font-family="${P.fontMono}" font-size="10.5">[02] DECOUPLED SAFETY-SHIELDED POLICY</text>
  <text x="798" y="162" fill="${P.text}" font-family="${P.fontMono}" font-size="10.5">[03] STATUS :: CONTAINMENT ACTIVE</text>

  <text x="40" y="246" fill="${P.text}" font-family="${P.fontSans}" font-size="30" font-weight="600" letter-spacing="-0.8">Advanced NIDS</text>
  <text x="40" y="268" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.6">PYTHON · PYTORCH · NETFLOW V3 (4 DATASETS) · LIVE TELEMETRY · ACTIVE DEFENSE HARNESS</text>
  <text x="1160" y="252" text-anchor="end" fill="${P.muted}" font-family="${P.fontMono}" font-size="18">↗</text>
</svg>`;
}

// 3. SQUARE CARD 01: RSNA 2026 KNEE MRI (520x460)
// Unique GitHub composition: Centered Dual-Scale (180mm + 110mm) ROI Target Reticle + Calibration Stack
function renderRsna(motion) {
  const mriRows = [
    "00012221000",
    "00123432100",
    "01235653210",
    "01246654210",
    "00135543100",
    "00123432100",
    "00012221000",
  ];
  const css = motion
    ? `
    <style>
      .scan-y { animation: scanY 4.2s ease-in-out infinite; }
      .roi-pulse { animation: roiBreath 3.6s ease-in-out infinite; }
      .nn-flow { stroke-dasharray: 4 5; animation: flowDown 2s linear infinite; }
      @keyframes scanY { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(96px); } }
      @keyframes roiBreath { 0%,100% { stroke-opacity: 0.4; } 50% { stroke-opacity: 0.95; } }
      @keyframes flowDown { to { stroke-dashoffset: -18; } }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 460" width="520" height="460" role="img" aria-label="RSNA 2026 Knee MRI">
  <defs>${gridPattern("rsnaGrid")}</defs>
  ${css}
  <rect width="520" height="460" rx="6" fill="${P.bg}"/>
  <rect width="520" height="460" rx="6" fill="url(#rsnaGrid)"/>
  <rect x="0.75" y="0.75" width="518.5" height="458.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <text x="30" y="38" fill="${P.text}" font-family="${P.fontMono}" font-size="11" letter-spacing="1.8">01 // ACTIVE</text>
  <text x="490" y="38" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.6">ENSEMBLING &amp; CALIBRATION</text>

  <!-- Centered Dual-Scale MRI Reticle -->
  <g transform="translate(174, 84)">
    <!-- 180mm Outer FOV Frame -->
    <rect x="-20" y="-12" width="212" height="128" fill="none" stroke="rgba(250,250,250,0.12)" stroke-dasharray="3 3"/>
    <text x="-16" y="-18" fill="${P.slate}" font-family="${P.fontMono}" font-size="8.5">180mm FOV</text>

    <!-- Dot Matrix -->
    ${mriRows
      .map((row, r) =>
        row
          .split("")
          .map((ch, c) => {
            const v = Number(ch);
            const fill =
              v >= 5 ? "#FAFAFA" : v >= 3 ? "#64748B" : v >= 1 ? "#27272A" : "rgba(255,255,255,0.04)";
            return `<rect x="${c * 15}" y="${r * 15}" width="11" height="11" rx="1.5" fill="${fill}"/>`;
          })
          .join("")
      )
      .join("")}

    <!-- 110mm Inner ROI Lock -->
    <rect x="30" y="16" width="104" height="72" fill="none" stroke="${P.accent}" stroke-width="1.2" class="roi-pulse"/>
    <text x="134" y="102" text-anchor="end" fill="${P.accent}" font-family="${P.fontMono}" font-size="8.5">110mm ROI</text>
    <line x1="-12" y1="2" x2="184" y2="2" stroke="${P.accent}" stroke-width="1.2" opacity="0.85" class="scan-y"/>
  </g>

  <!-- Vertical Neural Forward-Prop Connectors -->
  <g stroke="rgba(161,161,170,0.35)" stroke-width="1">
    <line x1="210" y1="204" x2="176" y2="256" class="nn-flow"/>
    <line x1="260" y1="204" x2="260" y2="256" stroke="${P.accent}" class="nn-flow"/>
    <line x1="310" y1="204" x2="344" y2="256" class="nn-flow"/>
  </g>

  <!-- Calibrated Ensemble Stage -->
  <g transform="translate(64, 256)" font-family="${P.fontMono}">
    <rect x="0" y="0" width="392" height="62" rx="2" fill="${P.surface}" stroke="${P.border}"/>
    <text x="16" y="22" fill="${P.text}" font-size="10.5">OOF CALIBRATED ENSEMBLE</text>
    <text x="376" y="22" text-anchor="end" fill="${P.accent}" font-size="10">12 FINDINGS</text>
    <rect x="16" y="34" width="360" height="8" fill="rgba(255,255,255,0.06)"/>
    <rect x="16" y="34" width="292" height="8" fill="${P.text}" opacity="0.85"/>
    <rect x="16" y="34" width="164" height="8" fill="${P.accent}" opacity="0.75"/>
    <text x="16" y="55" fill="${P.slate}" font-size="8.5">CNN + VIT · SLOTMAXATTN · ASL + FOCAL TVERSKY · W&amp;B OOF</text>
  </g>

  <text x="30" y="394" fill="${P.text}" font-family="${P.fontSans}" font-size="28" font-weight="600" letter-spacing="-0.7">RSNA 2026 Knee MRI</text>
  <text x="30" y="422" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.4">PYTORCH · DUAL-SCALE ROI · OOF ENSEMBLE</text>
  <text x="490" y="398" text-anchor="end" fill="${P.muted}" font-family="${P.fontMono}" font-size="18">↗</text>
</svg>`;
}

// 4. SQUARE CARD 02: LOOPED OPTIMIZERS (520x460)
// Unique GitHub composition: Circular Recurrent Weight-Sharing Orbital Loop + Residual Core
function renderLooped(motion) {
  const css = motion
    ? `
    <style>
      .loop-spin { stroke-dasharray: 10 8; animation: dashLoop 2.8s linear infinite; }
      .core-pulse { animation: coreBreath 3.4s ease-in-out infinite; }
      @keyframes dashLoop { to { stroke-dashoffset: -36; } }
      @keyframes coreBreath { 0%,100% { stroke-opacity: 0.35; } 50% { stroke-opacity: 0.95; } }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 460" width="520" height="460" role="img" aria-label="Looped Optimizers">
  <defs>${gridPattern("loopGrid")}</defs>
  ${css}
  <rect width="520" height="460" rx="6" fill="${P.bg}"/>
  <rect width="520" height="460" rx="6" fill="url(#loopGrid)"/>
  <rect x="0.75" y="0.75" width="518.5" height="458.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <text x="30" y="38" fill="${P.text}" font-family="${P.fontMono}" font-size="11" letter-spacing="1.8">02 // ACTIVE</text>
  <text x="490" y="38" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.6">DEPTH → RECURRENCE</text>

  <!-- Centered Circular Recurrent Loop -->
  <g transform="translate(260, 196)">
    <circle cx="0" cy="0" r="102" fill="none" stroke="rgba(250,250,250,0.1)" stroke-width="1"/>
    <circle cx="0" cy="0" r="78" fill="none" stroke="${P.accent}" stroke-width="1.4" class="loop-spin"/>
    <circle cx="0" cy="0" r="46" fill="${P.surface}" stroke="rgba(250,250,250,0.28)" stroke-width="1.2" class="core-pulse"/>

    <!-- 4 Shared-Weight Cardinal Nodes -->
    <g font-family="${P.fontMono}" font-size="10" text-anchor="middle">
      <rect x="-24" y="-114" width="48" height="22" rx="2" fill="${P.surface}" stroke="${P.border}"/>
      <text x="0" y="-99" fill="${P.text}">L(t)</text>

      <rect x="82" y="-11" width="48" height="22" rx="2" fill="${P.surface}" stroke="${P.accent}"/>
      <text x="106" y="4" fill="${P.accent}">F_θ</text>

      <rect x="-28" y="92" width="56" height="22" rx="2" fill="${P.surface}" stroke="${P.border}"/>
      <text x="0" y="107" fill="${P.text}">L(t+1)</text>

      <rect x="-130" y="-11" width="48" height="22" rx="2" fill="${P.surface}" stroke="${P.border}"/>
      <text x="-106" y="4" fill="${P.muted}">ΔH ↘</text>

      <text x="0" y="-3" fill="${P.text}" font-size="12">θ_shared</text>
      <text x="0" y="14" fill="${P.slate}" font-size="9">K = 8 LOOPS</text>
    </g>
  </g>

  <text x="30" y="394" fill="${P.text}" font-family="${P.fontSans}" font-size="28" font-weight="600" letter-spacing="-0.7">Looped Optimizers</text>
  <text x="30" y="422" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.4">PYTORCH · RECURRENT DEPTH · LEARNED UPDATES</text>
  <text x="490" y="398" text-anchor="end" fill="${P.muted}" font-family="${P.fontMono}" font-size="18">↗</text>
</svg>`;
}

// 5. SQUARE CARD 03: BAH'26 EXOPLANET (520x460)
// Unique GitHub composition: Centered Keplerian Transit Dial + Synchronized Flux Dip
function renderExoplanet(motion) {
  const css = motion
    ? `
    <style>
      .planet-sweep { animation: sweepX 6.4s ease-in-out infinite; }
      @keyframes sweepX {
        0%, 100% { transform: translateX(-86px); }
        50% { transform: translateX(86px); }
      }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 460" width="520" height="460" role="img" aria-label="BAH'26 Exoplanet Detection">
  <defs>${gridPattern("exoGrid")}</defs>
  ${css}
  <rect width="520" height="460" rx="6" fill="${P.bg}"/>
  <rect width="520" height="460" rx="6" fill="url(#exoGrid)"/>
  <rect x="0.75" y="0.75" width="518.5" height="458.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <text x="30" y="38" fill="${P.muted}" font-family="${P.fontMono}" font-size="11" letter-spacing="1.8">03 // BACKBURNER</text>
  <text x="490" y="38" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.6">TRANSIT → LIGHTCURVE</text>

  <!-- Centered Keplerian Star + Orbit -->
  <g transform="translate(260, 152)">
    <circle cx="0" cy="0" r="82" fill="none" stroke="rgba(250,250,250,0.07)" stroke-dasharray="2 6"/>
    <ellipse cx="0" cy="0" rx="116" ry="28" fill="none" stroke="${P.slate}" stroke-dasharray="3 3"/>
    <circle cx="0" cy="0" r="34" fill="${P.surface}" stroke="${P.text}" stroke-width="1.4"/>
    <circle cx="0" cy="0" r="18" fill="rgba(148,163,184,0.2)"/>
    <circle cx="0" cy="8" r="6" fill="${P.accent}" class="planet-sweep"/>
  </g>

  <!-- Photometric Light-Curve Below -->
  <g transform="translate(64, 248)" font-family="${P.fontMono}">
    <path d="M 0 18 L 138 18 C 154 18 160 66 196 66 C 232 66 238 18 254 18 L 392 18" fill="none" stroke="${P.text}" stroke-width="1.5"/>
    <line x1="0" y1="80" x2="392" y2="80" stroke="${P.border}"/>
    <circle cx="196" cy="66" r="4" fill="${P.accent}"/>
    <text x="0" y="98" fill="${P.slate}" font-size="9">TESS 2-MIN CADENCE · BLS PERIOD SEARCH · ON HOLD</text>
  </g>

  <text x="30" y="394" fill="${P.text}" font-family="${P.fontSans}" font-size="28" font-weight="600" letter-spacing="-0.7">BAH'26 Exoplanet</text>
  <text x="30" y="422" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.4">LIGHTKURVE · ASTROQUERY · MULTI-VIEW ML</text>
  <text x="490" y="398" text-anchor="end" fill="${P.muted}" font-family="${P.fontMono}" font-size="18">↗</text>
</svg>`;
}

// 6. SQUARE CARD 04: TASKDASH (520x460)
// Unique GitHub composition: Centered Desktop Workbench Frame + SQLCipher Vault Block
function renderTaskDash(motion) {
  const css = motion
    ? `
    <style>
      .caret { animation: blink 1.1s step-end infinite; }
      @keyframes blink { 50% { opacity: 0; } }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 460" width="520" height="460" role="img" aria-label="TaskDash">
  <defs>${gridPattern("tdGrid")}</defs>
  ${css}
  <rect width="520" height="460" rx="6" fill="${P.bg}"/>
  <rect width="520" height="460" rx="6" fill="url(#tdGrid)"/>
  <rect x="0.75" y="0.75" width="518.5" height="458.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <text x="30" y="38" fill="${P.text}" font-family="${P.fontMono}" font-size="11" letter-spacing="1.8">04 // SHIPPED v1.1.0</text>
  <text x="490" y="38" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.6">CAPTURE → SQLCIPHER</text>

  <!-- Centered Desktop Window Frame -->
  <g transform="translate(48, 86)" font-family="${P.fontMono}">
    <rect x="0" y="0" width="424" height="232" rx="3" fill="${P.surface}" stroke="${P.border}"/>
    <!-- Window Chrome Bar -->
    <line x1="0" y1="28" x2="424" y2="28" stroke="${P.border}"/>
    <circle cx="16" cy="14" r="3" fill="${P.slate}"/>
    <circle cx="28" cy="14" r="3" fill="${P.slate}"/>
    <text x="410" y="18" text-anchor="end" fill="${P.slate}" font-size="9">WIN+CTRL++ · LOCAL VAULT</text>

    <!-- Quick-Add Bar -->
    <rect x="18" y="44" width="388" height="32" rx="2" fill="${P.bg}" stroke="rgba(250,250,250,0.2)"/>
    <text x="30" y="64" fill="${P.muted}" font-size="10.5">&gt; add <tspan fill="${P.text}">calibrate rsna fold-5</tspan></text>
    <rect x="220" y="54" width="6" height="12" fill="${P.accent}" class="caret"/>

    <!-- Checklist & Progress Gauges -->
    <g transform="translate(18, 94)" font-size="10">
      <text x="0" y="12" fill="${P.text}">▸ SQLCipher AES-256 Vault</text>
      <text x="388" y="12" text-anchor="end" fill="${P.accent}">LOCKED</text>
      <rect x="0" y="20" width="388" height="5" fill="rgba(255,255,255,0.06)"/>
      <rect x="0" y="20" width="388" height="5" fill="${P.accent}" opacity="0.75"/>

      <text x="0" y="52" fill="${P.muted}">· Split-View Inline Checklists</text>
      <text x="388" y="52" text-anchor="end" fill="${P.slate}">84%</text>
      <rect x="0" y="60" width="388" height="5" fill="rgba(255,255,255,0.06)"/>
      <rect x="0" y="60" width="326" height="5" fill="${P.text}" opacity="0.7"/>

      <text x="0" y="92" fill="${P.muted}">· Skia Hardware-Accelerated UI</text>
      <text x="388" y="92" text-anchor="end" fill="${P.slate}">92%</text>
      <rect x="0" y="100" width="388" height="5" fill="rgba(255,255,255,0.06)"/>
      <rect x="0" y="100" width="356" height="5" fill="${P.slate}"/>
    </g>
  </g>

  <text x="30" y="394" fill="${P.text}" font-family="${P.fontSans}" font-size="28" font-weight="600" letter-spacing="-0.7">TaskDash</text>
  <text x="30" y="422" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.4">C# · .NET 8 · WPF · SQLITE + SQLCIPHER</text>
  <text x="490" y="398" text-anchor="end" fill="${P.muted}" font-family="${P.fontMono}" font-size="18">↗</text>
</svg>`;
}

// 7. ANIMATED FOOTER BANNER (1200x120)
function renderFooter(motion) {
  const css = motion
    ? `
    <style>
      .wave-drift { stroke-dasharray: 8 6; animation: waveShift 3.5s linear infinite; }
      @keyframes waveShift { to { stroke-dashoffset: -28; } }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" width="1200" height="120" role="img" aria-label="Transmission — krishnealdutta20@gmail.com">
  <defs>${gridPattern("footGrid")}</defs>
  ${css}
  <rect width="1200" height="120" rx="6" fill="${P.bg}"/>
  <rect width="1200" height="120" rx="6" fill="url(#footGrid)"/>
  <rect x="0.75" y="0.75" width="1198.5" height="118.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <circle cx="44" cy="46" r="3.5" fill="${P.accent}"/>
  <text x="58" y="50" fill="${P.muted}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="2">TRANSMISSION // 1420.4 MHz</text>
  <text x="44" y="84" fill="${P.text}" font-family="${P.fontSans}" font-size="20" font-weight="500">Open to research collaborations &amp; technical builds.</text>

  <path d="M 550 60 Q 590 34 630 60 T 710 60 T 790 60 T 870 60" fill="none" stroke="rgba(250,250,250,0.45)" stroke-width="1.3" class="wave-drift"/>

  <text x="1156" y="52" text-anchor="end" fill="${P.text}" font-family="${P.fontMono}" font-size="12">krishnealdutta20@gmail.com  ↗</text>
  <text x="1156" y="76" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5">kd-observatory.vercel.app</text>
</svg>`;
}

writePair("hero", renderHero);
writePair("nids", renderNids);
writePair("rsna", renderRsna);
writePair("looped", renderLooped);
writePair("exoplanet", renderExoplanet);
writePair("taskdash", renderTaskDash);
writePair("footer", renderFooter);

console.log("Regenerated 14 Observatory SVG assets (perfect sphere + mechanical hero + 520x460 square cards)");
