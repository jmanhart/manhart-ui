// Time maths behind TimePicker: `pnpm test`.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatDuration, formatTime, formatTimeRange, fromMinutes, localeHour12, parseTypedTime, toMinutes } from "../src/lib/time.ts";

const spaces = (s) => s.replace(/\s/g, " ");

describe("minutes", () => {
  it("round-trips and rejects bad times", () => {
    assert.equal(toMinutes("14:30"), 870);
    assert.equal(toMinutes("24:00"), null);
    assert.equal(toMinutes("9:30"), null);
    assert.equal(fromMinutes(870), "14:30");
    assert.equal(fromMinutes(1440 + 15), "00:15");
  });
});

describe("parseTypedTime", () => {
  it("reads the ways people type times", () => {
    const cases = {
      "14:30": "14:30",
      "2:30 pm": "14:30",
      "2:30PM": "14:30",
      "2.30p": "14:30",
      "2 p.m.": "14:00",
      "230": "02:30",
      "1430": "14:30",
      "2pm": "14:00",
      "12am": "00:00",
      "12pm": "12:00",
      "12:15 am": "00:15",
      noon: "12:00",
      midnight: "00:00",
      "9": "09:00",
      "14h30": "14:30",
    };
    for (const [text, want] of Object.entries(cases)) assert.equal(parseTypedTime(text, "en-US"), want, text);
  });
  it("rejects nonsense", () => {
    for (const text of ["", "soon", "25:00", "13pm", "2:61", "12345", "2 xm"]) assert.equal(parseTypedTime(text, "en-US"), null, text);
  });
});

describe("locale", () => {
  it("knows 12 / 24 hour clocks", () => {
    assert.equal(localeHour12("en-US"), true);
    assert.equal(localeHour12("de-DE"), false);
  });
  it("formats times, ranges and durations", () => {
    assert.equal(spaces(formatTime("14:30", "en-US")), "2:30 PM");
    assert.equal(formatTime("14:30", "de-DE"), "14:30");
    assert.equal(spaces(formatTime("14:30", "en-US", false)), "14:30");
    assert.match(spaces(formatTimeRange("14:00", "15:30", "en-US")), /^2:00 – 3:30 PM$/);
    assert.equal(formatDuration(30, "en-US"), "30 min");
    assert.equal(formatDuration(90, "en-US"), "1.5 hr");
    assert.equal(formatDuration(60, "en-US"), "1 hr");
  });
});
