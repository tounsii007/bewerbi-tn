import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { timeAgoDe, jobTypeBadgeVariant, jobTypeAccentClass } from '../jobPresentation';

const FIXED_NOW = new Date('2026-06-15T12:00:00Z').getTime();
const MS_PER_DAY = 86_400_000;

const daysAgo = (n: number): string =>
  new Date(FIXED_NOW - n * MS_PER_DAY).toISOString();

beforeAll(() => {
  vi.useFakeTimers();
  vi.setSystemTime(FIXED_NOW);
});

afterAll(() => {
  vi.useRealTimers();
});

describe('timeAgoDe', () => {
  it('"Heute" for same day', () => {
    expect(timeAgoDe(daysAgo(0))).toBe('Heute');
  });

  it('"Heute" for a future date (clock skew)', () => {
    expect(timeAgoDe(daysAgo(-2))).toBe('Heute');
  });

  it('"Gestern" exactly one day ago', () => {
    expect(timeAgoDe(daysAgo(1))).toBe('Gestern');
  });

  it('"vor N Tagen" for 2 .. 29 days', () => {
    expect(timeAgoDe(daysAgo(2))).toBe('vor 2 Tagen');
    expect(timeAgoDe(daysAgo(15))).toBe('vor 15 Tagen');
    expect(timeAgoDe(daysAgo(29))).toBe('vor 29 Tagen');
  });

  it('"vor 1 Monat" — singular at 30 days', () => {
    expect(timeAgoDe(daysAgo(30))).toBe('vor 1 Monat');
  });

  it('"vor N Monaten" — plural for 60 days .. just under a year', () => {
    expect(timeAgoDe(daysAgo(60))).toBe('vor 2 Monaten');
    expect(timeAgoDe(daysAgo(364))).toBe('vor 12 Monaten');
  });

  it('"vor 1 Jahr" — singular at 365 days', () => {
    expect(timeAgoDe(daysAgo(365))).toBe('vor 1 Jahr');
  });

  it('"vor N Jahren" — plural after the second year', () => {
    expect(timeAgoDe(daysAgo(365 * 2))).toBe('vor 2 Jahren');
    expect(timeAgoDe(daysAgo(365 * 5))).toBe('vor 5 Jahren');
  });
});

describe('jobTypeBadgeVariant', () => {
  it('maps every JobType to a defined badge variant', () => {
    // Static tuple of all current JobType keys — if the type grows, this
    // test still compiles but won't actually enforce coverage. The TS
    // `Record<JobType, BadgeVariant>` on the const itself enforces that
    // at build time; this test only asserts the runtime values are sane.
    expect(jobTypeBadgeVariant.job).toBeDefined();
    expect(jobTypeBadgeVariant.ausbildung).toBeDefined();
    expect(jobTypeBadgeVariant.studium).toBeDefined();
    expect(jobTypeBadgeVariant.sprachkurs).toBeDefined();
  });
});

describe('jobTypeAccentClass', () => {
  it('every accent class starts with bg-', () => {
    for (const v of Object.values(jobTypeAccentClass)) {
      expect(v).toMatch(/^bg-/);
    }
  });
});
