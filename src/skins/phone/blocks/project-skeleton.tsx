/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { SKELETON_COUNTS } from '@/lib/derive/skeleton-counts';
import {
  PROJECT_LIST_CARD,
  PROJECT_ROW_FRAME,
  PROJECTS_GRID,
} from '@/skins/phone/blocks/projects-layout';
import { ProjectsPane } from '@/skins/phone/blocks/projects-pane';
import { useWideScreen } from '@/skins/phone/blocks/use-wide-screen';
import { PhSkeleton } from '@/skins/phone/ui/ph-skeleton';

// Alternate the widths so the rows wrap the way technology chips do.
const TAG_ROWS = [
  ['w-16', 'w-20', 'w-[4.5rem]', 'w-14'],
  ['w-16', 'w-[4.75rem]', 'w-[3.25rem]', 'w-[4.5rem]'],
  ['w-[4.75rem]', 'w-[4.25rem]', 'w-[5.25rem]', 'w-[4.75rem]', 'w-9'],
];

/** A row of the list before its project arrives: the tile, the name, the kind, the chips (featured, status, period: the room of the status chip is kept) and the technologies. */
function RowSkeleton({ index }: { index: number }) {
  const featured = index < SKELETON_COUNTS.featured;
  const tags =
    index === 0
      ? ['w-16', 'w-20', 'w-[5.5rem]', 'w-[6.5rem]', 'w-9']
      : TAG_ROWS[index % TAG_ROWS.length];
  return (
    <li
      data-skeleton={index === 0 ? 'item' : undefined}
      className={PROJECT_ROW_FRAME}
    >
      <PhSkeleton className='size-12 shrink-0 rounded-ph-inner' />
      <div className='min-w-0 flex-1'>
        <PhSkeleton className='h-[22px] w-2/5' />
        <PhSkeleton className='mt-0.5 h-[21px] w-3/5' />
        <div className='mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5'>
          {featured && <PhSkeleton className='h-7 w-24' />}
          <PhSkeleton className='h-7 w-[6.25rem]' />
          <PhSkeleton
            className={`h-[21px] ${featured || index % 2 === 0 ? 'w-[9.5rem]' : 'w-20'}`}
          />
        </div>
        <div className='mt-2.5 flex flex-wrap gap-1.5'>
          {tags.map((width, i) => (
            <PhSkeleton key={i} className={`h-7 ${width}`} />
          ))}
        </div>
      </div>
      <PhSkeleton className='size-5 shrink-0 self-center @min-[900px]:hidden' />
    </li>
  );
}

/** The open project before it arrives: the head with the tile and the chip, the cover, the summary, the facts, the links and the technologies. */
function DetailSkeleton() {
  return (
    <div className='flex flex-col'>
      <div className='flex items-start gap-4'>
        <PhSkeleton className='size-14 shrink-0 rounded-ph-inner' />
        <div className='min-w-0 flex-1'>
          <PhSkeleton className='h-[29px] w-3/5' />
          <PhSkeleton className='mt-1 h-[21px] w-4/5' />
          <PhSkeleton className='mt-2 h-7 w-24' />
        </div>
      </div>
      <PhSkeleton className='mt-6 aspect-[2/1] w-full rounded-ph-inner' />
      <div className='mt-5 space-y-2'>
        <PhSkeleton className='h-4 w-full' />
        <PhSkeleton className='h-4 w-4/5' />
      </div>
      <div className='mt-5 divide-y divide-ph-line overflow-hidden rounded-ph-inner border border-ph-line'>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className='flex h-[3.1rem] items-center gap-6 px-4'>
            <PhSkeleton className='h-4 w-16' />
            <PhSkeleton className={i === 2 ? 'h-7 w-20' : 'h-4 w-32'} />
          </div>
        ))}
      </div>
      <PhSkeleton className='mt-7 mb-2.5 h-[13px] w-16' />
      <PhSkeleton className='h-11 w-32' />
      <PhSkeleton className='mt-7 mb-2.5 h-[13px] w-28' />
      <div className='flex gap-1.5'>
        <PhSkeleton className='h-7 w-16' />
        <PhSkeleton className='h-7 w-20' />
        <PhSkeleton className='h-7 w-14' />
      </div>
    </div>
  );
}

/**
 * The page before the projects arrive, drawn on the same grid as the loaded one so that nothing moves when they do: the count line, the search
 * field with the two round buttons, the list, and, from 900 px, the card of the open project with the shape of its detail.
 */
export function ProjectSkeleton() {
  const wide = useWideScreen();
  return (
    <div aria-hidden='true' className={PROJECTS_GRID}>
      <div className='min-w-0'>
        <div data-skeleton='toolbar'>
          <div className='mb-3 px-1'>
            <PhSkeleton className='h-[22.5px] w-44' />
          </div>
          <div className='flex items-center gap-2.5'>
            <PhSkeleton className='h-12 min-w-0 flex-1' />
            <PhSkeleton className='size-12 shrink-0' />
            <PhSkeleton className='size-12 shrink-0' />
          </div>
        </div>
        <div className='mt-5'>
          <ol className={PROJECT_LIST_CARD}>
            {Array.from({ length: SKELETON_COUNTS.projects }, (_, i) => (
              <RowSkeleton key={i} index={i} />
            ))}
          </ol>
        </div>
      </div>
      {wide && (
        <ProjectsPane skeleton>
          <DetailSkeleton />
        </ProjectsPane>
      )}
    </div>
  );
}
