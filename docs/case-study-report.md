# StridePulse Multi-Device Usability Case Study Report

**Project:** StridePulse — Gamified Daily Step & Habit Tracker  
**Scope:** 5-Screen / 3-Flow Interactive Prototype Evaluation (`375px`, `768px`, `1440px`)  
**Sample:** `n = 3` moderated think-aloud sessions  
**Overall Metrics:** `91.7%` Task Completion (`11/12` tasks) · `82.5 / 100` Mean SUS Score

---

## 1. Executive Summary

StridePulse aims to help everyday walkers build lasting movement habits through adaptive step targets, micro-habit stacking, and pace-matched 6-person squads. Across three moderated usability sessions spanning Mobile (`375px`), Tablet (`768px`), and Desktop (`1440px`), participants completed **11 of 12** task attempts and rated the prototype **82.5 / 100** on the System Usability Scale (Grade A).

While daily step check-ins (`T2`, 21s avg) and squad inspection (`T3`, 28s avg) felt intuitive across all viewports, testing uncovered one **Critical** navigation gap on Mobile (`T4` Streak Freeze discoverability) and two **High** friction points around onboarding slider precision (`T1`) and automatic vs. manual step sync clarity (`T2`).

---

## 2. Participant Session Synthesis

### P1 — Maya L. (Mobile · `375px` · SUS `75.0`)
- **Completed:** `T1`, `T2`, `T3` | **Failed within benchmark:** `T4`
- **Key Quote:** *"Checking off my morning walk felt instant, but when I looked for Streak Freeze on my phone, I tapped the flame icon twice before finding Settings."*
- **Behavioral Insight:** On compact mobile screens, users treat status badges (`18-Day Streak`) as interactive entry points to related controls.

### P2 — Arjun K. (Tablet · `768px` · SUS `85.0`)
- **Completed:** `T1`, `T2`, `T3`, `T4`
- **Key Quote:** *"The two-column split on Tablet keeps the step ring and habits visible together. I just wished the onboarding slider had one-tap presets."*
- **Behavioral Insight:** Two-column card density on `768px` reduced scrolling during daily check-ins, though slider dragging on touch remained slower than preset buttons.

### P3 — Elena M. (Desktop · `1440px` · SUS `87.5`)
- **Completed:** `T1`, `T2`, `T3`, `T4`
- **Key Quote:** *"The contrast and readability are crisp on a large monitor. Clarifying how squad relays calculate bonus XP would make the leaderboard even clearer."*
- **Behavioral Insight:** High-contrast typography (`>= 4.5:1` WCAG AA) made scanning metrics effortless, while secondary game mechanics (`+250 Bonus XP`) needed inline explanation.

---

## 3. FigJam / Miro Affinity Clusters & Severity Matrix

Session sticky notes were grouped into four FigJam/Miro affinity clusters and scored by severity (`Critical` / `High` / `Medium` / `Low`) and participant frequency:

| ID | Affinity Cluster | Finding Summary | Flow & Screen | Severity | Frequency |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **F1** | Streak Recovery & Notification Control | Streak pill on `S3` is non-interactive; P1 failed to locate Streak Freeze (`S5`) quickly on `375px` | Flow 3 (`S5` via `S3`) | **Critical** | `2/3` |
| **F2** | Onboarding Goal Clarity | Continuous `500`-step slider on `S1` lacks one-tap preset chips on touch devices | Flow 1 (`S1`) | **High** | `2/3` |
| **F3** | Habit Check-in & Feedback | `+1,000 Steps` button on `S3` creates uncertainty about automatic Apple Health / Wear sync | Flow 2 (`S3`) | **High** | `2/3` |
| **F4** | Habit Check-in & Feedback | Squad relay bonus (`+250 XP`) lacks an inline rules tooltip on `S4` | Flow 2 (`S4`) | **Medium** | `2/3` |
| **F5** | Streak Recovery & Notification Control | Reminder time dropdown on `S5` updates status text quietly below the mobile fold | Flow 3 (`S5`) | **Medium** | `1/3` |
| **F6** | Onboarding Goal Clarity | 3-habit cap on `S2` was praised, but lacks a visible `2 of 3 selected` counter badge | Flow 1 (`S2`) | **Low** | `3/3` |

---

## 4. Prioritized Before / After Recommendations

### P0 (Critical) — Make the Streak Pill Deep-Link to Streak Shield Settings
- **Before:** On Screen 3 (`Daily Step Quest`), `18-Day Streak` is a static badge, forcing users to hunt for `Settings` in the navigation bar.
- **After:** Turn the badge into an interactive pill (`18d · 2 Shields`) that opens the Streak Freeze drawer (`S5`) directly.
- **Rationale & Impact:** Matches users' spatial mental model on `375px` Mobile, lifting `T4` completion from `66.7%` to `100%` and cutting average time from `68s` to `<= 25s`.

### P1 (High) — Add One-Tap Baseline Preset Chips Beside the Onboarding Slider
- **Before:** Screen 1 uses only a continuous range slider (`4,000–15,000`), requiring delicate thumb adjustments.
- **After:** Add three 44px-tall preset chips (`6,000 Starter`, `8,500 Recommended`, `10,000 Active`) directly above the slider.
- **Rationale & Impact:** Reduces touch motor friction and accelerates `T1` from `44s` toward `<= 28s`.

### P1 (High) — Surface Auto-Sync Status Badge & Relabel Manual Step Entry
- **Before:** Screen 3 highlights `+1,000 Steps` without explaining automatic device syncing.
- **After:** Display an `Auto-synced 2m ago` status badge under the step ring and demote manual adjustment to a secondary `Log Offline Walk` action.
- **Rationale & Impact:** Eliminates mental-model confusion between passive tracking and manual logging.

### P2 (Medium) — Add Inline Relay Tooltip & Sticky Save Confirmation
- **Before:** Squad relay XP rules (`S4`) are implied, and reminder updates (`S5`) appear below the mobile fold.
- **After:** Add a compact `How relays work` disclosure on `S4` and an explicit top-anchored `Saved` confirmation banner on `S5`.
- **Rationale & Impact:** Improves confidence in multi-day streaks and team challenges, targeting a post-iteration SUS score of `>= 88.0`.
