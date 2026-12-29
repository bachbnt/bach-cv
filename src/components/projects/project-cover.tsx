/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { cn } from 'cn';
import Image from 'next/image';
import { ProjectStatus } from '@/components/projects/project-status';
import { ScreenshotsOverlay } from '@/components/projects/screenshots-overlay';
import { initialsOf } from '@/lib/derive/initials';
import { projectsCopy } from '@/content/copy/projects';
import { useCopy } from '@/lib/i18n/copy';
import type { Doc } from '@/lib/content/schema';
import { fill } from '@/lib/chat/fill';

const TILE: Record<Doc<'skills'>['category'], string> = {
  mobile: 'bg-mobile text-mobile-foreground',
  web: 'bg-web text-web-foreground',
  ai: 'bg-ai text-ai-foreground',
  tools: 'bg-tools text-tools-foreground',
};

/**
 * The cover of a project. Without one, a tile with the initials stands in,
 * tinted by the category of the first technology.
 */
export function ProjectCover({
  project,
  firstSkill,
  className,
  onOpenScreenshots,
}: {
  project: Doc<'projects'>;
  firstSkill?: Doc<'skills'>;
  className: string;
  onOpenScreenshots?: (project: Doc<'projects'>) => void;
}) {
  const copy = useCopy(projectsCopy);
  const hasGallery = onOpenScreenshots && project.images.length > 0;
  return (
    <div className={cn('group/cover relative w-full', className)}>
      <div className='relative size-full overflow-hidden rounded-[inherit] bg-secondary'>
        {project.cover ? (
          <Image
            src={project.cover}
            alt={fill(copy.coverAlt, { name: project.name })}
            fill
            className={cn(
              'object-cover object-top motion-safe:transition-transform motion-safe:duration-[600ms]',
              hasGallery && 'motion-safe:group-hover/cover:scale-105',
              !onOpenScreenshots && 'motion-safe:group-hover:scale-105',
            )}
          />
        ) : (
          <div
            aria-hidden='true'
            className={cn(
              'flex size-full items-center justify-center font-heading text-[64px] font-bold tracking-[-0.03em]',
              firstSkill ? TILE[firstSkill.category] : 'text-muted-foreground',
            )}
          >
            {initialsOf(project.name)}
          </div>
        )}
      </div>
      {hasGallery && (
        <ScreenshotsOverlay project={project} onOpen={onOpenScreenshots} />
      )}
      <ProjectStatus project={project} />
    </div>
  );
}
