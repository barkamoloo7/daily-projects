"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { DEFAULT_STATE, normalizeState, updateState, getProgress } = require("./tracker");

test("yangi miqdorni kundalik hisobga qo‘shadi", () => {
  assert.deepEqual(updateState({ goal: 2000, consumed: 500 }, { type: "add", amount: 250 }), {
    goal: 2000,
    consumed: 750,
  });
});

test("maqsadni yangilaydi va qiymatlarni yaxlitlaydi", () => {
  assert.deepEqual(updateState(DEFAULT_STATE, { type: "goal", goal: 2350.6 }), {
    goal: 2351,
    consumed: 0,
  });
});

test("hisobni tozalaganda maqsad saqlanadi", () => {
  assert.deepEqual(updateState({ goal: 1800, consumed: 900 }, { type: "reset" }), {
    goal: 1800,
    consumed: 0,
  });
});

test("buzilgan saqlangan ma’lumotni xavfsiz standart holatga keltiradi", () => {
  assert.deepEqual(normalizeState({ goal: "x", consumed: -10 }), { goal: 2000, consumed: 0 });
});

test("jarayon, qolgan miqdor va bajarilgan holatni hisoblaydi", () => {
  assert.deepEqual(getProgress({ goal: 2000, consumed: 2500 }), {
    percent: 125,
    displayPercent: 100,
    remaining: 0,
    completed: true,
  });
});

test("noto‘g‘ri miqdor va maqsadni rad etadi", () => {
  assert.throws(() => updateState(DEFAULT_STATE, { type: "add", amount: 0 }), RangeError);
  assert.throws(() => updateState(DEFAULT_STATE, { type: "add", amount: 5001 }), RangeError);
  assert.throws(() => updateState(DEFAULT_STATE, { type: "goal", goal: 200 }), RangeError);
});
