(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SuvTracker = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DEFAULT_STATE = Object.freeze({ goal: 2000, consumed: 0 });

  function normalizeState(value) {
    const goal = Number(value?.goal);
    const consumed = Number(value?.consumed);
    return {
      goal: Number.isFinite(goal) && goal >= 250 && goal <= 10000 ? Math.round(goal) : DEFAULT_STATE.goal,
      consumed: Number.isFinite(consumed) && consumed >= 0 ? Math.round(consumed) : 0,
    };
  }

  function updateState(state, action) {
    const current = normalizeState(state);
    switch (action?.type) {
      case "add": {
        const amount = Number(action.amount);
        if (!Number.isFinite(amount) || amount <= 0 || amount > 5000) {
          throw new RangeError("Suv miqdori 1–5000 ml oralig‘ida bo‘lishi kerak");
        }
        return { ...current, consumed: current.consumed + Math.round(amount) };
      }
      case "goal": {
        const goal = Number(action.goal);
        if (!Number.isFinite(goal) || goal < 250 || goal > 10000) {
          throw new RangeError("Maqsad 250–10000 ml oralig‘ida bo‘lishi kerak");
        }
        return { ...current, goal: Math.round(goal) };
      }
      case "reset":
        return { ...current, consumed: 0 };
      default:
        return current;
    }
  }

  function getProgress(state) {
    const { goal, consumed } = normalizeState(state);
    const percent = goal === 0 ? 0 : Math.round((consumed / goal) * 100);
    return {
      percent,
      displayPercent: Math.min(percent, 100),
      remaining: Math.max(goal - consumed, 0),
      completed: consumed >= goal,
    };
  }

  return { DEFAULT_STATE, normalizeState, updateState, getProgress };
});
