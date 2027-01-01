/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import shell from '@/content/shell.json';
import { fillYears } from '@/lib/derive/fill-years';

const now = new Date(2027, 0, 1);

describe('fillYears', () => {
  it('writes the years in software in the slot, in the language', () => {
    expect(fillYears('After {years} in software', '2020-03', 'en', now)).toBe(
      'After 7 years in software',
    );
    expect(fillYears('Sau {years} làm việc', '2020-03', 'vi', now)).toBe(
      'Sau 7 năm làm việc',
    );
  });

  it('leaves a text without the slot alone, and never makes a number up', () => {
    expect(fillYears('No slot', '2020-03', 'en', now)).toBe('No slot');
    expect(fillYears('[{years}]', null, 'en', now)).toBe('[]');
  });
});

describe('the one source of the years in software', () => {
  const seed = JSON.parse(readFileSync('tests/fixtures/seed.json', 'utf8'));

  it('is the month the first visible role began, in the shell and in its copy in Firestore', () => {
    const first = (
      Object.values(seed.experience) as {
        startMonth: string;
        visible: boolean;
      }[]
    )
      .filter((job) => job.visible)
      .map((job) => job.startMonth)
      .sort()[0];
    expect(shell.careerStartMonth).toBe(first);
    expect(seed.site.shell.careerStartMonth).toBe(first);
  });

  it('is not written out as a number anywhere in the shell or the profile', () => {
    const texts = JSON.stringify([shell, seed.site.shell, seed.site.profile]);
    expect(texts).not.toMatch(/\d+ (years|năm)/);
  });
});
