"use strict";

const fs = require("node:fs");
const { summarizeCSV } = require("./csvHisobot");

function readInput(args) {
  if (args[0]) return fs.readFileSync(args[0], "utf8");
  if (!process.stdin.isTTY) return fs.readFileSync(0, "utf8");
  throw new Error("CSV fayl manzilini kiriting yoki stdin orqali matn yuboring");
}

function formatReport(report) {
  const lines = [
    `Qatorlar: ${report.rows}`,
    `Ustunlar: ${report.columns}`,
    `Ustun nomlari: ${report.headers.join(", ") || "yo‘q"}`,
  ];
  for (const [header, stats] of Object.entries(report.numeric)) {
    lines.push(`${header}: yig‘indi=${stats.sum}, o‘rtacha=${stats.average}, min=${stats.min}, max=${stats.max}`);
  }
  if (Object.keys(report.numeric).length === 0) lines.push("Sonli ustunlar: yo‘q");
  return lines.join("\n");
}

function main() {
  try { console.log(formatReport(summarizeCSV(readInput(process.argv.slice(2))))); }
  catch (error) { console.error(`Xato: ${error.message}`); process.exitCode = 1; }
}

if (require.main === module) main();
module.exports = { formatReport, readInput };
