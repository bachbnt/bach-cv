/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { useSyncExternalStore } from 'react';
import { stableNow } from '@/hooks/use-now';
import { yearsSince } from '@/lib/derive/career-years';
import { yearsPhrase } from '@/lib/derive/years-phrase';
import { fill } from '@/lib/chat/fill';
import { shell } from '@/lib/content/shell';
import { useLang } from '@/lib/i18n/language';

const subscribe = () => () => {};

/** The month the static HTML was built in (`next.config.ts`), so that the HTML says a real number and hydration agrees with it. */
const builtAt = (): Date => {
  const [year, month] = (process.env.BUILD_MONTH ?? '').split('-').map(Number);
  return year && month ? new Date(year, month - 1, 1) : stableNow();
};

const yearsAt = (now: Date): number | null =>
  shell.careerStartMonth ? yearsSince(shell.careerStartMonth, now) : null;

/**
 * The years in software, counted from `shell.careerStartMonth`, or `null` when the shell has none. The one number every page and skin
 * states. It is known without reading Firestore: the static HTML counts up to the month of the build, the browser up to now.
 */
export function useCareerYears(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => yearsAt(stableNow()),
    () => yearsAt(builtAt()),
  );
}

/**
 * A sentence of the copy that says the years in software: `withYears` has the slot `{years}`; `withoutYears` is the same sentence without
 * it, for a shell with no start month, so a number is never invented. `spelled` writes the number as a word for a sentence that starts
 * with it.
 */
export function useYearsText(
  withYears: string,
  withoutYears: string,
  options: { spelled?: boolean } = {},
): string {
  const years = useCareerYears();
  const { lang } = useLang();
  if (years === null) return withoutYears;
  return fill(withYears, { years: yearsPhrase(years, lang, options) });
}
