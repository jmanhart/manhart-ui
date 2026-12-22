// Date maths behind Calendar / DatePicker / MonthPicker. Runs on Node's own
// test runner (Node ≥ 23.6 strips the TypeScript): `pnpm test`.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  addDays,
  addMonths,
  dayNumber,
  daysBetween,
  endOfMonth,
  formatRangeISO,
  isoWeek,
  localeWeekStart,
  parseISO,
  parseTyped,
  today,
  weekday,
} from "../src/lib/date.ts";

const thisYear = Number(today().slice(0, 4));

describe("parseISO", () => {
  it("accepts real dates and rejects impossible ones", () => {
    assert.deepEqual(parseISO("2026-12-21"), { y: 2026, m: 12, d: 21 });
    assert.equal(parseISO("2026-02-29"), null);
    assert.deepEqual(parseISO("2024-02-29"), { y: 2024, m: 2, d: 29 });
    assert.equal(parseISO("2026-13-01"), null);
    assert.equal(parseISO("21/12/2026"), null);
  });
});

describe("arithmetic", () => {
  it("clamps month ends and rolls years", () => {
    assert.equal(addMonths("2026-01-31", 1), "2026-02-28");
    assert.equal(addMonths("2024-01-31", 1), "2024-02-29");
    assert.equal(addMonths("2026-12-15", 1), "2027-01-15");
    assert.equal(addMonths("2026-01-15", -1), "2025-12-15");
    assert.equal(addMonths("2026-03-31", -13), "2025-02-28");
  });
  it("is immune to DST changes", () => {
    assert.equal(addDays("2026-03-08", 1), "2026-03-09"); // US spring forward
    assert.equal(addDays("2026-11-01", 1), "2026-11-02"); // US fall back
    assert.equal(daysBetween("2026-03-01", "2026-04-01"), 31);
    assert.equal(daysBetween("2026-12-28", "2026-12-21"), -7);
  });
  it("finds month ends, weekdays and ISO weeks", () => {
    assert.equal(endOfMonth("2026-02-10"), "2026-02-28");
    assert.equal(endOfMonth("2024-02-10"), "2024-02-29");
    assert.equal(weekday("2026-12-21"), 1);
    assert.equal(isoWeek("2026-12-21"), 52);
    assert.equal(isoWeek("2027-01-01"), 53); // Friday: still 2026's week 53
    assert.equal(isoWeek("2027-01-04"), 1);
    assert.equal(isoWeek("2021-01-03"), 53);
  });
});

describe("parseTyped", () => {
  it("reads numbers in the locale's order", () => {
    assert.equal(parseTyped("12/21/2026", "en-US"), "2026-12-21");
    assert.equal(parseTyped("21/12/2026", "en-GB"), "2026-12-21");
    assert.equal(parseTyped("21.12.2026", "de-DE"), "2026-12-21");
    assert.equal(parseTyped("2026-12-21", "en-US"), "2026-12-21");
    assert.equal(parseTyped("12/21/26", "en-US"), "2026-12-21");
  });
  it("reads month names", () => {
    assert.equal(parseTyped("Dec 21, 2026", "en-US"), "2026-12-21");
    assert.equal(parseTyped("21 December 2026", "en-GB"), "2026-12-21");
    assert.equal(parseTyped("21. Dezember 2026", "de-DE"), "2026-12-21");
  });
  it("rejects nonsense", () => {
    assert.equal(parseTyped("13/45/2026", "en-US"), null);
    assert.equal(parseTyped("soon", "en-US"), null);
    assert.equal(parseTyped("", "en-US"), null);
  });
  it("fills a missing year from a fallback, else this year, else the upcoming one", () => {
    assert.equal(parseTyped("28", "en-US", { y: 2026, m: 12, d: 21 }), "2026-12-28");
    assert.equal(parseTyped("28, 2026", "en-US", { y: 2026, m: 12, d: 21 }), "2026-12-28");
    assert.equal(parseTyped("Jun 1", "en-US"), `${thisYear}-06-01`);
    const past = addDays(today(), -10);
    const [, m, d] = past.split("-").map(Number);
    const typed = `${m}/${d}`;
    const expectedYear = Number(past.slice(0, 4)) + (past.slice(0, 4) === String(thisYear) ? 1 : 0);
    assert.equal(parseTyped(typed, "en-US", undefined, "upcoming").slice(0, 4), String(expectedYear));
  });
});

describe("locale", () => {
  it("knows week starts", () => {
    assert.equal(localeWeekStart("en-US"), 0);
    assert.equal(localeWeekStart("de-DE"), 1);
  });
  it("formats ranges and day digits", () => {
    assert.equal(formatRangeISO("2026-12-21", "2026-12-28", "en-US", { dateStyle: "medium" }).replace(/\s/g, " "), "Dec 21 – 28, 2026");
    assert.equal(dayNumber("2026-12-21", "ja-JP"), "21");
    assert.equal(dayNumber("2026-12-21", "ar-EG"), "٢١");
  });
});
