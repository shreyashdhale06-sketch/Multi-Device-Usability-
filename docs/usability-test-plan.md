# StridePulse Multi-Device Usability Test Plan

**Product:** StridePulse (Gamified Daily Step & Habit Tracker Prototype)  
**Test Scope:** 3 Core User Flows across 5 Prototype Screens (`S1–S5`)  
**Target Viewports:** Mobile (`375px`), Tablet (`768px`), Desktop (`1440px`)  
**Session Format:** 30-minute moderated think-aloud evaluation (`n = 3` participants)

---

## 1. Research Objectives

1. Evaluate whether first-time users can calibrate a realistic daily step target and stack up to 3 micro-habits during **Flow 1: Onboarding (`S1–S2`)** without confusion.
2. Measure discoverability, comprehension, and speed during **Flow 2: Daily Step & Habit Check-in (`S3–S4`)** across touch (`375px`, `768px`) and pointer (`1440px`) contexts.
3. Identify navigation or trust gaps when users configure **Flow 3: Streak Freeze & Reminder Settings (`S5`)**.
4. Establish a quantitative **System Usability Scale (SUS)** baseline alongside task completion rate and time-on-task benchmarks.

---

## 2. Participant Screening & Device Assignment

| Participant ID | Persona Profile | Primary Test Viewport | Prior Habit/Fitness App Experience |
| :--- | :--- | :--- | :--- |
| **P1** | Maya L. — Daily commuter | Mobile (`375px`) | Regular iOS habit tracker user |
| **P2** | Arjun K. — Remote engineer | Tablet (`768px`) | Smartwatch step counter user |
| **P3** | Elena M. — Weekend trail walker | Desktop (`1440px`) | Tracks walks manually in spreadsheets |

---

## 3. Moderator Briefing Script

Read verbatim at the start of each session before screen sharing begins:

> "Thank you for joining today's StridePulse usability session. StridePulse is a gamified daily step and micro-habit tracker currently in prototype testing. Today, we are evaluating the design—not your performance—so there are no wrong answers or mistakes.
>
> As you move through each scenario, please think aloud: share what you notice first, what you expect each button or label to do, and anything that feels confusing or unexpected. If you get stuck, tell me what you would normally look for before I offer a nudge. You can pause or stop at any time. Ready to begin?"

---

## 4. Realistic Task Scenarios & Benchmark Metrics

| ID | Task Scenario | Flow & Screens | Success Criteria | Benchmark Time | Observed Completion | Observed Avg. Time |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **T1** | **Baseline Calibration & Habit Stack:** *"You are setting up StridePulse for the first time. Set your daily step target to 8,500 steps and select two morning micro-habits before opening your dashboard."* | Flow 1 (`S1–S2`) | Goal set to `8,500`, 2 habits checked, navigated to `S3` | `<= 60s` | **100% (3/3)** | **44s** |
| **T2** | **Daily Step & Habit Check-in:** *"You just finished a quick walk and drank your morning water. Log +1,000 steps and mark the hydration checkpoint complete."* | Flow 2 (`S3`) | Step count incremented, hydration checkbox checked, XP updated | `<= 35s` | **100% (3/3)** | **21s** |
| **T3** | **Squad Rank & Milestone Inspection:** *"Check where you currently rank in your weekly squad and see how close your team is to the collective step chest."* | Flow 2 (`S4`) | Located rank `#3` and `92%` collective milestone | `<= 40s` | **100% (3/3)** | **28s** |
| **T4** | **Streak Freeze & Quiet-Hour Reminder:** *"You know tomorrow will be a rest day. Make sure Auto Streak Freeze is enabled and set your daily nudge for 7:30 PM."* | Flow 3 (`S5`) | Navigated to `S5`, freeze enabled, reminder set to `7:30 PM` | `<= 50s` | **66.7% (2/3)** | **68s** |

---

## 5. System Usability Scale (SUS) Survey Instrument

Administered immediately after T4 using a 5-point Likert scale (`1 = Strongly Disagree` to `5 = Strongly Agree`):

1. I think that I would like to use StridePulse frequently.
2. I found StridePulse unnecessarily complex.
3. I thought StridePulse was easy to use.
4. I think that I would need the support of a technical person to use StridePulse.
5. I found the various functions in StridePulse were well integrated.
6. I thought there was too much inconsistency in StridePulse.
7. I would imagine that most people would learn to use StridePulse very quickly.
8. I found StridePulse very cumbersome to use.
9. I felt very confident using StridePulse.
10. I needed to learn a lot of things before I could get going with StridePulse.

### Scoring Formula & Observed Results

$$\text{SUS Score} = 2.5 \times \left(\sum_{i \in \{1,3,5,7,9\}} (x_i - 1) + \sum_{i \in \{2,4,6,8,10\}} (5 - x_i)\right)$$

| Session | Viewport | Calculated SUS | Adjective Grade |
| :--- | :--- | :--- | :--- |
| **P1** | Mobile (`375px`) | **75.0** | Grade B (Good) |
| **P2** | Tablet (`768px`) | **85.0** | Grade A (Excellent) |
| **P3** | Desktop (`1440px`) | **87.5** | Grade A (Excellent) |
| **Study Average** | **Cross-Device Mean** | **82.5** | **Grade A (Excellent)** |
