/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

import { cn } from '@/lib/utils';

/** The columns of the grid of core stack cards and the span of the main one (shared by the cards and their loading skeleton). */
export const CORE_GRID =
  'grid grid-cols-[repeat(3,minmax(0,1fr))] gap-4 max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[620px]:grid-cols-[minmax(0,1fr)]';

export const CORE_MAIN_SPAN = 'col-span-2 max-[900px]:col-[1/-1]';

/** Four cards stand two by two: on three columns the last one would be alone in its row. */
export const coreGrid = (count: number): string =>
  count === 4
    ? cn(CORE_GRID, 'grid-cols-[repeat(2,minmax(0,1fr))]')
    : CORE_GRID;
