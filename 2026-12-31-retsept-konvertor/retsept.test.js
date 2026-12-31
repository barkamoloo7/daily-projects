"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { parseIngredient, scaleIngredients, roundAmount, formatAmount } = require("./retsept");

test("ingredient satrini miqdor va nomga ajratadi", () => {
  assert.deepEqual(parseIngredient("200 g un"), { amount: 200, item: "g un" });
  assert.deepEqual(parseIngredient("Tuz"), { amount: null, item: "Tuz" });
});

test("o‘nlik vergulni ham tushunadi", () => {
  assert.deepEqual(parseIngredient("1,5 stakan suv"), { amount: 1.5, item: "stakan suv" });
});

test("ingredient miqdorini porsiyaga mutanosib o‘zgartiradi", () => {
  assert.deepEqual(scaleIngredients(["2 tuxum", "200 g un", "ta’bga ko‘ra tuz"], 2, 5), [
    { amount: 5, item: "tuxum" }, { amount: 500, item: "g un" }, { amount: null, item: "ta’bga ko‘ra tuz" },
  ]);
});

test("natijani ikki xonagacha yaxlitlaydi", () => {
  assert.equal(roundAmount(1.234), 1.23);
  assert.equal(formatAmount(null), "");
  assert.equal(formatAmount(1.5), "1.5");
});

test("noto‘g‘ri porsiya sonini rad etadi", () => {
  assert.throws(() => scaleIngredients(["1 dona"], 0, 2), RangeError);
  assert.throws(() => scaleIngredients(["1 dona"], 2, "x"), RangeError);
});
