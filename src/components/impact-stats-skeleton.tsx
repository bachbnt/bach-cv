/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

import {
  IMPACT_CARD,
  IMPACT_GRID,
  IMPACT_LABEL,
} from '@/components/impact-layout';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from 'cn';

/** How many numbers the block usually has. */
const CARDS = 4;

/** The headline numbers while the roles load: the heading and the cards of `ImpactStats`, at its sizes, with blank shapes. */
export function ImpactStatsSkeleton({
  className,
  cardClassName,
}: {
  className?: string;
  cardClassName?: string;
}) {
  return (
    <div className={cn('@container', className)}>
      <div className='mb-2 flex h-5 items-center'>
        <Skeleton className='h-3.5 w-48' />
      </div>
      <div className={IMPACT_GRID}>
        {Array.from({ length: CARDS }, (_, i) => (
          <div key={i} className={cn(IMPACT_CARD, cardClassName)}>
            <div className='flex h-8 items-center'>
              <Skeleton className='h-6 w-16' />
            </div>
            <div className={IMPACT_LABEL}>
              <Skeleton className='mt-1 h-3 w-4/5' />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
