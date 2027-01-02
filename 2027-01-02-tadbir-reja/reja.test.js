"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { toMinutes, validateEvent, findConflicts, summarizeSchedule } = require("./reja");
const { formatReport } = require("./cli");

test("vaqtni daqiqaga aylantiradi", () => {
  assert.equal(toMinutes("09:30"), 570);
  assert.equal(toMinutes("23:05"), 1385);
});

test("tadbirni tekshiradi va nomni tozalaydi", () => {
  assert.deepEqual(validateEvent({ title: "  Uchrashuv ", start: "10:00", end: "11:00" }), {
    title: "Uchrashuv", start: "10:00", end: "11:00", startMinutes: 600, endMinutes: 660,
  });
});

test("ustma-ust tushgan tadbirlarni topadi", () => {
  const events = [
    { title: "Dars", start: "09:00", end: "10:30" },
    { title: "Qo‘ng‘iroq", start: "10:00", end: "11:00" },
    { title: "Tanaffus", start: "11:00", end: "11:30" },
  ];
  assert.deepEqual(findConflicts(events), [{ first: "Dars", second: "Qo‘ng‘iroq" }]);
});

test("chegaradosh tadbirlar to‘qnashuv hisoblanmaydi", () => {
  assert.equal(summarizeSchedule([
    { title: "A", start: "09:00", end: "10:00" },
    { title: "B", start: "10:00", end: "11:00" },
  ]).isValid, true);
});

test("noto‘g‘ri vaqt va intervalni rad etadi", () => {
  assert.throws(() => toMinutes("9:00"), RangeError);
  assert.throws(() => validateEvent({ title: "A", start: "12:00", end: "12:00" }), RangeError);
});

test("hisobot to‘qnashuvni o‘zbekcha chiqaradi", () => {
  const report = formatReport(summarizeSchedule([
    { title: "A", start: "09:00", end: "10:00" },
    { title: "B", start: "09:30", end: "11:00" },
  ]));
  assert.match(report, /To‘qnashuvlar: 1/);
  assert.match(report, /A ↔ B/);
});
