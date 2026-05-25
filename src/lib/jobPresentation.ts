import type { JobType } from "../types";

export type BadgeVariant = "default" | "info" | "success" | "warning" | "error";

export const jobTypeBadgeVariant: Record<JobType, BadgeVariant> = {
  job: "info",
  ausbildung: "success",
  studium: "warning",
  sprachkurs: "default",
};

export const jobTypeAccentClass: Record<JobType, string> = {
  job: "bg-primary-500",
  ausbildung: "bg-success-500",
  studium: "bg-warning-500",
  sprachkurs: "bg-gray-400",
};

const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;
const MS_PER_DAY = MS_PER_SECOND * SECONDS_PER_MINUTE * MINUTES_PER_HOUR * HOURS_PER_DAY;

/** Approximate month length for "vor N Monaten" output — accuracy is not the point here. */
const DAYS_PER_MONTH = 30;
const DAYS_PER_YEAR = 365;

const pluralizeDe = (n: number, one: string, many: string): string => (n === 1 ? one : many);

/**
 * German "X ago" formatter for job posting timestamps.
 *
 * Resolution:
 *   - same day        → "Heute"
 *   - one day ago     → "Gestern"
 *   - 2 to 29 days    → "vor N Tagen"
 *   - 30 to 364 days  → "vor N Monaten" (with month/Monat singular variant)
 *   - 365+ days       → "vor N Jahren" (with Jahr/Jahre singular variant)
 *
 * Months/years are approximate (30 d / 365 d) — that's fine for "posted N
 * ago" UX. If sub-day precision becomes needed, switch to
 * Intl.RelativeTimeFormat with numeric: 'auto'.
 */
export function timeAgoDe(date: string): string {
  const diffMs = Date.now() - new Date(date).getTime();
  const days = Math.floor(diffMs / MS_PER_DAY);

  if (days <= 0) return "Heute";
  if (days === 1) return "Gestern";
  if (days < DAYS_PER_MONTH) return `vor ${days} Tagen`;

  if (days < DAYS_PER_YEAR) {
    const months = Math.floor(days / DAYS_PER_MONTH);
    return `vor ${months} ${pluralizeDe(months, "Monat", "Monaten")}`;
  }

  const years = Math.floor(days / DAYS_PER_YEAR);
  return `vor ${years} ${pluralizeDe(years, "Jahr", "Jahren")}`;
}
