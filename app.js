(function () {
  "use strict";

  const SCREEN_META = {
    1: { flow: "flow-1", flowLabel: "Flow 1 · Onboarding", title: "Screen 1 of 5 · Welcome & Baseline Goal" },
    2: { flow: "flow-1", flowLabel: "Flow 1 · Onboarding", title: "Screen 2 of 5 · Micro-Habit Stack Picker" },
    3: { flow: "flow-2", flowLabel: "Flow 2 · Daily Check-in", title: "Screen 3 of 5 · Daily Step Ring & Check-in" },
    4: { flow: "flow-2", flowLabel: "Flow 2 · Daily Check-in", title: "Screen 4 of 5 · Squad League & Milestones" },
    5: { flow: "flow-3", flowLabel: "Flow 3 · Streak & Reminders", title: "Screen 5 of 5 · Streak Freeze & Reminders" }
  };

  const DEVICE_META = {
    mobile: { label: "Frame: Mobile 375px", chrome: "StridePulse App · 375 × 667" },
    tablet: { label: "Frame: Tablet 768px", chrome: "StridePulse App · 768 × 1024" },
    desktop: { label: "Frame: Desktop 1440px", chrome: "StridePulse Web · 1440 × 900" }
  };

  const SUS_ITEMS = [
    "I think that I would like to use StridePulse frequently.",
    "I found StridePulse unnecessarily complex.",
    "I thought StridePulse was easy to use.",
    "I think that I would need the support of a technical person to use StridePulse.",
    "I found the various functions in StridePulse were well integrated.",
    "I thought there was too much inconsistency in StridePulse.",
    "I would imagine that most people would learn to use StridePulse very quickly.",
    "I found StridePulse very cumbersome to use.",
    "I felt very confident using StridePulse.",
    "I needed to learn a lot of things before I could get going with StridePulse."
  ];

  // Study baseline average (SUS = 82.5) and P1 Mobile session (SUS = 75.0)
  const SUS_PRESETS = {
    baseline: [5, 2, 4, 1, 4, 2, 5, 2, 4, 2],
    mobile: [4, 2, 4, 2, 4, 2, 4, 2, 4, 2],
    neutral: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3]
  };

  const state = {
    activeScreen: 1,
    activeDevice: "mobile",
    stepGoal: 8500,
    stepsDone: 6920,
    susRatings: SUS_PRESETS.baseline.slice(),
    filterSeverity: "all",
    filterFlow: "all"
  };

  // DOM References
  const liveViewportPill = document.getElementById("live-viewport-pill");
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  const flowButtons = document.querySelectorAll("[data-flow]");
  const deviceButtons = document.querySelectorAll("[data-device]");
  const screenTabs = document.querySelectorAll("[data-screen]");
  const protoScreens = document.querySelectorAll("[data-proto-screen]");
  const jumpButtons = document.querySelectorAll("[data-jump-screen]");
  const deviceViewportWrap = document.getElementById("device-viewport-wrap");

  const simFlowBadge = document.getElementById("sim-flow-badge");
  const simScreenMeta = document.getElementById("sim-screen-meta");
  const simDeviceMeta = document.getElementById("sim-device-meta");
  const chromeTitle = document.getElementById("chrome-title");
  const prevBtn = document.getElementById("sim-prev-btn");
  const nextBtn = document.getElementById("sim-next-btn");

  const goalRange = document.getElementById("sim-goal-range");
  const goalOutput = document.getElementById("sim-goal-output");
  const onboardHabits = document.getElementById("sim-onboard-habits");
  const selectedXpEl = document.getElementById("sim-selected-xp");
  const addStepsBtn = document.getElementById("sim-add-steps");
  const stepCountEl = document.getElementById("sim-step-count");
  const stepGoalTextEl = document.getElementById("sim-step-goal-text");
  const stepPctEl = document.getElementById("sim-step-pct");
  const progressBarEl = document.getElementById("sim-progress-bar");
  const progressFillEl = document.getElementById("sim-progress-fill");
  const dailyHabitsWrap = document.getElementById("sim-daily-habits");
  const todayXpEl = document.getElementById("sim-today-xp");
  const squadStepsEl = document.getElementById("sim-squad-steps");
  const freezeToggle = document.getElementById("sim-freeze-toggle");
  const reminderSelect = document.getElementById("sim-reminder-time");
  const settingsStatus = document.getElementById("sim-settings-status");

  const susForm = document.getElementById("sus-form");
  const susTotalScoreEl = document.getElementById("sus-total-score");
  const susGradeBadgeEl = document.getElementById("sus-grade-badge");
  const susBaselineBtn = document.getElementById("sus-load-baseline");
  const susMobileBtn = document.getElementById("sus-load-mobile");
  const susResetBtn = document.getElementById("sus-reset");

  const severityFilterBtns = document.querySelectorAll("[data-filter-severity]");
  const flowFilterBtns = document.querySelectorAll("[data-filter-flow]");
  const affinityCards = document.querySelectorAll(".affinity-card");
  const filterCountEl = document.getElementById("filter-count");

  function updateViewportBadge() {
    if (!liveViewportPill) return;
    const w = window.innerWidth;
    const label = w < 768 ? "Mobile" : w < 1024 ? "Tablet" : "Desktop";
    liveViewportPill.textContent = label + " · " + w + "px";
  }

  function setActiveScreen(screenNum) {
    const num = Math.max(1, Math.min(5, Number(screenNum)));
    state.activeScreen = num;
    const meta = SCREEN_META[num];

    protoScreens.forEach((panel) => {
      panel.classList.toggle("is-active", Number(panel.dataset.protoScreen) === num);
    });

    screenTabs.forEach((tab) => {
      const match = Number(tab.dataset.screen) === num;
      tab.classList.toggle("is-active", match);
      tab.setAttribute("aria-selected", String(match));
    });

    flowButtons.forEach((btn) => {
      const match = btn.dataset.flow === meta.flow;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", String(match));
    });

    document.querySelectorAll(".app-nav__pill").forEach((pill) => {
      const jumpTarget = Number(pill.dataset.jumpScreen);
      const isCurrent =
        jumpTarget === num ||
        (num === 2 && jumpTarget === 1);
      pill.classList.toggle("is-current", isCurrent);
    });

    if (simFlowBadge) simFlowBadge.textContent = meta.flowLabel;
    if (simScreenMeta) simScreenMeta.textContent = meta.title;
    if (prevBtn) prevBtn.disabled = num === 1;
    if (nextBtn) nextBtn.disabled = num === 5;
  }

  function setDeviceFrame(deviceKey) {
    if (!DEVICE_META[deviceKey]) return;
    state.activeDevice = deviceKey;
    if (deviceViewportWrap) {
      deviceViewportWrap.setAttribute("data-device-mode", deviceKey);
    }
    deviceButtons.forEach((btn) => {
      const match = btn.dataset.device === deviceKey;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", String(match));
    });
    if (simDeviceMeta) simDeviceMeta.textContent = DEVICE_META[deviceKey].label;
    if (chromeTitle) chromeTitle.textContent = DEVICE_META[deviceKey].chrome;
  }

  function updateStepMetrics() {
    const pct = Math.min(100, Math.round((state.stepsDone / state.stepGoal) * 100));
    if (goalOutput) goalOutput.textContent = state.stepGoal.toLocaleString() + " steps";
    if (stepCountEl) stepCountEl.textContent = state.stepsDone.toLocaleString();
    if (stepGoalTextEl) stepGoalTextEl.textContent = state.stepGoal.toLocaleString();
    if (stepPctEl) stepPctEl.textContent = pct + "%";
    if (progressBarEl) progressBarEl.setAttribute("aria-valuenow", String(pct));
    if (progressFillEl) progressFillEl.style.width = pct + "%";
    if (squadStepsEl) squadStepsEl.textContent = (49500 + state.stepsDone).toLocaleString() + " steps";
  }

  function updateOnboardXpPreview() {
    if (!onboardHabits || !selectedXpEl) return;
    const xpMap = { sunlight: 120, hydration: 80, stroll: 150 };
    let total = 0;
    onboardHabits.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      if (cb.checked) total += xpMap[cb.dataset.habitId] || 0;
    });
    selectedXpEl.textContent = "+" + total + " XP / day";
  }

  function updateDailyXp() {
    if (!dailyHabitsWrap || !todayXpEl) return;
    let total = 0;
    dailyHabitsWrap.querySelectorAll(".sim-daily-check").forEach((cb) => {
      if (cb.checked) total += Number(cb.dataset.xp || 0);
    });
    todayXpEl.textContent = "+" + total + " XP";
  }

  function updateSettingsStatus() {
    if (!settingsStatus || !freezeToggle || !reminderSelect) return;
    const freezeText = freezeToggle.checked ? "Auto Streak Freeze active" : "Auto Streak Freeze paused";
    const selectedLabel = reminderSelect.options[reminderSelect.selectedIndex].text.split(" (")[0];
    settingsStatus.textContent = freezeText + " · Reminder set for " + selectedLabel;
  }

  function computeSusScore(ratings) {
    let rawSum = 0;
    ratings.forEach((val, idx) => {
      const itemNum = idx + 1;
      rawSum += itemNum % 2 === 1 ? val - 1 : 5 - val;
    });
    return rawSum * 2.5;
  }

  function getSusGrade(score) {
    if (score >= 80.3) return "Grade A · Excellent (>= 80.3)";
    if (score >= 68) return "Grade B · Good (68.0–80.2)";
    if (score >= 51) return "Grade C · OK / Needs Polish (51.0–67.9)";
    return "Grade F · Poor (< 51.0)";
  }

  function renderSusDisplay() {
    const score = computeSusScore(state.susRatings);
    if (susTotalScoreEl) susTotalScoreEl.textContent = score.toFixed(1);
    if (susGradeBadgeEl) susGradeBadgeEl.textContent = getSusGrade(score);
  }

  function renderSusForm() {
    if (!susForm) return;
    susForm.innerHTML = "";

    SUS_ITEMS.forEach((question, index) => {
      const fieldset = document.createElement("fieldset");
      fieldset.className = "sus-item";

      const legend = document.createElement("legend");
      legend.className = "sus-item__legend";
      legend.textContent = (index + 1) + ". " + question;
      fieldset.appendChild(legend);

      const scale = document.createElement("div");
      scale.className = "sus-scale";

      for (let scoreVal = 1; scoreVal <= 5; scoreVal += 1) {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "sus-q-" + (index + 1);
        input.value = String(scoreVal);
        input.checked = state.susRatings[index] === scoreVal;

        input.addEventListener("change", () => {
          state.susRatings[index] = scoreVal;
          renderSusDisplay();
        });

        const text = document.createElement("span");
        text.textContent = String(scoreVal);

        label.appendChild(input);
        label.appendChild(text);
        scale.appendChild(label);
      }

      fieldset.appendChild(scale);
      susForm.appendChild(fieldset);
    });

    renderSusDisplay();
  }

  function applyAffinityFilters() {
    let visible = 0;
    affinityCards.forEach((card) => {
      const sevMatch = state.filterSeverity === "all" || card.dataset.severity === state.filterSeverity;
      const flowMatch = state.filterFlow === "all" || card.dataset.flow === state.filterFlow;
      const show = sevMatch && flowMatch;
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });

    if (filterCountEl) {
      filterCountEl.textContent = "Showing " + visible + " of " + affinityCards.length + " findings";
    }
  }

  function initEvents() {
    if (navToggle && primaryNav) {
      navToggle.addEventListener("click", () => {
        const expanded = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!expanded));
        primaryNav.classList.toggle("is-open", !expanded);
      });

      primaryNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navToggle.setAttribute("aria-expanded", "false");
          primaryNav.classList.remove("is-open");
        });
      });
    }

    flowButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const flowTarget = btn.dataset.flow;
        const firstScreen = flowTarget === "flow-1" ? 1 : flowTarget === "flow-2" ? 3 : 5;
        setActiveScreen(firstScreen);
      });
    });

    deviceButtons.forEach((btn) => {
      btn.addEventListener("click", () => setDeviceFrame(btn.dataset.device));
    });

    screenTabs.forEach((tab) => {
      tab.addEventListener("click", () => setActiveScreen(tab.dataset.screen));
    });

    jumpButtons.forEach((btn) => {
      btn.addEventListener("click", () => setActiveScreen(btn.dataset.jumpScreen));
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => setActiveScreen(state.activeScreen - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => setActiveScreen(state.activeScreen + 1));
    }

    if (goalRange) {
      goalRange.addEventListener("input", () => {
        state.stepGoal = Number(goalRange.value);
        updateStepMetrics();
      });
    }

    if (onboardHabits) {
      onboardHabits.addEventListener("change", updateOnboardXpPreview);
    }

    if (addStepsBtn) {
      addStepsBtn.addEventListener("click", () => {
        state.stepsDone = Math.min(20000, state.stepsDone + 1000);
        updateStepMetrics();
      });
    }

    if (dailyHabitsWrap) {
      dailyHabitsWrap.addEventListener("change", updateDailyXp);
    }

    if (freezeToggle) {
      freezeToggle.addEventListener("change", updateSettingsStatus);
    }

    if (reminderSelect) {
      reminderSelect.addEventListener("change", updateSettingsStatus);
    }

    if (susBaselineBtn) {
      susBaselineBtn.addEventListener("click", () => {
        state.susRatings = SUS_PRESETS.baseline.slice();
        renderSusForm();
      });
    }

    if (susMobileBtn) {
      susMobileBtn.addEventListener("click", () => {
        state.susRatings = SUS_PRESETS.mobile.slice();
        renderSusForm();
      });
    }

    if (susResetBtn) {
      susResetBtn.addEventListener("click", () => {
        state.susRatings = SUS_PRESETS.neutral.slice();
        renderSusForm();
      });
    }

    severityFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filterSeverity = btn.dataset.filterSeverity;
        severityFilterBtns.forEach((b) => {
          const match = b === btn;
          b.classList.toggle("is-active", match);
          b.setAttribute("aria-pressed", String(match));
        });
        applyAffinityFilters();
      });
    });

    flowFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filterFlow = btn.dataset.filterFlow;
        flowFilterBtns.forEach((b) => {
          const match = b === btn;
          b.classList.toggle("is-active", match);
          b.setAttribute("aria-pressed", String(match));
        });
        applyAffinityFilters();
      });
    });

    window.addEventListener("resize", updateViewportBadge);
  }

  // Initialize
  initEvents();
  updateViewportBadge();
  setActiveScreen(1);
  setDeviceFrame("mobile");
  updateStepMetrics();
  updateOnboardXpPreview();
  updateDailyXp();
  updateSettingsStatus();
  renderSusForm();
  applyAffinityFilters();
})();
