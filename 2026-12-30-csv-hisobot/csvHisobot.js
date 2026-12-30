"use strict";

function parseCSV(text, delimiter = ",") {
  if (typeof text !== "string") throw new TypeError("CSV matni satr bo‘lishi kerak");
  if (typeof delimiter !== "string" || delimiter.length !== 1) {
    throw new RangeError("Ajratuvchi bitta belgi bo‘lishi kerak");
  }

  const rows = [];
  let row = [], value = "", quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === '"') {
      if (quoted && text[i + 1] === '"') { value += '"'; i += 1; }
      else quoted = !quoted;
    } else if (char === delimiter && !quoted) {
      row.push(value); value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i += 1;
      row.push(value); value = "";
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
    } else value += char;
  }
  if (quoted) throw new Error("CSV ichida yopilmagan qo‘shtirnoq bor");
  row.push(value);
  if (row.some((cell) => cell.length > 0)) rows.push(row);
  if (rows.length === 0) return { headers: [], records: [] };

  const headers = rows[0].map((header, index) => header.trim() || `ustun_${index + 1}`);
  const records = rows.slice(1).map((cells) => Object.fromEntries(
    headers.map((header, index) => [header, (cells[index] ?? "").trim()]),
  ));
  return { headers, records };
}

function numericSummary(records, headers) {
  return headers.reduce((result, header) => {
    const values = records.map((record) => Number(record[header])).filter(Number.isFinite);
    if (values.length === 0) return result;
    const sum = values.reduce((total, value) => total + value, 0);
    result[header] = {
      count: values.length,
      sum,
      average: Number((sum / values.length).toFixed(2)),
      min: Math.min(...values),
      max: Math.max(...values),
    };
    return result;
  }, {});
}

function summarizeCSV(text, delimiter = ",") {
  const parsed = parseCSV(text, delimiter);
  return {
    columns: parsed.headers.length,
    rows: parsed.records.length,
    headers: parsed.headers,
    numeric: numericSummary(parsed.records, parsed.headers),
  };
}

module.exports = { parseCSV, numericSummary, summarizeCSV };
