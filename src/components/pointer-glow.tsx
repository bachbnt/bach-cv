/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { useEffect } from 'react';
import { useMediaQuery } from '@/hooks/use-media-query';

/**
 * Tells the glowing parts of the page where the mouse is. One listener for the whole page, so parts that arrive later (cards are
 * read from Firestore) work too. Nothing runs without a mouse; the CSS is also off for prefers-reduced-motion.
 *
 * - A `glow` card gets the pointer position relative to itself in --mx / --my.
 * - Every `band-glow` (the tinted head of a page is two blocks, the header and the title) gets it relative to itself and a
 *   --band-o of 1 while the pointer is over any of them, 0 otherwise, so the light goes on across the join.
 */
export function PointerGlow() {
  const enabled = useMediaQuery(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    false,
  );

  useEffect(() => {
    if (!enabled) return;

    let frame = 0;
    let target: Element | null = null;
    let bandsLit: boolean | undefined;
    let x = 0;
    let y = 0;

    const draw = () => {
      frame = 0;
      const card = target?.closest<HTMLElement>('.glow');
      const overBand = !!target?.closest('.band-glow');
      if (!card && !overBand && bandsLit === false) return;

      // Read the bounds together before writing CSS variables. Outside the header
      // a move needs only the hovered card, even on pages with several bands.
      const box = card?.getBoundingClientRect();
      const bands =
        overBand || bandsLit !== overBand
          ? document.querySelectorAll<HTMLElement>('.band-glow')
          : [];
      const bounds = overBand
        ? Array.from(bands, (band) => band.getBoundingClientRect())
        : [];

      if (card && box) {
        card.style.setProperty('--mx', `${x - box.left}px`);
        card.style.setProperty('--my', `${y - box.top}px`);
      }
      bands.forEach((band, i) => {
        const rect = bounds[i];
        if (rect) {
          band.style.setProperty('--mx', `${x - rect.left}px`);
          band.style.setProperty('--my', `${y - rect.top}px`);
        }
        if (bandsLit !== overBand)
          band.style.setProperty('--band-o', overBand ? '1' : '0');
      });
      bandsLit = overBand;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      target = event.target instanceof Element ? event.target : null;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onLeave = () => {
      if (frame) cancelAnimationFrame(frame);
      target = null;
      draw();
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      onLeave();
    };
  }, [enabled]);

  return null;
}
