/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { useYearsText } from '@/lib/query/use-career-years';

/** `useYearsText` as a node, for a Server Component or a slot that takes a node. The static HTML carries the number. */
export function YearsText({
  withYears,
  withoutYears,
  spelled,
}: {
  withYears: string;
  withoutYears: string;
  spelled?: boolean;
}) {
  return <>{useYearsText(withYears, withoutYears, { spelled })}</>;
}
