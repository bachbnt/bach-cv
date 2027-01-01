/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

// The `{years}` slot of a sentence owned by a document (the profile summary, the SEO description) filled with the years in software.
// Reachable from the Worker: no Next.js, React or browser APIs.

import type { Lang } from '@/lib/content/schema';
import { yearsSince } from '@/lib/derive/career-years';
import { yearsPhrase } from '@/lib/derive/years-phrase';

/**
 * `{years}` of `text` as "7 years" / "7 năm", counted from `startMonth` (`shell.careerStartMonth`) to `now`. A text without the slot is
 * returned as it is; with no start month the slot is left out rather than a number made up.
 */
export function fillYears(
  text: string,
  startMonth: string | null,
  lang: Lang,
  now: Date = new Date(),
): string {
  if (!text.includes('{years}')) return text;
  const phrase = startMonth
    ? yearsPhrase(yearsSince(startMonth, now), lang)
    : '';
  return text.replaceAll('{years}', phrase);
}
