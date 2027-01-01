/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { ImpactStats } from '@/components/impact-stats';
import { ImpactStatsSkeleton } from '@/components/impact-stats-skeleton';
import { LoadingBlock } from '@/components/loading-block';
import { impactJob } from '@/lib/derive/impact';
import { useContentQuery } from '@/lib/query/use-content';

/**
 * The headline numbers of the current role, for Home in every skin: blank cards of the same size while the roles load, then the block,
 * or nothing when the current role has none.
 */
export function HomeImpact({
  className,
  cardClassName,
}: {
  className?: string;
  cardClassName?: string;
}) {
  const { data: jobs, isPending } = useContentQuery('experience');
  if (isPending)
    return (
      <LoadingBlock>
        <ImpactStatsSkeleton
          className={className}
          cardClassName={cardClassName}
        />
      </LoadingBlock>
    );

  const job = impactJob(jobs ?? []);
  if (!job) return null;
  return (
    <ImpactStats
      job={job}
      className={className}
      cardClassName={cardClassName}
    />
  );
}
