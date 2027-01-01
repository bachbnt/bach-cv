/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { useId } from 'react';
import { impactCopy } from '@/content/copy/impact';
import { fill } from '@/lib/chat/fill';
import type { Doc } from '@/lib/content/schema';
import { hasImpact, impactMonth } from '@/lib/derive/impact';
import { useCopy } from '@/lib/i18n/copy';
import { useLang } from '@/lib/i18n/language';
import { cn } from 'cn';
import {
  IMPACT_CARD,
  IMPACT_GRID,
  IMPACT_LABEL,
  IMPACT_TITLE,
  IMPACT_VALUE,
} from '@/components/impact-layout';

/**
 * The headline numbers of a role: the heading with their month and a card for each. Every skin shows this one block; it draws with the
 * shadcn tokens, which each skin defines, and `className` / `cardClassName` are for what a skin's surface needs besides. Nothing is shown
 * for a role without numbers.
 */
export function ImpactStats({
  job,
  className,
  cardClassName,
}: {
  job: Doc<'experience'>;
  className?: string;
  cardClassName?: string;
}) {
  const copy = useCopy(impactCopy);
  const { lang } = useLang();
  const id = useId();
  if (!hasImpact(job) || !job.impactAsOf) return null;

  return (
    <section aria-labelledby={id} className={cn('@container', className)}>
      <p id={id} className={IMPACT_TITLE}>
        {fill(copy.title, { month: impactMonth(job.impactAsOf, lang) })}
      </p>
      <ul className={IMPACT_GRID}>
        {job.impact.map((stat) => (
          <li key={stat.label} className={cn(IMPACT_CARD, cardClassName)}>
            <strong className={IMPACT_VALUE}>{stat.value}</strong>
            <span className={IMPACT_LABEL}>{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
