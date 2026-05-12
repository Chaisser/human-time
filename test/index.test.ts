import { describe, it, expect } from 'vitest';
import { humanTime, timeAgo, timeIn, duration, createFormatter } from '../src/index';

describe('@chaisser/human-time', () => {
  describe('humanTime', () => {
    it('formats just now', () => {
      const now = new Date();
      expect(humanTime(now)).toBe('just now');
    });

    it('formats seconds ago', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 30 * 1000);
      expect(humanTime(past)).toBe('30 seconds ago');
    });

    it('formats seconds in', () => {
      const now = new Date();
      const future = new Date(now.getTime() + 30 * 1000);
      expect(humanTime(future)).toBe('in 30 seconds');
    });

    it('formats minutes ago', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 5 * 60 * 1000);
      expect(humanTime(past)).toBe('5 minutes ago');
    });

    it('formats minutes in', () => {
      const now = new Date();
      const future = new Date(now.getTime() + 5 * 60 * 1000);
      expect(humanTime(future)).toBe('in 5 minutes');
    });

    it('formats hours ago', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 3 * 60 * 60 * 1000);
      expect(humanTime(past)).toBe('3 hours ago');
    });

    it('formats days ago', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);
      expect(humanTime(past)).toBe('2 days ago');
    });

    it('formats weeks ago', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 2 * 7 * 24 * 60 * 60 * 1000);
      expect(humanTime(past)).toBe('2 weeks ago');
    });

    it('formats months ago', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 2 * 30 * 24 * 60 * 60 * 1000);
      expect(humanTime(past)).toBe('2 months ago');
    });

    it('formats years ago', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 2 * 365 * 24 * 60 * 60 * 1000);
      expect(humanTime(past)).toBe('2 years ago');
    });

    it('accepts string date', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 5 * 60 * 1000).toISOString();
      expect(humanTime(past)).toBe('5 minutes ago');
    });

    it('accepts number timestamp', () => {
      const now = new Date();
      const past = now.getTime() - 5 * 60 * 1000;
      expect(humanTime(past)).toBe('5 minutes ago');
    });

    it('supports Turkish locale', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 5 * 60 * 1000);
      expect(humanTime(past, { locale: 'tr' })).toBe('5 dakika önce');
    });

    it('supports Turkish future', () => {
      const now = new Date();
      const future = new Date(now.getTime() + 5 * 60 * 1000);
      expect(humanTime(future, { locale: 'tr' })).toBe('sonra 5 dakika');
    });

    it('uses custom now', () => {
      const now = new Date('2024-01-01T00:00:00Z');
      const past = new Date('2023-12-31T23:55:00Z');
      expect(humanTime(past, { now })).toBe('5 minutes ago');
    });
  });

  describe('timeAgo', () => {
    it('alias for humanTime', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 5 * 60 * 1000);
      expect(timeAgo(past)).toBe('5 minutes ago');
    });
  });

  describe('timeIn', () => {
    it('alias for humanTime', () => {
      const now = new Date();
      const future = new Date(now.getTime() + 5 * 60 * 1000);
      expect(timeIn(future)).toBe('in 5 minutes');
    });
  });

  describe('duration', () => {
    it('formats milliseconds', () => {
      expect(duration(500)).toBe('500ms');
    });

    it('formats seconds', () => {
      expect(duration(5000)).toBe('5 seconds');
    });

    it('formats minutes', () => {
      expect(duration(5 * 60 * 1000)).toBe('5 minutes');
    });

    it('formats hours', () => {
      expect(duration(3 * 60 * 60 * 1000)).toBe('3 hours');
    });

    it('supports Turkish locale', () => {
      expect(duration(5000, { locale: 'tr' })).toBe('5 saniye');
    });
  });

  describe('createFormatter', () => {
    it('creates a formatter with options', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 5 * 60 * 1000);

      const formatter = createFormatter({ locale: 'tr' });
      expect(formatter(past)).toBe('5 dakika önce');
    });

    it('reuses the same formatter', () => {
      const now = new Date();
      const past = new Date(now.getTime() - 5 * 60 * 1000);
      const future = new Date(now.getTime() + 5 * 60 * 1000);

      const formatter = createFormatter({ locale: 'tr' });
      expect(formatter(past)).toBe('5 dakika önce');
      expect(formatter(future)).toBe('sonra 5 dakika');
    });
  });
});
