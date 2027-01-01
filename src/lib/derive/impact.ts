/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

// The headline numbers of a role (`impact`): whether a role has them, which role Home shows, and how their month is written.

import type { Doc, Lang } from '@/lib/content/schema';
import { currentJob } from '@/lib/derive/current-job';
import { formatMonth } from '@/lib/format';

type WithImpact = Pick<Doc<'experience'>, 'impact' | 'impactAsOf'>;

/** A role states numbers only with the month they are true at: a number without a date is not shown. */
export const hasImpact = (job: WithImpact): boolean =>
  job.impact.length > 0 && job.impactAsOf !== null;

/** The role whose numbers Home shows: the current one, when it has any. */
export function impactJob<
  T extends WithImpact & { startMonth: string; endMonth: string | null },
>(jobs: T[]): T | undefined {
  const job = currentJob(jobs);
  return job && hasImpact(job) ? job : undefined;
}

/** The month of the numbers: `Nov 2026` in English, `11/2026` in Vietnamese. */
export const impactMonth = (ym: string, lang: Lang): string =>
  lang === 'vi' ? `${ym.slice(5, 7)}/${ym.slice(0, 4)}` : formatMonth(ym, lang);
