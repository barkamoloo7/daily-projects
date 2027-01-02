"use strict";

function toMinutes(time) {
  if (typeof time !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    throw new RangeError("Vaqt HH:MM ko‘rinishida bo‘lishi kerak");
  }
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function validateEvent(event) {
  if (!event || typeof event.title !== "string" || !event.title.trim()) {
    throw new TypeError("Tadbir nomi bo‘sh bo‘lmasligi kerak");
  }
  const start = toMinutes(event.start);
  const end = toMinutes(event.end);
  if (end <= start) throw new RangeError(`"${event.title}" tadbirining tugash vaqti keyinroq bo‘lishi kerak`);
  return { ...event, title: event.title.trim(), startMinutes: start, endMinutes: end };
}

function findConflicts(events) {
  const normalized = events.map(validateEvent).sort((a, b) => a.startMinutes - b.startMinutes);
  const conflicts = [];
  for (let i = 0; i < normalized.length; i += 1) {
    for (let j = i + 1; j < normalized.length; j += 1) {
      if (normalized[j].startMinutes >= normalized[i].endMinutes) break;
      conflicts.push({ first: normalized[i].title, second: normalized[j].title });
    }
  }
  return conflicts;
}

function summarizeSchedule(events) {
  const conflicts = findConflicts(events);
  return { total: events.length, conflicts, isValid: conflicts.length === 0 };
}

module.exports = { toMinutes, validateEvent, findConflicts, summarizeSchedule };
