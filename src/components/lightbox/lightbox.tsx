/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { cn } from 'cn';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import type { KeyboardEvent, ReactNode } from 'react';
import {
  LightboxThumbnails,
  type LightboxThumbnailsProps,
} from '@/components/lightbox/lightbox-thumbnails';
import {
  Dialog,
  DialogClose,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from '@/components/ui/dialog';

export interface LightboxNav {
  onPrev: () => void;
  onNext: () => void;
  prevLabel: string;
  nextLabel: string;
  /** e.g. '2 of 5', shown between the two buttons */
  counter?: string;
}

export interface LightboxProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  image: { src: string; alt: string; width?: number; height?: number };
  /** the line(s) under the image, on the left of the footer */
  meta?: ReactNode;
  /** buttons and links in the footer, before the prev/next pair */
  actions?: ReactNode;
  /** leave out for a single item */
  nav?: LightboxNav;
  /** a row of small pictures to pick from (more than one picture) */
  thumbnails?: LightboxThumbnailsProps;
  /** accessible name of the close button, in the visitor's language */
  closeLabel: string;
  /** extra classes for the image, e.g. padding for a QR code */
  imageClassName?: string;
}

const iconButton =
  'inline-flex size-10 items-center justify-center rounded-[10px] border bg-card text-foreground transition-colors hover:bg-muted active:bg-muted pointer-coarse:size-11';

/**
 * An image preview in a dialog: title bar, the image on a grey stage, then meta, actions and optional prev/next.
 * Arrow keys step through items. On phones it docks to the bottom edge as a sheet.
 */
export function Lightbox({
  open,
  onOpenChange,
  title,
  image,
  meta,
  actions,
  nav,
  thumbnails,
  closeLabel,
  imageClassName,
}: LightboxProps) {
  const showThumbnails =
    thumbnails !== undefined && thumbnails.items.length > 1;
  const gallery = thumbnails !== undefined && !meta && !actions;
  const onKeyDown = (e: KeyboardEvent) => {
    if (!nav || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault();
    if (e.key === 'ArrowLeft') nav.onPrev();
    else nav.onNext();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className='bg-night/60 supports-backdrop-filter:backdrop-blur-none' />
        <DialogPrimitive.Popup
          data-slot='lightbox'
          onKeyDown={onKeyDown}
          className={cn(
            'fixed z-50 grid grid-cols-1 grid-rows-[auto_minmax(0,1fr)] overflow-hidden bg-card text-foreground shadow-[0_24px_64px_rgba(27,31,39,.35)] outline-none',
            'top-1/2 left-1/2 max-h-[92dvh] w-[min(980px,94vw)] -translate-x-1/2 -translate-y-1/2 rounded-3xl',
            'max-[720px]:top-auto max-[720px]:bottom-0 max-[720px]:left-0 max-[720px]:max-h-[calc(100dvh-12px)] max-[720px]:w-full max-[720px]:translate-x-0 max-[720px]:translate-y-0 max-[720px]:rounded-b-none',
            gallery &&
              showThumbnails &&
              'min-[540px]:grid-cols-[minmax(0,1fr)_auto]',
            'duration-200 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-97 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-97',
            'max-[720px]:data-open:slide-in-from-bottom-10 max-[720px]:data-closed:slide-out-to-bottom-10 max-[720px]:data-open:zoom-in-100 max-[720px]:data-closed:zoom-out-100',
          )}
        >
          <div className='col-span-full flex items-center justify-between gap-3 border-b py-3 pr-4 pl-5 [@media(max-height:520px)]:py-1'>
            <DialogTitle className='font-heading text-lg [overflow-wrap:anywhere] leading-snug font-bold tracking-[-0.01em]'>
              {title}
            </DialogTitle>
            <DialogClose
              aria-label={closeLabel}
              className={cn(iconButton, 'shrink-0')}
            >
              <X className='size-5' aria-hidden='true' />
            </DialogClose>
          </div>

          <div className='col-span-full flex min-h-0 items-center justify-center overflow-auto bg-muted p-3 min-[721px]:p-5 [@media(max-height:520px)]:p-1.5'>
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width ?? 1200}
              height={image.height ?? 900}
              unoptimized
              className={cn(
                'block h-auto w-auto max-h-full max-w-full bg-white shadow-[0_8px_28px_rgba(27,31,39,.18)] duration-200 animate-in fade-in-0 motion-reduce:animate-none',
                imageClassName,
              )}
            />
          </div>

          {showThumbnails && <LightboxThumbnails {...thumbnails} />}

          {(meta || actions || nav) && (
            <div
              className={cn(
                'flex flex-wrap items-center gap-3',
                gallery
                  ? 'justify-center border-t px-3 py-2'
                  : 'justify-between px-5 py-3 max-[720px]:flex-col max-[720px]:items-stretch',
              )}
            >
              {meta && (
                <div className='min-w-0 text-[15px] text-muted-foreground'>
                  {meta}
                </div>
              )}
              <div className='flex flex-wrap items-center justify-end gap-2 max-[720px]:[&>a]:flex-1 max-[720px]:[&>button]:flex-1 max-[720px]:justify-stretch'>
                {actions}
                {nav && (
                  <div
                    className={cn(
                      'flex items-center justify-center gap-2',
                      !gallery &&
                        'ml-1 max-[720px]:mt-1 max-[720px]:ml-0 max-[720px]:basis-full',
                    )}
                  >
                    <button
                      type='button'
                      onClick={nav.onPrev}
                      aria-label={nav.prevLabel}
                      className={iconButton}
                    >
                      <ChevronLeft className='size-5' aria-hidden='true' />
                    </button>
                    {nav.counter && (
                      <span
                        aria-live='polite'
                        className='min-w-12 text-center text-sm text-muted-foreground tabular-nums'
                      >
                        {nav.counter}
                      </span>
                    )}
                    <button
                      type='button'
                      onClick={nav.onNext}
                      aria-label={nav.nextLabel}
                      className={iconButton}
                    >
                      <ChevronRight className='size-5' aria-hidden='true' />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  );
}
