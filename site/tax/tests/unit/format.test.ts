import { describe, expect, it } from 'vitest';
import { estimateReadingMinutes, formatIsoDate } from '@/lib/format';
import { resolveToolLink } from '@/lib/tools';

describe('format', () => {
  it('formats ISO dates without a timezone shift', () => {
    expect(formatIsoDate('2026-12-11')).toBe('11 Dec 2026');
    expect(formatIsoDate('not a date')).toBe('not a date');
  });

  it('estimates reading time from prose only', () => {
    const words = Array.from({ length: 440 }, () => 'word').join(' ');
    expect(estimateReadingMinutes(`---\ntitle: x\n---\n${words}\n\`\`\`\n${words}\n\`\`\``)).toBe(2);
    expect(estimateReadingMinutes('')).toBe(1);
  });
});

describe('resolveToolLink', () => {
  it('knows the linked money tools and falls back for others', () => {
    expect(resolveToolLink('money', 'hra').href).toBe('https://oriz.in/money/hra/');
    expect(resolveToolLink('money', 'gst-split')).toMatchObject({
      title: 'Gst Split tool',
      href: 'https://oriz.in/money/gst-split/',
    });
  });
});
