(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Retsept = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function parseIngredient(line) {
    const match = String(line).trim().match(/^([\d.,]+)\s*(.*)$/u);
    if (!match) return { amount: null, item: String(line).trim() };
    const amount = Number(match[1].replace(",", "."));
    return Number.isFinite(amount)
      ? { amount, item: match[2].trim() }
      : { amount: null, item: String(line).trim() };
  }

  function scaleIngredients(lines, fromServings, toServings) {
    const from = Number(fromServings);
    const to = Number(toServings);
    if (!Number.isFinite(from) || !Number.isFinite(to) || from <= 0 || to <= 0) {
      throw new RangeError("Porsiya soni musbat bo‘lishi kerak");
    }
    const ratio = to / from;
    return lines.map((line) => {
      const ingredient = typeof line === "string" ? parseIngredient(line) : line;
      return { ...ingredient, amount: ingredient.amount === null ? null : roundAmount(ingredient.amount * ratio) };
    });
  }

  function roundAmount(value) {
    return Number(value.toFixed(2));
  }

  function formatAmount(amount) {
    return amount === null ? "" : String(roundAmount(amount));
  }

  return { parseIngredient, scaleIngredients, roundAmount, formatAmount };
});
