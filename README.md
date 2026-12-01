# StridePulse — Multi-Device Usability Testing Suite & Case Study

A complete, ready-to-publish UX research portfolio showcase and interactive usability testing suite for the **StridePulse** gamified step and habit tracker prototype. Built with semantic HTML5, WCAG 2.1 AA contrast tokens (`>= 4.5:1`), modular vanilla JavaScript, and full written research deliverables.

---

## Repository Structure

```text
stridepulse-multi-device-usability/
├── index.html                   # Interactive suite: 5-screen simulator, SUS calculator, synthesis & case study
├── styles.css                   # Design tokens, WCAG AA contrast colors, and 1440px / 768px / 375px layouts
├── app.js                       # Modular JS for flow/screen state, device frame switcher, SUS scorer & filters
├── docs/
│   ├── usability-test-plan.md   # Moderator script, 4 task scenarios, completion metrics & 10-item SUS instrument
│   └── case-study-report.md     # 3-participant synthesis, FigJam/Miro affinity matrix & before/after fixes
└── README.md                    # Project overview, local setup & GitHub Pages deployment guide
```

---

## Key Features

- **Interactive 5-Screen / 3-Flow Prototype Simulator**
  - **Flow 1 (Onboarding):** `S1` Baseline Goal Calibration slider + `S2` Micro-Habit Stack Picker.
  - **Flow 2 (Daily Check-in):** `S3` Daily Step Ring & Habit Check-in + `S4` Squad League & Relay Milestones.
  - **Flow 3 (Streak & Reminders):** `S5` Auto Streak Freeze toggle & evening reminder scheduler.
  - **Multi-Device Frame Switcher:** Preview prototype layouts across **Mobile (`375px`)**, **Tablet (`768px`)**, and **Desktop (`1440px`)** frames.
- **Usability Test Plan & Live SUS Calculator**
  - Verbatim moderator briefing script and 4 benchmarked task scenarios (`T1–T4`) with completion rates and time-on-task metrics.
  - Interactive 10-item **System Usability Scale (SUS)** form that calculates the live score out of `100` (`2.5 * sum`), displays grade interpretation, and includes study presets (`82.5` study mean, `75.0` P1 mobile session, `50.0` neutral reset).
- **Moderated Testing & Affinity Synthesis**
  - Session takeaways and quotes from 3 cross-device participants (`P1` 375px, `P2` 768px, `P3` 1440px).
  - FigJam/Miro affinity clusters tagged by **Severity** (`Critical`, `High`, `Medium`, `Low`) and **Frequency**, with interactive severity and flow filter buttons.
- **Written Case Study & Before/After Recommendations**
  - Prioritized `P0–P2` design improvements pairing Before/After specs with rationale and projected metric impact.

---

## Running Locally

No build tools or package installation required:

1. **Open directly:** Double-click `index.html` in any browser.
2. **Or serve locally:**
   ```bash
   python -m http.server 8080
   # or
   npx serve .
   ```
   Open `http://localhost:8080`.

---

## Deploying to GitHub Pages

1. Push the repository to GitHub on the `main` branch.
2. Open the repository on GitHub and go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select **`main`** and **`/ (root)`**, then click **Save**.
5. The live suite will be served at `https://<username>.github.io/Multi-Device-Usability-/`.
