/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

import { SKELETON_COUNTS } from '@/lib/derive/skeleton-counts';
import { PASSPORT_STAMPS } from '@/skins/travel/blocks/passport-grid';
import { TlSkeleton } from '@/skins/travel/ui/tl-skeleton';
import { TlSkeletonBar } from '@/skins/travel/ui/tl-skeleton-bar';

/** The stamps of the passport on the ruled page of the loaded list. */
export function PassportSkeleton() {
  return (
    <div className={PASSPORT_STAMPS}>
      {Array.from({ length: SKELETON_COUNTS.certificates }, (_, i) => (
        <TlSkeleton
          key={i}
          data-skeleton={i === 0 ? 'item' : undefined}
          className='flex h-[274px] items-start gap-3.5 bg-transparent min-[360px]:h-[225px] min-[768px]:h-[164px]'
        >
          <TlSkeletonBar className='size-[88px] flex-none rounded-full' />
          <span className='grid grid-cols-1 min-w-0 flex-1 gap-2'>
            <TlSkeletonBar className='h-[19px] w-16 rounded-full' />
            <TlSkeletonBar className='h-[19px] w-4/5' />
            <TlSkeletonBar className='h-4 w-1/2' />
            <TlSkeletonBar className='h-7 w-3/5 rounded-full' />
          </span>
        </TlSkeleton>
      ))}
    </div>
  );
}
