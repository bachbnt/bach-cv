/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

import { SKELETON_COUNTS } from '@/lib/derive/skeleton-counts';
import { coreGrid } from '@/skins/dev/blocks/core-grid';
import { DevSkeleton } from '@/skins/dev/ui/dev-skeleton';
import { DevSkeletonBar } from '@/skins/dev/ui/dev-skeleton-bar';

/** The cards of the core stack two by two, each with an icon, a name and the places it was used. */
export function CoreStackSkeleton() {
  return (
    <div className={coreGrid(SKELETON_COUNTS.core)}>
      {Array.from({ length: SKELETON_COUNTS.core }, (_, n) => (
        <DevSkeleton
          key={n}
          data-skeleton={n === 0 ? 'item' : undefined}
          className='flex h-[118px] flex-col gap-3 px-[18px] py-4'
        >
          <div className='flex items-center gap-3'>
            <DevSkeletonBar className='size-10 flex-none rounded-[10px]' />
            <DevSkeletonBar className='h-[19px] w-24' />
          </div>
          <DevSkeletonBar className='h-5 w-3/5' />
        </DevSkeleton>
      ))}
    </div>
  );
}
