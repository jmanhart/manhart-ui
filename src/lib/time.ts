// Time-of-day helpers for TimePicker. Times are "HH:mm" strings (24-hour,
// no date, no zone). Names, 12 / 24-hour and AM / PM come from Intl.

const HM = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** "14:30" → 870 minutes after midnight, or null. */
export function toMinutes(value: string | null | undefined): number | null {
  const match = value ? HM.exec(value) : null;
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

/** 870 → "14:30" (wraps past midnight). */
export const fromMinutes = (minutes: number) => {
  const m = ((minutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

export const isTime = (value: string | null | undefined) => toMinutes(value) !== null;

const at = (minutes: number) => new Date(Date.UTC(2000, 0, 1, Math.floor(minutes / 60), minutes % 60));

const formatters = new Map<string, Intl.DateTimeFormat>();
function timeFormatter(locale: string | undefined, hour12: boolean | undefined) {
  const key = `${locale ?? ""}|${hour12 ?? ""}`;
  let fmt = formatters.get(key);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", hour12, timeZone: "UTC" });
    formatters.set(key, fmt);
  }
  return fmt;
}

/** Does the locale use a 12-hour clock? */
export function localeHour12(locale?: string): boolean {
  const resolved: object = new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions();
  const cycle = "hourCycle" in resolved ? resolved.hourCycle : undefined;
  return cycle === "h11" || cycle === "h12";
}

/** "14:30" → "2:30 PM" (en-US), "14:30" (de-DE). */
export const formatTime = (value: string, locale?: string, hour12?: boolean) => timeFormatter(locale, hour12).format(at(toMinutes(value)!));

/** "2:00 – 3:30 PM": the locale's own range format where Intl has it. */
export function formatTimeRange(start: string, end: string, locale?: string, hour12?: boolean) {
  const fmt = timeFormatter(locale, hour12) as Intl.DateTimeFormat & { formatRange?: (a: Date, b: Date) => string };
  const a = at(toMinutes(start)!);
  const b = at(toMinutes(end)!);
  return fmt.formatRange ? fmt.formatRange(a, b) : `${fmt.format(a)} – ${fmt.format(b)}`;
}

/** 30 → "30 min", 90 → "1.5 hr", in the locale. */
export function formatDuration(minutes: number, locale?: string) {
  if (minutes < 60) return new Intl.NumberFormat(locale, { style: "unit", unit: "minute", unitDisplay: "short" }).format(minutes);
  return new Intl.NumberFormat(locale, { style: "unit", unit: "hour", unitDisplay: "short", maximumFractionDigits: 2 }).format(minutes / 60);
}

/** The locale's AM / PM words, lower-cased, plus the universal a / p / am / pm. */
function dayPeriods(locale?: string) {
  const word = (h: number) =>
    new Intl.DateTimeFormat(locale, { hour: "numeric", hour12: true, timeZone: "UTC" })
      .formatToParts(at(h * 60))
      .find((p) => p.type === "dayPeriod")
      ?.value.toLocaleLowerCase(locale)
      .replace(/[.\s]/g, "");
  return { am: ["a", "am", word(1)].filter(Boolean) as string[], pm: ["p", "pm", word(13)].filter(Boolean) as string[] };
}

/**
 * Read a typed time: "14:30", "2:30 pm", "2.30p", "230", "1430", "2pm",
 * "noon", "midnight", or the locale's own AM / PM words. Without AM / PM the
 * hour is read as written (24-hour). Returns "HH:mm" or null.
 */
export function parseTypedTime(text: string, locale?: string): string | null {
  const raw = text.trim().toLocaleLowerCase(locale);
  if (!raw) return null;
  if (raw === "noon") return "12:00";
  if (raw === "midnight") return "00:00";
  const marker = raw.replace(/[\d\s:.h]/g, "").replace(/\./g, "");
  const { am, pm } = dayPeriods(locale);
  const isPm = marker !== "" && pm.includes(marker);
  const isAm = marker !== "" && am.includes(marker);
  if (marker && !isPm && !isAm) return null;

  const digits = raw.match(/\d+/g) ?? [];
  let h: number;
  let m = 0;
  if (digits.length >= 2) {
    h = Number(digits[0]);
    m = Number(digits[1].padEnd(2, "0").slice(0, 2));
  } else if (digits.length === 1) {
    const d = digits[0];
    if (d.length <= 2) h = Number(d);
    else if (d.length === 3) [h, m] = [Number(d.slice(0, 1)), Number(d.slice(1))];
    else if (d.length === 4) [h, m] = [Number(d.slice(0, 2)), Number(d.slice(2))];
    else return null;
  } else {
    return null;
  }
  if (isPm || isAm) {
    if (h < 1 || h > 12) return null;
    if (isPm && h < 12) h += 12;
    if (isAm && h === 12) h = 0;
  }
  if (h > 23 || m > 59) return null;
  return fromMinutes(h * 60 + m);
}
