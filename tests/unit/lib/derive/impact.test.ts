/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

import { describe, expect, it } from 'vitest';
import { hasImpact, impactJob, impactMonth } from '@/lib/derive/impact';

const stats = [{ value: '54%', label: 'of bugs handled by AI' }];
const job = (
  startMonth: string,
  endMonth: string | null,
  impact = stats,
  impactAsOf: string | null = '2026-11',
) => ({ startMonth, endMonth, impact, impactAsOf });

describe('the headline numbers of a role', () => {
  it('are shown only with numbers and the month they are true at', () => {
    expect(hasImpact(job('2026-01', null))).toBe(true);
    expect(hasImpact(job('2026-01', null, []))).toBe(false);
    expect(hasImpact(job('2026-01', null, stats, null))).toBe(false);
  });

  it('on Home are those of the current role, never of an old one', () => {
    const current = job('2026-01', null);
    expect(impactJob([job('2022-05', '2026-01'), current])).toBe(current);
    expect(
      impactJob([job('2022-05', '2026-01'), job('2026-01', null, [])]),
    ).toBeUndefined();
  });

  it('write their month as each language does', () => {
    expect(impactMonth('2026-11', 'en')).toBe('Nov 2026');
    expect(impactMonth('2026-11', 'vi')).toBe('11/2026');
  });
});
