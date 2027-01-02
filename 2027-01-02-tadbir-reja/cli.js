"use strict";

const fs = require("node:fs");
const { summarizeSchedule } = require("./reja");

function readEvents(args) {
  const text = args[0] ? fs.readFileSync(args[0], "utf8") : fs.readFileSync(0, "utf8");
  const data = JSON.parse(text);
  if (!Array.isArray(data)) throw new TypeError("JSON ildizi tadbirlar massivi bo‘lishi kerak");
  return data;
}

function formatReport(report) {
  const lines = [`Tadbirlar soni: ${report.total}`];
  if (report.isValid) lines.push("To‘qnashuv topilmadi.");
  else {
    lines.push(`To‘qnashuvlar: ${report.conflicts.length}`);
    for (const conflict of report.conflicts) lines.push(`- ${conflict.first} ↔ ${conflict.second}`);
  }
  return lines.join("\n");
}

function main() {
  try {
    const report = summarizeSchedule(readEvents(process.argv.slice(2)));
    console.log(formatReport(report));
    if (!report.isValid) process.exitCode = 2;
  } catch (error) {
    console.error(`Xato: ${error.message}`);
    process.exitCode = 1;
  }
}

if (require.main === module) main();
module.exports = { formatReport, readEvents };
