/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { cn } from 'cn';
import { ProjectCover } from '@/components/projects/project-cover';
import {
  FEATURED_LAYOUT,
  FEATURED_MEDIA,
} from '@/components/projects/project-layout';
import { ProjectLinkItem } from '@/components/projects/project-link-item';
import { ProjectTags } from '@/components/projects/project-tags';
import { skillsOf } from '@/components/projects/project-helpers';
import { projectsCopy } from '@/content/copy/projects';
import { useCopy } from '@/lib/i18n/copy';
import type { Doc } from '@/lib/content/schema';

/** A large card for a featured project: cover, kind, name, summary, technologies, screenshots and links. */
export function FeaturedProject({
  project,
  skills,
  onOpenScreenshots,
}: {
  project: Doc<'projects'>;
  skills: Map<string, Doc<'skills'>>;
  onOpenScreenshots: (project: Doc<'projects'>) => void;
}) {
  const copy = useCopy(projectsCopy);
  const tags = skillsOf(project.technologies, skills);
  return (
    <article className={cn('glow lift', FEATURED_LAYOUT)}>
      <ProjectCover
        project={project}
        firstSkill={tags[0]}
        className={FEATURED_MEDIA}
        onOpenScreenshots={onOpenScreenshots}
      />
      <div className='flex min-w-0 flex-col gap-3'>
        <span className='inline-flex self-start rounded-full bg-page-tint px-2.5 py-[3px] text-[13px] font-semibold whitespace-nowrap text-page'>
          {copy.kinds[project.kind]}
        </span>
        <h3 className='text-2xl leading-[1.1] [overflow-wrap:anywhere] min-[420px]:text-[28px]'>
          {project.name}
        </h3>
        {project.summary && (
          <p className='text-base leading-[1.55] text-body [overflow-wrap:anywhere]'>
            {project.summary}
          </p>
        )}
        <ProjectTags skills={tags} className='mt-1' />
        {project.links.length > 0 && (
          <div className='mt-1 flex flex-wrap gap-x-5 gap-y-3'>
            {project.links.map((link) => (
              <ProjectLinkItem key={link.url} link={link} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
