"use strict";

const DEFAULT_STOP_WORDS = new Set([
  "va", "ham", "bu", "bir", "uchun", "bilan", "da", "de", "esa", "shu",
]);

function normalizeWords(text) {
  if (typeof text !== "string") {
    throw new TypeError("Matn satr ko‘rinishida bo‘lishi kerak");
  }

  return text
    .toLocaleLowerCase("uz-Latn")
    .match(/[\p{L}\p{N}]+(?:['‘’ʻʼ-][\p{L}\p{N}]+)*/gu) ?? [];
}

function topWords(words, limit = 5, stopWords = DEFAULT_STOP_WORDS) {
  if (!Number.isInteger(limit) || limit < 0) {
    throw new RangeError("limit manfiy bo‘lmagan butun son bo‘lishi kerak");
  }

  const frequency = new Map();
  for (const word of words) {
    if (!stopWords.has(word)) {
      frequency.set(word, (frequency.get(word) ?? 0) + 1);
    }
  }

  return [...frequency.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "uz"))
    .slice(0, limit)
    .map(([word, count]) => ({ word, count }));
}

function analyzeText(text, options = {}) {
  const words = normalizeWords(text);
  const trimmed = text.trim();
  const sentenceMatches = trimmed.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  const wordsPerMinute = options.wordsPerMinute ?? 200;

  if (!Number.isFinite(wordsPerMinute) || wordsPerMinute <= 0) {
    throw new RangeError("wordsPerMinute musbat son bo‘lishi kerak");
  }

  return {
    characters: text.length,
    charactersWithoutSpaces: text.replace(/\s/gu, "").length,
    words: words.length,
    uniqueWords: new Set(words).size,
    sentences: sentenceMatches?.length ?? 0,
    readingTimeMinutes: words.length === 0 ? 0 : Math.max(1, Math.ceil(words.length / wordsPerMinute)),
    topWords: topWords(words, options.topLimit ?? 5, options.stopWords ?? DEFAULT_STOP_WORDS),
  };
}

module.exports = { analyzeText, normalizeWords, topWords };
