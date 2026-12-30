"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { parseCSV, summarizeCSV } = require("./csvHisobot");
const { formatReport } = require("./cli");

test("CSV sarlavha va qatorlarni o‘qiydi", () => {
  const result = parseCSV("ism,ball\nAli,90\nVali,80\n");
  assert.deepEqual(result.headers, ["ism", "ball"]);
  assert.deepEqual(result.records[1], { ism: "Vali", ball: "80" });
});

test("qo‘shtirnoqli vergul va qo‘shtirnoqni to‘g‘ri ajratadi", () => {
  const result = parseCSV('nom,izoh\n"Olma, qizil","U ""maxsus"" meva"');
  assert.equal(result.records[0].nom, "Olma, qizil");
  assert.equal(result.records[0].izoh, 'U "maxsus" meva');
});

test("sonli ustunlar uchun statistika hisoblaydi", () => {
  const result = summarizeCSV("mahsulot,narx\nA,10\nB,30\nC,noma’lum\n");
  assert.equal(result.rows, 3);
  assert.deepEqual(result.numeric.narx, { count: 2, sum: 40, average: 20, min: 10, max: 30 });
  assert.equal(result.numeric.mahsulot, undefined);
});

test("bo‘sh CSV xavfsiz natija qaytaradi", () => {
  assert.deepEqual(summarizeCSV(""), { columns: 0, rows: 0, headers: [], numeric: {} });
});

test("yopilmagan qo‘shtirnoq va noto‘g‘ri delimiter rad etiladi", () => {
  assert.throws(() => parseCSV('ism,izoh\nAli,"x'), /yopilmagan/);
  assert.throws(() => parseCSV("a;b", ";;"), RangeError);
});

test("hisobot o‘zbekcha satrlar bilan formatlanadi", () => {
  const report = formatReport(summarizeCSV("nom,son\nA,4\nB,6"));
  assert.match(report, /Qatorlar: 2/);
  assert.match(report, /son: yig‘indi=10, o‘rtacha=5, min=4, max=6/);
});
