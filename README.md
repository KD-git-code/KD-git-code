<a href="https://kd-observatory.vercel.app">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/hero-still.svg" />
    <img src="assets/hero-motion.svg" width="100%" alt="Krishneal Dutta — Explore. Build. Discover. Digital Observatory." />
  </picture>
</a>

<p align="center">
  <a href="https://kd-observatory.vercel.app"><strong>Open the Observatory ↗</strong></a> &nbsp;·&nbsp;
  <a href="#selected-work">Selected Work</a> &nbsp;·&nbsp;
  <a href="https://kd-observatory.vercel.app/projects">Archive Vault ↗</a> &nbsp;·&nbsp;
  <a href="mailto:krishnealdutta20@gmail.com">Contact ↗</a>
</p>

<br />

### Hi, I'm Krishneal.

I work across **deep learning and computer vision**, with a current focus on **model ensembling and calibration** for musculoskeletal MRI in the RSNA 2026 Knee Abnormality Detection challenge. Alongside medical imaging, I build multi-dataset **network intrusion detection systems** paired with active, safety-shielded response harnesses (`Advanced NIDS`), and investigate recurrent depth and shared-weight optimization dynamics (`Looped Optimizers`).

My broader work spans **scientific computing and systems engineering**—from astrophysics light-curve pipelines and nonlinear dynamics to local-first native desktop tools in .NET 8—favoring architectures built and validated from first principles over black-box defaults.

---

## Selected Work

### Advanced NIDS — Multi-Dataset Intrusion Detection & Active Defense

<a href="https://github.com/KD-git-code/advanced-nids">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/nids-still.svg" />
    <img src="assets/nids-motion.svg" width="100%" alt="Advanced NIDS — Multi-dataset NetFlow v3 intrusion detection and active safety-shielded defense harness" />
  </picture>
</a>

**End-to-end network intrusion detection and active defense harness** trained and evaluated across all four NetFlow v3 benchmarks (`nf-unsw-nb15-v3`, `nf-ton-iot-v3`, `nf-bot-iot-v3`, and `nf-cse-cic-ids2018-v3`). Combines live telemetry acquisition, neural and unsupervised anomaly detection, and a safety-shielded response loop built to isolate threats without breaking benign traffic.

[Explore Advanced NIDS ↗](https://github.com/KD-git-code/advanced-nids) · [Interactive Case Study ↗](https://kd-observatory.vercel.app/projects/advanced-nids)

<details>
<summary><strong>Inside the build</strong></summary>

- **Cross-dataset NetFlow v3 coverage:** Unified schema and preprocessing across `nf-unsw-nb15-v3`, `nf-ton-iot-v3`, `nf-bot-iot-v3`, and `nf-cse-cic-ids2018-v3` to test generalization beyond single-corpus splits.
- **Hybrid detection stack:** Pairs supervised neural classifiers with unsupervised anomaly detectors to catch both known attack families and distributional drift.
- **Live telemetry & active response:** Streams flow records through an inference pipeline into a safety-shielded response harness with guardrails against false-positive disruption.

</details>

<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/KD-git-code/knee-rsna">
        <picture>
          <source media="(prefers-reduced-motion: reduce)" srcset="assets/rsna-still.svg" />
          <img src="assets/rsna-motion.svg" width="100%" alt="RSNA 2026 Knee Abnormality Detection" />
        </picture>
      </a>
      <br />
      <strong>RSNA 2026 Knee Abnormality Detection</strong><br />
      Active competition focus on <strong>model ensembling &amp; calibration</strong> across dual-scale (<code>180mm + 110mm</code>) CNN and ViT backbones, trained with ASL + Focal Tversky loss and tracked via per-model/fold W&amp;B OOF artifacts.<br />
      <br />
      <a href="https://github.com/KD-git-code/knee-rsna">Repository ↗</a> · <a href="https://kd-observatory.vercel.app/projects/knee-rsna">Case Study ↗</a>
      <details>
        <summary><strong>Inside the build</strong></summary>
        <ul>
          <li>Dual-scale MRI cropping (<code>180mm + 110mm</code>) capturing both joint context and fine-grained structural abnormalities.</li>
          <li>Hybrid ASL + Focal Tversky loss to balance extreme class imbalance and region-level sensitivity.</li>
          <li>Per-model and per-fold out-of-fold (OOF) artifacts logged in W&amp;B for reproducible blending and probability calibration.</li>
        </ul>
      </details>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/KD-git-code/looped-optimizer">
        <picture>
          <source media="(prefers-reduced-motion: reduce)" srcset="assets/looped-still.svg" />
          <img src="assets/looped-motion.svg" width="100%" alt="Looped Optimizers" />
        </picture>
      </a>
      <br />
      <strong>Looped Optimizers</strong><br />
      Active research exploring <strong>recurrent depth</strong>, shared-weight iterations, and learned optimization dynamics—studying how iterative parameter updates trade compute for expressivity.<br />
      <br />
      <a href="https://github.com/KD-git-code/looped-optimizer">Repository ↗</a> · <a href="https://kd-observatory.vercel.app/projects/looped-optimizer">Case Study ↗</a>
      <details>
        <summary><strong>Inside the build</strong></summary>
        <ul>
          <li>Investigates weight-tied, looped computation graphs versus deeper feed-forward stacks.</li>
          <li>Benchmarks convergence behavior, stability, and generalization under learned update rules.</li>
          <li>Structured for controlled ablations across loop counts and step-size schedules.</li>
        </ul>
      </details>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/KD-git-code/BAH-26-P7-Exoplanet">
        <picture>
          <source media="(prefers-reduced-motion: reduce)" srcset="assets/exoplanet-still.svg" />
          <img src="assets/exoplanet-motion.svg" width="100%" alt="BAH'26 Exoplanet Transit Detection" />
        </picture>
      </a>
      <br />
      <strong>BAH'26 Exoplanet Transit Detection</strong><br />
      <em>Status: Backburner — scheduled to resume.</em><br />
      TESS 2-minute cadence pipeline combining Box Least Squares (BLS) period search with multi-view light-curve modeling to identify planetary transits.<br />
      <br />
      <a href="https://github.com/KD-git-code/BAH-26-P7-Exoplanet">Repository ↗</a> · <a href="https://kd-observatory.vercel.app/projects/bah-26-p7-exoplanet">Case Study ↗</a>
      <details>
        <summary><strong>Inside the build</strong></summary>
        <ul>
          <li>Processes TESS 2-minute cadence light curves with detrending and outlier rejection.</li>
          <li>Runs BLS period search to extract candidate ephemerides and phase-folded views.</li>
          <li>Pairs global and local light-curve representations for transit classification.</li>
        </ul>
      </details>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/KD-git-code/task-dash">
        <picture>
          <source media="(prefers-reduced-motion: reduce)" srcset="assets/taskdash-still.svg" />
          <img src="assets/taskdash-motion.svg" width="100%" alt="TaskDash" />
        </picture>
      </a>
      <br />
      <strong>TaskDash</strong><br />
      Local-first .NET 8 WPF desktop productivity app with SQLCipher encryption, Skia-accelerated rendering, and global quick-capture (<code>Win+Ctrl++</code>).<br />
      <br />
      <a href="https://github.com/KD-git-code/task-dash">Repository ↗</a> · <a href="https://kd-observatory.vercel.app/projects/task-dash">Case Study ↗</a>
      <details>
        <summary><strong>Inside the build</strong></summary>
        <ul>
          <li>Encrypted local storage backed by SQLCipher for zero-cloud privacy and instant startup.</li>
          <li>Custom Skia rendering surface for crisp, responsive task visuals inside WPF.</li>
          <li>System-wide hotkey (<code>Win+Ctrl++</code>) for low-friction task capture from any window.</li>
        </ul>
      </details>
    </td>
  </tr>
</table>

<br />

<details>
<summary><strong>Further into the archive</strong></summary>

<br />

- **NSSC Astrophysics** — Studies in the Circular Restricted Three-Body Problem (CR3BP), Chaos Theory, Quantum Chaos, Reservoir Computing, and Random Matrix Theory / the BGS Conjecture. ([Repository ↗](https://github.com/KD-git-code/nssc-astrophysics) · [Case Study ↗](https://kd-observatory.vercel.app/projects/nssc-astrophysics))
- **WallpaperCycle** — .NET 8 Windows compositor (`IrisCompositor`) using `DwmFlush` VSync pacing for smooth transitions and 0% idle CPU usage. ([Repository ↗](https://github.com/KD-git-code/wallpaper-cycler))
- **Thoracic Chest X-Ray Classification** — Multiclass classification under extreme class imbalance, exploring sampling strategies and loss re-weighting.
- **Leaf Disease Super-Resolution** — Comparative study of GAN architectures for image super-resolution in agricultural imaging.
- **Smart MCQ Solver** — NLI-style reasoning over a synonymic physics + philosophy dataset, closer to natural language inference than standard NLP.
- **[Browse the full Archive Vault →](https://kd-observatory.vercel.app/projects)**

</details>

---

## How I Work

- **Build from first principles.** I prefer implementing losses, data pipelines, and evaluation harnesses directly so architecture-level trade-offs stay visible.
- **Validate and calibrate rigorously.** Out-of-fold tracking, cross-dataset testing, and probability calibration come before leaderboard tweaks.
- **Pair models with real interfaces.** Whether it's a safety-shielded defense harness, a VSync-paced desktop app, or an interactive web observatory, a model is only finished when it runs reliably in context.

---

### Tech I Use

**Modeling & Data**
<br>
<img src="https://img.shields.io/badge/PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white" />
<img src="https://img.shields.io/badge/Scikit--learn-F7931E?style=flat-square&logo=scikit-learn&logoColor=white" />
<img src="https://img.shields.io/badge/NumPy-013243?style=flat-square&logo=numpy&logoColor=white" />
<img src="https://img.shields.io/badge/Pandas-150458?style=flat-square&logo=pandas&logoColor=white" />

**Currently Learning**
<br>
<img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" />
<img src="https://img.shields.io/badge/Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white" />
<img src="https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=amazonaws&logoColor=white" />
<img src="https://img.shields.io/badge/LangChain-1C3C3C?style=flat-square" />
<img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" />
<img src="https://img.shields.io/badge/Apache%20Spark-E25A1C?style=flat-square&logo=apachespark&logoColor=white" />
<img src="https://img.shields.io/badge/Apache%20Kafka-231F20?style=flat-square&logo=apachekafka&logoColor=white" />
<img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" />
<img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white" />
<img src="https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white" />
<img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" />

---

### Connect

<p align="center">
  <a href="https://linkedin.com/in/krishneal-dutta-13362a401/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="mailto:krishnealdutta20@gmail.com"><img src="https://img.shields.io/badge/Email-D14836?style=flat-square&logo=gmail&logoColor=white" alt="Email" /></a>
  <a href="https://kd-observatory.vercel.app"><img src="https://img.shields.io/badge/Observatory_Portfolio-18181B?style=flat-square&logo=vercel&logoColor=white" alt="Observatory Portfolio" /></a>
</p>

<br />

<a href="mailto:krishnealdutta20@gmail.com">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/footer-still.svg" />
    <img src="assets/footer-motion.svg" width="100%" alt="Get in touch — krishnealdutta20@gmail.com" />
  </picture>
</a>
