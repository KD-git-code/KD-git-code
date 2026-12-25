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
  border: "rgba(250,250,250,0.11)",
  borderSoft: "rgba(250,250,250,0.06)",
  text: "#FAFAFA",
  muted: "#A1A1AA",
  slate: "#64748B",
  accent: "#60A5FA",
  accentSoft: "rgba(96,165,250,0.28)",
  fontSans: "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  fontMono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
};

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

// 1. HERO BANNER (1200x340)
// Animates in once and settles, then keeps an ultra-subtle planet bobble & tiny star flicker.
// Shows ONLY: KD // OBSERVATORY, "Explore. Build. Discover.", "Krishneal Dutta", and Observatory CTA.
function renderHero(motion) {
  const stars = [
    [680, 48, "·", 0], [742, 82, ".", 1.4], [812, 38, "+", 2.6],
    [1068, 56, "·", 0.8], [1124, 96, ".", 3.1], [1148, 212, "+", 1.9],
    [712, 268, ".", 2.2], [790, 294, "·", 0.5], [1044, 286, "·", 2.9],
    [1106, 260, ".", 1.1], [960, 44, ".", 3.7], [860, 298, "+", 0.3],
  ];

  // Crisp Fibonacci-inspired ASCII planet rows
  const planetRows = [
    "        .:-=+*%#=.        ",
    "     .:-=+*#%@@@@%+:      ",
    "   .:-=+*#%@@@@@@@@@#:    ",
    "  .-=+*#%@@@@@@%%@@@@@+   ",
    "  -=+*#%@@@@%#*++*%@@@@=  ",
    "  =+*#%@@@@#*+===+*#@@@#  ",
    "  =*#%@@@@%*+==--=+*%@@%  ",
    "  .*#%@@@@@#+==--=+#@@@=  ",
    "   :+%@@@@@@#*+++*#@@@+   ",
    "    .-#%@@@@@@@@@@@@#:    ",
    "      .:=*#%%@@%%*=-      ",
    "          ..::::..        ",
  ];

  const css = motion
    ? `
    <style>
      .reveal-1 { opacity: 0; animation: fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) 0.1s forwards; }
      .reveal-2 { opacity: 0; animation: fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) 0.3s forwards; }
      .reveal-3 { opacity: 0; animation: fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) 0.5s forwards; }
      .planet-enter { opacity: 0; animation: fadeIn 1.1s ease-out 0.25s forwards; }
      .planet-bob { animation: gentleBob 9s ease-in-out 1.4s infinite; }
      .star-twinkle { animation: subtleTwinkle 5.5s ease-in-out infinite; }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes gentleBob {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-2.4px); }
      }
      @keyframes subtleTwinkle {
        0%, 100% { opacity: 0.28; }
        50% { opacity: 0.72; }
      }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 340" width="1200" height="340" role="img" aria-label="Krishneal Dutta — Explore. Build. Discover.">
  <defs>
    ${gridPattern("heroGrid")}
    <radialGradient id="heroVig" cx="76%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#1E2028" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#111114" stop-opacity="0"/>
    </radialGradient>
  </defs>
  ${css}
  <rect width="1200" height="340" rx="6" fill="${P.bg}"/>
  <rect width="1200" height="340" rx="6" fill="url(#heroGrid)"/>
  <rect width="1200" height="340" rx="6" fill="url(#heroVig)"/>
  <rect x="0.75" y="0.75" width="1198.5" height="338.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <!-- Top telemetry header -->
  <g class="reveal-1">
    <circle cx="54" cy="46" r="3.5" fill="${P.accent}"/>
    <text x="68" y="50" fill="${P.muted}" font-family="${P.fontMono}" font-size="11.5" letter-spacing="2.4">KD // OBSERVATORY</text>
    <text x="1146" y="50" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="2">ORBITAL_STATE // LIVE</text>
  </g>

  <!-- Left Copy: ONLY 3-word tagline + Full Name + Observatory CTA -->
  <g class="reveal-2">
    <text x="54" y="138" fill="${P.text}" font-family="${P.fontSans}" font-size="48" font-weight="600" letter-spacing="-1.4">Explore. Build. Discover.</text>
    <line x1="54" y1="162" x2="112" y2="162" stroke="${P.accent}" stroke-width="1.5" stroke-opacity="0.7"/>
    <text x="54" y="206" fill="${P.muted}" font-family="${P.fontSans}" font-size="24" font-weight="400" letter-spacing="-0.3">Krishneal Dutta</text>
  </g>

  <!-- CTA Pill -->
  <g class="reveal-3">
    <rect x="54" y="246" width="332" height="40" rx="2" fill="${P.surface}" stroke="rgba(250,250,250,0.22)" stroke-width="1"/>
    <text x="74" y="270" fill="${P.text}" font-family="${P.fontMono}" font-size="11.5" letter-spacing="1.6">ENTER OBSERVATORY  ↗</text>
    <text x="242" y="270" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5">kd-observatory.vercel.app</text>
  </g>

  <!-- Tiny softly flickering background stars -->
  <g>
    ${stars
      .map(
        ([x, y, ch, delay]) =>
          `<text x="${x}" y="${y}" fill="${P.muted}" font-family="${P.fontMono}" font-size="12" opacity="0.45" class="star-twinkle" style="animation-delay:${delay}s">${ch}</text>`
      )
      .join("\n    ")}
  </g>

  <!-- Right Side: ASCII Planet & Tilted Orbital Rings -->
  <g class="planet-enter">
    <g class="planet-bob">
      <!-- Back orbital ring -->
      <ellipse cx="928" cy="176" rx="188" ry="44" transform="rotate(-18 928 176)" fill="none" stroke="rgba(148,163,184,0.26)" stroke-width="1.2" stroke-dasharray="3 4"/>
      <ellipse cx="928" cy="176" rx="154" ry="34" transform="rotate(-18 928 176)" fill="none" stroke="rgba(96,165,250,0.28)" stroke-width="1"/>

      <!-- ASCII Planet Body -->
      <g font-family="${P.fontMono}" font-size="11.5" xml:space="preserve">
        ${planetRows
          .map((row, idx) => {
            const y = 104 + idx * 13.5;
            const fill = idx < 4 ? "#FAFAFA" : idx < 8 ? "#D4D4D8" : "#94A3B8";
            return `<text x="836" y="${y}" fill="${fill}" opacity="${idx < 9 ? 0.9 : 0.72}">${row}</text>`;
          })
          .join("\n        ")}
      </g>

      <!-- Front orbital arc highlight + tiny moon -->
      <path d="M 750 232 A 188 44 -18 0 0 1106 120" fill="none" stroke="rgba(250,250,250,0.42)" stroke-width="1.1" stroke-dasharray="5 3"/>
      <circle cx="1076" cy="130" r="4" fill="${P.text}"/>
      <circle cx="776" cy="224" r="2.5" fill="${P.accent}"/>
    </g>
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

  <!-- Top meta -->
  <text x="40" y="38" fill="${P.text}" font-family="${P.fontMono}" font-size="11" letter-spacing="2">00 // ACTIVE FLAGSHIP</text>
  <text x="1160" y="38" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="11" letter-spacing="2">TELEMETRY → DETECTION → RESPONSE HARNESS</text>

  <!-- Stage 1: 4 NetFlow v3 Datasets -->
  ${datasets
    .map(
      ([label, y], idx) => `
    <rect x="44" y="${y - 16}" width="184" height="24" rx="2" fill="${P.surface}" stroke="${P.border}"/>
    <text x="58" y="${y}" fill="${P.muted}" font-family="${P.fontMono}" font-size="10.5">${label}</text>
    <path d="M 228 ${y - 4} C 310 ${y - 4}, 320 128, 396 128" fill="none" stroke="${idx === 1 ? P.accent : "rgba(161,161,170,0.35)"}" stroke-width="1.2" class="flow-line"/>
  `
    )
    .join("")}

  <!-- Stage 2: Neural + Unsupervised Detection Core -->
  <rect x="396" y="74" width="270" height="108" rx="3" fill="${P.surface}" stroke="rgba(250,250,250,0.22)"/>
  <text x="414" y="98" fill="${P.accent}" font-family="${P.fontMono}" font-size="10" letter-spacing="1.8">DETECTION ENGINE</text>
  <text x="414" y="122" fill="${P.text}" font-family="${P.fontMono}" font-size="12">NEURAL + UNSUPERVISED</text>
  <text x="414" y="144" fill="${P.muted}" font-family="${P.fontMono}" font-size="10.5">CROSS-DATASET GENERALIZATION</text>
  <text x="414" y="164" fill="${P.slate}" font-family="${P.fontMono}" font-size="10">LIVE STREAM // ANOMALY SCORING</text>

  <!-- Link to Stage 3 -->
  <line x1="666" y1="128" x2="778" y2="128" stroke="${P.accent}" stroke-width="1.4" class="flow-line"/>
  <circle cx="722" cy="128" r="3.5" fill="${P.text}" class="pulse-node"/>

  <!-- Stage 3: Active Safety-Shielded Response Harness -->
  <rect x="778" y="64" width="378" height="128" rx="3" fill="${P.surface}" stroke="${P.accent}" stroke-opacity="0.5" class="shield-ring"/>
  <circle cx="798" cy="88" r="3.5" fill="${P.accent}" class="pulse-node"/>
  <text x="812" y="92" fill="${P.text}" font-family="${P.fontMono}" font-size="11" letter-spacing="1.6">ACTIVE RESPONSE HARNESS</text>
  <text x="798" y="118" fill="${P.muted}" font-family="${P.fontMono}" font-size="10.5">[01] LIVE ATTACK-DENSE LAB TELEMETRY</text>
  <text x="798" y="140" fill="${P.muted}" font-family="${P.fontMono}" font-size="10.5">[02] DECOUPLED SAFETY-SHIELDED POLICY</text>
  <text x="798" y="162" fill="${P.text}" font-family="${P.fontMono}" font-size="10.5">[03] STATUS :: CONTAINMENT ACTIVE</text>

  <!-- Footer title & stack -->
  <text x="40" y="246" fill="${P.text}" font-family="${P.fontSans}" font-size="30" font-weight="600" letter-spacing="-0.8">Advanced NIDS</text>
  <text x="40" y="268" fill="${P.slate}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.6">PYTHON · PYTORCH · NETFLOW V3 (4 DATASETS) · LIVE TELEMETRY · ACTIVE DEFENSE HARNESS</text>
  <text x="1160" y="252" text-anchor="end" fill="${P.muted}" font-family="${P.fontMono}" font-size="18">↗</text>
</svg>`;
}

// 3. CARD 01: RSNA 2026 KNEE MRI (580x320)
function renderRsna(motion) {
  const mriRows = [
    "0012332100",
    "0123443210",
    "1234664321",
    "1246654321",
    "0134543210",
    "0012332100",
  ];
  const css = motion
    ? `
    <style>
      .scan-bar { animation: scanY 3.6s ease-in-out infinite; }
      .nn-pulse { stroke-dasharray: 4 5; animation: dashFlow 2.2s linear infinite; }
      @keyframes scanY { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(72px); } }
      @keyframes dashFlow { to { stroke-dashoffset: -18; } }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 320" width="580" height="320" role="img" aria-label="RSNA 2026 Knee Abnormality Detection">
  <defs>${gridPattern("rsnaGrid")}</defs>
  ${css}
  <rect width="580" height="320" rx="6" fill="${P.bg}"/>
  <rect width="580" height="320" rx="6" fill="url(#rsnaGrid)"/>
  <rect x="0.75" y="0.75" width="578.5" height="318.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <text x="28" y="34" fill="${P.text}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.8">01 // ACTIVE</text>
  <text x="552" y="34" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="10" letter-spacing="1.6">ENSEMBLING &amp; CALIBRATION</text>

  <!-- MRI Dot Matrix -->
  <g transform="translate(36, 78)">
    ${mriRows
      .map((row, r) =>
        row
          .split("")
          .map((ch, c) => {
            const v = Number(ch);
            const fill =
              v >= 5 ? "#FAFAFA" : v >= 3 ? "#64748B" : v >= 1 ? "#27272A" : "rgba(255,255,255,0.04)";
            return `<rect x="${c * 13}" y="${r * 13}" width="10" height="10" rx="1" fill="${fill}"/>`;
          })
          .join("")
      )
      .join("")}
    <line x1="-4" y1="4" x2="132" y2="4" stroke="${P.accent}" stroke-width="1.4" class="scan-bar"/>
    <text x="0" y="96" fill="${P.slate}" font-family="${P.fontMono}" font-size="9">180mm + 110mm ROI</text>
  </g>

  <!-- Mini Neural Thread -->
  <g stroke="rgba(161,161,170,0.28)" stroke-width="1">
    <line x1="184" y1="96" x2="256" y2="88" class="nn-pulse"/>
    <line x1="184" y1="118" x2="256" y2="118" stroke="${P.accent}" class="nn-pulse"/>
    <line x1="184" y1="140" x2="256" y2="148" class="nn-pulse"/>
    <line x1="256" y1="88" x2="328" y2="104" class="nn-pulse"/>
    <line x1="256" y1="118" x2="328" y2="118" stroke="${P.accent}" class="nn-pulse"/>
    <line x1="256" y1="148" x2="328" y2="136" class="nn-pulse"/>
  </g>
  <circle cx="256" cy="88" r="3.5" fill="${P.surface}" stroke="${P.muted}"/>
  <circle cx="256" cy="118" r="4" fill="${P.accent}"/>
  <circle cx="256" cy="148" r="3.5" fill="${P.surface}" stroke="${P.muted}"/>

  <!-- Calibrated OOF Probability Bars -->
  <g transform="translate(342, 78)" font-family="${P.fontMono}" font-size="9.5">
    <text x="0" y="10" fill="${P.muted}">ACL_TEAR</text>
    <rect x="82" y="2" width="118" height="8" fill="rgba(255,255,255,0.06)"/>
    <rect x="82" y="2" width="96" height="8" fill="${P.text}"/>

    <text x="0" y="34" fill="${P.muted}">MED_MEN</text>
    <rect x="82" y="26" width="118" height="8" fill="rgba(255,255,255,0.06)"/>
    <rect x="82" y="26" width="84" height="8" fill="${P.accent}"/>

    <text x="0" y="58" fill="${P.muted}">CARTILAGE</text>
    <rect x="82" y="50" width="118" height="8" fill="rgba(255,255,255,0.06)"/>
    <rect x="82" y="50" width="66" height="8" fill="${P.slate}"/>

    <text x="0" y="82" fill="${P.muted}">EFFUSION</text>
    <rect x="82" y="74" width="118" height="8" fill="rgba(255,255,255,0.06)"/>
    <rect x="82" y="74" width="74" height="8" fill="${P.muted}"/>

    <text x="0" y="102" fill="${P.slate}" font-size="8.5">W&amp;B OOF ARTIFACTS · 12 FINDINGS</text>
  </g>

  <text x="28" y="266" fill="${P.text}" font-family="${P.fontSans}" font-size="25" font-weight="600" letter-spacing="-0.6">RSNA 2026 Knee MRI</text>
  <text x="28" y="290" fill="${P.slate}" font-family="${P.fontMono}" font-size="10" letter-spacing="1.4">PYTORCH · DUAL-SCALE CNN/VIT · OOF ENSEMBLE · CALIBRATION</text>
  <text x="552" y="270" text-anchor="end" fill="${P.muted}" font-family="${P.fontMono}" font-size="16">↗</text>
</svg>`;
}

// 4. CARD 02: LOOPED OPTIMIZERS (580x320)
function renderLooped(motion) {
  const css = motion
    ? `
    <style>
      .loop-arc { stroke-dasharray: 8 6; animation: dashLoop 2.4s linear infinite; }
      .blk-glow { animation: blkPulse 3.2s ease-in-out infinite; }
      @keyframes dashLoop { to { stroke-dashoffset: -28; } }
      @keyframes blkPulse { 0%,100% { stroke-opacity: 0.25; } 50% { stroke-opacity: 0.9; } }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 320" width="580" height="320" role="img" aria-label="Looped Optimizers — Recurrent depth and learned update dynamics">
  <defs>${gridPattern("loopGrid")}</defs>
  ${css}
  <rect width="580" height="320" rx="6" fill="${P.bg}"/>
  <rect width="580" height="320" rx="6" fill="url(#loopGrid)"/>
  <rect x="0.75" y="0.75" width="578.5" height="318.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <text x="28" y="34" fill="${P.text}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.8">02 // ACTIVE</text>
  <text x="552" y="34" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="10" letter-spacing="1.6">DEPTH → RECURRENCE</text>

  <!-- Recurrent Loop Blocks -->
  <g transform="translate(42, 86)" font-family="${P.fontMono}">
    ${[0, 1, 2, 3]
      .map((i) => {
        const x = i * 96;
        const active = i === 2;
        return `
        <rect x="${x}" y="0" width="72" height="58" rx="2" fill="${P.surface}" stroke="${active ? P.accent : P.border}" class="${active ? "blk-glow" : ""}"/>
        <text x="${x + 36}" y="26" text-anchor="middle" fill="${active ? P.text : P.muted}" font-size="12">L${i + 1}</text>
        <text x="${x + 36}" y="44" text-anchor="middle" fill="${P.slate}" font-size="9">θ_shared</text>
        ${i < 3 ? `<line x1="${x + 72}" y1="29" x2="${x + 96}" y2="29" stroke="${P.muted}" stroke-width="1.1"/>` : ""}
      `;
      })
      .join("")}
    <!-- Feedback recurrence arc -->
    <path d="M 324 58 C 324 96, 36 96, 36 58" fill="none" stroke="${P.accent}" stroke-width="1.3" class="loop-arc"/>
    <text x="180" y="102" text-anchor="middle" fill="${P.muted}" font-size="9.5">H(t+1) = F_θ(H(t), x)  ↺</text>
  </g>

  <!-- Residual norm decay mini chart -->
  <g transform="translate(432, 86)" font-family="${P.fontMono}">
    <text x="0" y="10" fill="${P.slate}" font-size="9">||ΔH|| DECAY</text>
    <path d="M 0 24 Q 32 76 110 86" fill="none" stroke="${P.text}" stroke-width="1.4"/>
    <line x1="0" y1="90" x2="112" y2="90" stroke="${P.border}"/>
    <circle cx="52" cy="68" r="3" fill="${P.accent}"/>
  </g>

  <text x="28" y="266" fill="${P.text}" font-family="${P.fontSans}" font-size="25" font-weight="600" letter-spacing="-0.6">Looped Optimizers</text>
  <text x="28" y="290" fill="${P.slate}" font-family="${P.fontMono}" font-size="10" letter-spacing="1.4">PYTORCH · RECURRENT DEPTH · SHARED-WEIGHT OPTIMIZATION</text>
  <text x="552" y="270" text-anchor="end" fill="${P.muted}" font-family="${P.fontMono}" font-size="16">↗</text>
</svg>`;
}

// 5. CARD 03: BAH'26 EXOPLANET (580x320)
function renderExoplanet(motion) {
  const css = motion
    ? `
    <style>
      .transit-dot { animation: transitMove 6.5s ease-in-out infinite; }
      @keyframes transitMove {
        0%, 100% { transform: translateX(0px); }
        50% { transform: translateX(134px); }
      }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 320" width="580" height="320" role="img" aria-label="BAH'26 Exoplanet Transit Detection">
  <defs>${gridPattern("exoGrid")}</defs>
  ${css}
  <rect width="580" height="320" rx="6" fill="${P.bg}"/>
  <rect width="580" height="320" rx="6" fill="url(#exoGrid)"/>
  <rect x="0.75" y="0.75" width="578.5" height="318.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <text x="28" y="34" fill="${P.muted}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.8">03 // BACKBURNER</text>
  <text x="552" y="34" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="10" letter-spacing="1.6">TRANSIT → LIGHTCURVE</text>

  <!-- Star + Orbit -->
  <g transform="translate(116, 134)">
    <ellipse cx="0" cy="0" rx="76" ry="22" fill="none" stroke="${P.slate}" stroke-dasharray="3 3"/>
    <circle cx="0" cy="0" r="26" fill="${P.surface}" stroke="${P.text}" stroke-width="1.3"/>
    <circle cx="0" cy="0" r="14" fill="rgba(148,163,184,0.22)"/>
    <circle cx="-67" cy="4" r="5" fill="${P.accent}" class="transit-dot"/>
  </g>

  <!-- Photometric Light Curve -->
  <g transform="translate(244, 84)" font-family="${P.fontMono}">
    <path d="M 0 28 L 92 28 C 102 28 106 84 126 84 C 146 84 150 28 160 28 L 296 28" fill="none" stroke="${P.text}" stroke-width="1.5"/>
    <line x1="0" y1="102" x2="296" y2="102" stroke="${P.border}"/>
    <circle cx="126" cy="84" r="3.5" fill="${P.accent}"/>
    <text x="0" y="118" fill="${P.slate}" font-size="9">TESS 2-MIN · (N,2000) GLOBAL · (N,201) LOCAL</text>
  </g>

  <text x="28" y="266" fill="${P.text}" font-family="${P.fontSans}" font-size="25" font-weight="600" letter-spacing="-0.6">BAH'26 Exoplanet Detection</text>
  <text x="28" y="290" fill="${P.slate}" font-family="${P.fontMono}" font-size="10" letter-spacing="1.4">LIGHTKURVE · ASTROQUERY · BLS PERIOD SEARCH · ON HOLD</text>
  <text x="552" y="270" text-anchor="end" fill="${P.muted}" font-family="${P.fontMono}" font-size="16">↗</text>
</svg>`;
}

// 6. CARD 04: TASKDASH (580x320)
function renderTaskDash(motion) {
  const css = motion
    ? `
    <style>
      .caret { animation: blink 1.1s step-end infinite; }
      @keyframes blink { 50% { opacity: 0; } }
    </style>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 320" width="580" height="320" role="img" aria-label="TaskDash — Local-first .NET 8 WPF Task Manager">
  <defs>${gridPattern("tdGrid")}</defs>
  ${css}
  <rect width="580" height="320" rx="6" fill="${P.bg}"/>
  <rect width="580" height="320" rx="6" fill="url(#tdGrid)"/>
  <rect x="0.75" y="0.75" width="578.5" height="318.5" rx="5.5" fill="none" stroke="${P.border}" stroke-width="1.5"/>

  <text x="28" y="34" fill="${P.text}" font-family="${P.fontMono}" font-size="10.5" letter-spacing="1.8">04 // SHIPPED v1.1.0</text>
  <text x="552" y="34" text-anchor="end" fill="${P.slate}" font-family="${P.fontMono}" font-size="10" letter-spacing="1.6">CAPTURE → SQLCIPHER</text>

  <!-- Quick-add command bar -->
  <g transform="translate(36, 70)" font-family="${P.fontMono}">
    <rect x="0" y="0" width="508" height="32" rx="2" fill="${P.surface}" stroke="rgba(250,250,250,0.2)"/>
    <text x="14" y="20" fill="${P.muted}" font-size="11">&gt; quick-add <tspan fill="${P.text}">calibrate fold-5 ensemble</tspan></text>
    <rect x="278" y="10" width="6" height="12" fill="${P.accent}" class="caret"/>
    <text x="494" y="20" text-anchor="end" fill="${P.slate}" font-size="9.5">WIN+CTRL++</text>

    <!-- Task rows -->
    <rect x="0" y="44" width="508" height="26" rx="2" fill="rgba(250,250,250,0.04)" stroke="${P.border}"/>
    <text x="14" y="61" fill="${P.text}" font-size="10">▸ encrypt local vault · sqlite + sqlcipher</text>
    <text x="494" y="61" text-anchor="end" fill="${P.accent}" font-size="10">100%</text>

    <rect x="0" y="78" width="508" height="26" rx="2" fill="transparent" stroke="${P.borderSoft}"/>
    <text x="14" y="95" fill="${P.muted}" font-size="10">· split-view inline checklists + skia charts</text>
    <text x="494" y="95" text-anchor="end" fill="${P.slate}" font-size="10">84%</text>

    <rect x="0" y="112" width="508" height="26" rx="2" fill="transparent" stroke="${P.borderSoft}"/>
    <text x="14" y="129" fill="${P.muted}" font-size="10">· offline-first .NET 8 desktop persistence</text>
    <text x="494" y="129" text-anchor="end" fill="${P.slate}" font-size="10">92%</text>
  </g>

  <text x="28" y="266" fill="${P.text}" font-family="${P.fontSans}" font-size="25" font-weight="600" letter-spacing="-0.6">TaskDash</text>
  <text x="28" y="290" fill="${P.slate}" font-family="${P.fontMono}" font-size="10" letter-spacing="1.4">C# · .NET 8 · WPF · SQLITE + SQLCIPHER · SKIA</text>
  <text x="552" y="270" text-anchor="end" fill="${P.muted}" font-family="${P.fontMono}" font-size="16">↗</text>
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

  <!-- Subtle carrier wave -->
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

console.log("Generated 14 Observatory SVG assets in assets/");
