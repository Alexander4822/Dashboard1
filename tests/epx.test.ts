import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseEpxHtml, projectedValue } from '../src/lib/epx';

describe('EPX parser', () => {
  it('parses month rows', () => {
    const html = fs.readFileSync('tests/fixtures/epx_sample.html', 'utf8');
    const rows = parseEpxHtml(html);
    expect(rows[0].month).toBe('2026-01');
    expect(rows[1].existinghome).toBe(181);
  });

  it('projects value via index ratio', () => {
    expect(projectedValue(100000, 100, 120)).toBe(120000);
  });
});
