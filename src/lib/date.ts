// Calendar-date helpers for Calendar / DatePicker. Dates are ISO strings
// ("2026-12-21") with no time or zone: arithmetic runs in UTC so a date never
// shifts by a day across time zones or DST. No dependencies; names and week
// starts come from Intl.

export interface YMD {
  y: number;
  m: number; // 1–12
  d: number;
}

const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

/** "2026-12-21" → { y, m, d }, or null when it isn't a real calendar date. */
export function parseISO(value: string | null | undefined): YMD | null {
  const match = value ? ISO.exec(value) : null;
  if (!match) return null;
  const [y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])];
  return m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m) ? { y, m, d } : null;
}

export const toISO = ({ y, m, d }: YMD) =>
  `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

export const daysInMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();

const utc = (iso: string) => {
  const { y, m, d } = parseISO(iso)!;
  return new Date(Date.UTC(y, m - 1, d));
};

const fromUTC = (date: Date) => toISO({ y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() });

export function addDays(iso: string, days: number): string {
  const date = utc(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return fromUTC(date);
}

/** Same day `months` later, clamped to the end of a shorter month (Jan 31 + 1 → Feb 28). */
export function addMonths(iso: string, months: number): string {
  const { y, m, d } = parseISO(iso)!;
  const index = y * 12 + (m - 1) + months;
  const ny = Math.floor(index / 12);
  const nm = (index % 12) + 1;
  return toISO({ y: ny, m: nm, d: Math.min(d, daysInMonth(ny, nm)) });
}

/** 0 = Sunday … 6 = Saturday. */
export const weekday = (iso: string) => utc(iso).getUTCDay();

/** First day of the month containing `iso`. */
export const startOfMonth = (iso: string) => `${iso.slice(0, 7)}-01`;

/** Last day of the month containing `iso`. */
export const endOfMonth = (iso: string) => addDays(addMonths(startOfMonth(iso), 1), -1);

/** Whole days from `a` to `b` (negative when `b` is earlier). */
export const daysBetween = (a: string, b: string) => Math.round((utc(b).getTime() - utc(a).getTime()) / 86_400_000);

/** ISO 8601 week number (weeks start Monday; week 1 holds the first Thursday). */
export function isoWeek(iso: string): number {
  const date = utc(iso);
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day); // the Thursday of this week
  const yearStart = Date.UTC(date.getUTCFullYear(), 0, 1);
  return Math.ceil(((date.getTime() - yearStart) / 86_400_000 + 1) / 7);
}

/** Today in the user's own time zone. */
export function today(): string {
  const now = new Date();
  return toISO({ y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() });
}

export const clampISO = (iso: string, min?: string, max?: string) =>
  min && iso < min ? min : max && iso > max ? max : iso;

/** The locale's first day of the week (0 = Sunday), from Intl where the browser exposes it. */
export function localeWeekStart(locale?: string): number {
  try {
    const loc = new Intl.Locale(locale ?? new Intl.DateTimeFormat().resolvedOptions().locale) as Intl.Locale & {
      getWeekInfo?: () => { firstDay: number };
      weekInfo?: { firstDay: number };
    };
    const first = loc.getWeekInfo?.().firstDay ?? loc.weekInfo?.firstDay;
    if (first) return first % 7; // Intl: 1 = Monday … 7 = Sunday
  } catch {
    // Unknown locale: fall through.
  }
  return 0;
}

const formatters = new Map<string, Intl.DateTimeFormat>();

/** Intl.DateTimeFormat in UTC (matching our UTC arithmetic), cached per locale + options. */
export function formatter(locale: string | undefined, options: Intl.DateTimeFormatOptions) {
  const key = `${locale ?? ""}|${JSON.stringify(options)}`;
  let fmt = formatters.get(key);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
    formatters.set(key, fmt);
  }
  return fmt;
}

export const formatISO = (iso: string, locale: string | undefined, options: Intl.DateTimeFormatOptions) =>
  formatter(locale, options).format(utc(iso));

/** The day of the month in the locale's digits, without suffixes ("21", not "21日"). */
export const dayNumber = (iso: string, locale: string | undefined) =>
  formatter(locale, { day: "numeric" })
    .formatToParts(utc(iso))
    .find((part) => part.type === "day")?.value ?? String(Number(iso.slice(8)));

export function formatRangeISO(start: string, end: string, locale: string | undefined, options: Intl.DateTimeFormatOptions) {
  const fmt = formatter(locale, options) as Intl.DateTimeFormat & { formatRange?: (a: Date, b: Date) => string };
  return fmt.formatRange ? fmt.formatRange(utc(start), utc(end)) : `${fmt.format(utc(start))} – ${fmt.format(utc(end))}`;
}

/**
 * Read a typed date: ISO ("2026-12-21"), numeric in the locale's order
 * ("12/21/2026" en-US, "21.12.2026" de), or with a month name
 * ("Dec 21, 2026", "21 December 2026"). Missing parts come from `fallback`
 * (a range's end "28" or "Jan 4" borrows the start's month / year), else
 * this year — or, with `year: "upcoming"`, the next time that date comes round.
 */
export function parseTyped(text: string, locale?: string, fallback?: YMD, year: "current" | "upcoming" = "current"): string | null {
  const trimmed = text.trim();
  if (!trimmed) return null;
  if (parseISO(trimmed)) return trimmed;

  const tokens = trimmed.match(/\p{L}+|\d+/gu) ?? [];
  const words = tokens.filter((t) => /\p{L}/u.test(t));
  const numbers = tokens.filter((t) => /^\d+$/.test(t)).map(Number);
  const thisYear = Number(today().slice(0, 4));
  let y: number | undefined;
  let m: number | undefined;
  let d: number | undefined;

  if (words.length) {
    m = monthFromWord(words[0], locale);
    if (!m) return null;
    const yearAt = numbers.findIndex((n) => n > 31);
    if (yearAt >= 0) y = numbers.splice(yearAt, 1)[0];
    d = numbers[0];
    if (y === undefined && numbers[1] !== undefined) y = numbers[1];
  } else if (numbers.length === 1 && fallback) {
    ({ y, m } = fallback);
    d = numbers[0];
  } else if (numbers.length === 2 && fallback && numbers.some((n) => n > 31)) {
    m = fallback.m;
    y = numbers.find((n) => n > 31);
    d = numbers.find((n) => n <= 31);
  } else {
    if (numbers.length < 2) return null;
    const order = numericOrder(locale);
    const parts: Partial<Record<"y" | "m" | "d", number>> = {};
    const fields = numbers.length === 2 ? order.filter((f) => f !== "y") : order;
    fields.forEach((field, i) => (parts[field] = numbers[i]));
    ({ y, m, d } = parts);
  }

  const guessed = y === undefined && !fallback;
  if (y === undefined) y = fallback?.y ?? thisYear;
  else if (y < 100) y += 2000;
  if (!m || !d) return null;
  if (guessed && year === "upcoming" && parseISO(toISO({ y, m, d })) && toISO({ y, m, d }) < today()) y += 1;
  return parseISO(toISO({ y, m, d })) ? toISO({ y, m, d }) : null;
}

function numericOrder(locale?: string): ("y" | "m" | "d")[] {
  const parts = formatter(locale, { year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(Date.UTC(2026, 11, 21)));
  const order = parts.flatMap((p) => (p.type === "year" ? ["y"] : p.type === "month" ? ["m"] : p.type === "day" ? ["d"] : [])) as (
    | "y"
    | "m"
    | "d"
  )[];
  return order.length === 3 ? order : ["m", "d", "y"];
}

function monthFromWord(word: string, locale?: string): number | undefined {
  const needle = word.toLocaleLowerCase(locale);
  if (needle.length < 3) return undefined;
  for (const style of ["long", "short"] as const) {
    const fmt = formatter(locale, { month: style });
    for (let m = 1; m <= 12; m++) {
      const name = fmt.format(new Date(Date.UTC(2026, m - 1, 1))).toLocaleLowerCase(locale).replace(/\.$/, "");
      if (name.startsWith(needle) || needle.startsWith(name)) return m;
    }
  }
  return undefined;
}

/**
 * The date helpers the kit uses, for building presets and limits with the
 * same "YYYY-MM-DD" strings: `dates.addDays(dates.today(), -6)`.
 */
export const dates = {
  today,
  addDays,
  addMonths,
  startOfMonth,
  endOfMonth,
  daysBetween,
  isValid: (value: string | null | undefined) => parseISO(value) !== null,
};
