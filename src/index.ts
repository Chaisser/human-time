export interface HumanTimeOptions {
  locale?: string;
  now?: Date;
  maxUnits?: number;
}

const SECONDS = 1000;
const MINUTES = 60 * SECONDS;
const HOURS = 60 * MINUTES;
const DAY = 24 * HOURS;
const WEEK = 7 * DAY;
const MONTH = 30 * DAY;
const YEAR = 365 * DAY;

const UNIT_LABELS: Record<string, Record<string, string>> = {
  en: {
    second: 'second',
    seconds: 'seconds',
    minute: 'minute',
    minutes: 'minutes',
    hour: 'hour',
    hours: 'hours',
    day: 'day',
    days: 'days',
    week: 'week',
    weeks: 'weeks',
    month: 'month',
    months: 'months',
    year: 'year',
    years: 'years',
    ago: 'ago',
    in: 'in',
    justNow: 'just now',
    lessThan: 'less than'
  },
  tr: {
    second: 'saniye',
    seconds: 'saniye',
    minute: 'dakika',
    minutes: 'dakika',
    hour: 'saat',
    hours: 'saat',
    day: 'gün',
    days: 'gün',
    week: 'hafta',
    weeks: 'hafta',
    month: 'ay',
    months: 'ay',
    year: 'yıl',
    years: 'yıl',
    ago: 'önce',
    in: 'sonra',
    justNow: 'şimdi',
    lessThan: 'yaklaşık'
  }
};

function getUnit(time: number): { value: number; unit: string } {
  const absTime = Math.abs(time);

  if (absTime < MINUTES) return { value: Math.floor(absTime / SECONDS), unit: 'second' };
  if (absTime < HOURS) return { value: Math.floor(absTime / MINUTES), unit: 'minute' };
  if (absTime < DAY) return { value: Math.floor(absTime / HOURS), unit: 'hour' };
  if (absTime < WEEK) return { value: Math.floor(absTime / DAY), unit: 'day' };
  if (absTime < MONTH) return { value: Math.floor(absTime / WEEK), unit: 'week' };
  if (absTime < YEAR) return { value: Math.floor(absTime / MONTH), unit: 'month' };
  return { value: Math.floor(absTime / YEAR), unit: 'year' };
}

/**
 * Format a date relative to now
 * @param date - Date to format
 * @param options - Options for formatting
 * @returns Human readable time string
 */
export function humanTime(date: Date | number | string, options: HumanTimeOptions = {}): string {
  const locale = options.locale || 'en';
  const now = options.now ? new Date(options.now) : new Date();
  const targetDate = new Date(date);
  const diff = targetDate.getTime() - now.getTime();

  const labels = UNIT_LABELS[locale] || UNIT_LABELS.en;

  if (Math.abs(diff) < 1000) {
    return labels.justNow;
  }

  const { value, unit } = getUnit(diff);
  const pluralKey = value === 1 ? unit : unit + 's';
  const unitLabel = labels[pluralKey];

  if (diff > 0) {
    return `${labels.in} ${value} ${unitLabel}`;
  }
  return `${value} ${unitLabel} ${labels.ago}`;
}

/**
 * Format a date that is in the past
 */
export function timeAgo(date: Date | number | string, options: Omit<HumanTimeOptions, 'now'> = {}): string {
  return humanTime(date, options);
}

/**
 * Format a date that is in the future
 */
export function timeIn(date: Date | number | string, options: Omit<HumanTimeOptions, 'now'> = {}): string {
  return humanTime(date, options);
}

/**
 * Format a time duration
 */
export function duration(ms: number, options: HumanTimeOptions = {}): string {
  const locale = options.locale || 'en';
  const labels = UNIT_LABELS[locale] || UNIT_LABELS.en;

  if (ms < 1000) return `${ms}ms`;

  const { value, unit } = getUnit(ms);
  const pluralKey = value === 1 ? unit : unit + 's';
  const unitLabel = labels[pluralKey];

  return `${value} ${unitLabel}`;
}

/**
 * Create a relative time formatter
 */
export function createFormatter(options: HumanTimeOptions = {}) {
  return (date: Date | number | string) => humanTime(date, options);
}
