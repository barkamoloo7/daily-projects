"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { analyzeText, normalizeWords, topWords } = require("./matnTahlil");
const { formatReport } = require("./cli");

test("o‘zbekcha matnning asosiy ko‘rsatkichlarini hisoblaydi", () => {
  const result = analyzeText("Salom dunyo! Salom, O‘zbekiston.");
  assert.equal(result.words, 4);
  assert.equal(result.uniqueWords, 3);
  assert.equal(result.sentences, 2);
  assert.equal(result.readingTimeMinutes, 1);
  assert.deepEqual(result.topWords[0], { word: "salom", count: 2 });
});

test("bo‘sh matn uchun nol qiymatlarni qaytaradi", () => {
  const result = analyzeText("  \n ");
  assert.equal(result.words, 0);
  assert.equal(result.sentences, 0);
  assert.equal(result.readingTimeMinutes, 0);
  assert.deepEqual(result.topWords, []);
});

test("apostrof va chiziqchali so‘zlarni bitta so‘z deb oladi", () => {
  assert.deepEqual(normalizeWords("O‘zbekiston, ilm-fan va san'at"), [
    "o‘zbekiston", "ilm-fan", "va", "san'at",
  ]);
});

test("stop-so‘zlarni chiqarib, tenglikda alifbo bo‘yicha saralaydi", () => {
  assert.deepEqual(topWords(["va", "anor", "behi", "anor", "behi"], 2), [
    { word: "anor", count: 2 },
    { word: "behi", count: 2 },
  ]);
});

test("noto‘g‘ri parametrlarni rad etadi", () => {
  assert.throws(() => analyzeText(null), TypeError);
  assert.throws(() => analyzeText("matn", { wordsPerMinute: 0 }), RangeError);
  assert.throws(() => analyzeText("matn", { topLimit: -1 }), RangeError);
});

test("hisobot o‘zbekcha va o‘qiladigan ko‘rinishda chiqadi", () => {
  const report = formatReport(analyzeText("Olma olma.", { topLimit: 1 }));
  assert.match(report, /So‘zlar: 2/);
  assert.match(report, /olma \(2\)/);
});
