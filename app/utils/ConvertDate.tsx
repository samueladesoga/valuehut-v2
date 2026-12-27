const ordinalRules = new Intl.PluralRules("en-US", { type: "ordinal" });
const ordinalSuffix: Record<string, string> = { one: "st", two: "nd", few: "rd", other: "th" };

/** e.g. "March 5th, 2026" (UTC). */
export function convertDateLong(dateString: string | number | Date): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "Date unavailable";

  const parts = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = Number(get("day"));
  return `${get("month")} ${day}${ordinalSuffix[ordinalRules.select(day)]}, ${get("year")}`;
}

/** e.g. "05 Mar 26" (UTC). */
export function convertDate(dateString: string | number | Date) {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "2-digit",
    timeZone: "UTC",
  }).format(date);
}

export function getMonthAndDay(dateInput: string | Date, timeZone: string): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (isNaN(date.getTime())) throw new Error('Invalid date input');

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    month: 'short',
    day: '2-digit',
  }).formatToParts(date);

  const month = parts.find(p => p.type === 'month')?.value ?? '';
  const day = parts.find(p => p.type === 'day')?.value ?? '';

  return `${month} ${day}`; // e.g., "Sep 16"
}

export function getYear(dateInput: string): string {
  const date = new Date(dateInput);
  return date.getUTCFullYear().toString();
}

function parseDate(date: string, timeZone: string, referenceDate?: string): Date | null {
  // If only day is provided (like "15")
  if (!date.includes(" ") && referenceDate) {
    // Try parsing the referenceDate into a real Date first
    const ref = new Date(referenceDate);

    if (isNaN(ref.getTime())) {
      return null; // invalid referenceDate
    }

    // Extract month and year safely
    const month = ref.toLocaleString("en-GB", { month: "long", timeZone: timeZone});
    const year = ref.getFullYear();

    // Construct a full date string
    const fullDate = `${month} ${date}, ${year}`;
    const parsed = new Date(fullDate);

    return isNaN(parsed.getTime()) ? null : parsed;
  }

  // Try parsing directly
  const parsed = new Date(date);
  return isNaN(parsed.getTime()) ? null : parsed;
};

// Calendar day of a date in the class's own time zone, so the result is the
// same on the server and in every visitor's browser (no hydration mismatch).
function dayKey(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { year: get("year"), month: `${get("year")}-${get("month")}`, day: `${get("year")}-${get("month")}-${get("day")}` };
}

export function getDisplayDate(startDate: string, endDate: string, timeZone: string): string {
  const start = parseDate(startDate, timeZone);
  const end = parseDate(endDate, timeZone);

  if (!start) return "Date Unavailable";

  const s = dayKey(start, timeZone);
  const e = end ? dayKey(end, timeZone) : null;

  if (!end || !e || s.day === e.day) {
    return new Intl.DateTimeFormat("en-GB", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone,
    }).format(start);
  }

  const sameMonth = s.month === e.month;
  const sameYear = s.year === e.year;

  const formattedStart = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: sameMonth ? undefined : "short",
    year: sameYear ? undefined : "numeric",
    timeZone,
  }).format(start);
  const formattedEnd = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone,
  }).format(end);

  return `${formattedStart}–${formattedEnd}`;
}
