#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const { analyzeText } = require("./matnTahlil");

function readInput(args) {
  const fileIndex = args.indexOf("--file");
  if (fileIndex !== -1) {
    const filePath = args[fileIndex + 1];
    if (!filePath) throw new Error("--file dan keyin fayl manzilini kiriting");
    return fs.readFileSync(filePath, "utf8");
  }

  const text = args.join(" ").trim();
  if (text) return text;
  if (!process.stdin.isTTY) return fs.readFileSync(0, "utf8");
  throw new Error('Matn kiriting yoki "--file fayl.txt" dan foydalaning');
}

function formatReport(result) {
  const popular = result.topWords.length
    ? result.topWords.map(({ word, count }) => `${word} (${count})`).join(", ")
    : "yo‘q";

  return [
    `Belgilar: ${result.characters}`,
    `Bo‘shliqsiz belgilar: ${result.charactersWithoutSpaces}`,
    `So‘zlar: ${result.words}`,
    `Noyob so‘zlar: ${result.uniqueWords}`,
    `Gaplar: ${result.sentences}`,
    `O‘qish vaqti: ~${result.readingTimeMinutes} daqiqa`,
    `Ko‘p uchragan so‘zlar: ${popular}`,
  ].join("\n");
}

function main() {
  try {
    console.log(formatReport(analyzeText(readInput(process.argv.slice(2)))));
  } catch (error) {
    console.error(`Xato: ${error.message}`);
    process.exitCode = 1;
  }
}

if (require.main === module) main();

module.exports = { formatReport, readInput };
