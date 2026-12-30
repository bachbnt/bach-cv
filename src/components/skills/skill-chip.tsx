/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { useRef } from 'react';
import { SkillIcon } from '@/components/skills/skill-icon';
import { SKILL_TIP_ID } from '@/components/skills/skill-tip';
import type { Skill } from '@/lib/content/schema';
import { cn } from 'cn';

const TONE: Record<Skill['category'], string> = {
  mobile: 'bg-mobile text-mobile-foreground',
  web: 'bg-web text-web-foreground',
  ai: 'bg-ai text-ai-foreground',
  tools: 'bg-tools text-tools-foreground',
};

/**
 * A skill as a coloured chip. Hover and keyboard focus show its tip; on touch the first tap shows it
 * and a second tap hides it. Tapping elsewhere, scrolling or Escape also hide it (see `SkillGroups`).
 */
export function SkillChip({
  skill,
  core,
  active,
  onShow,
  onHide,
}: {
  skill: Skill & { id: string };
  core: boolean;
  active: boolean;
  onShow: (element: HTMLElement) => void;
  onHide: () => void;
}) {
  const tapping = useRef(false);

  return (
    <button
      type='button'
      data-skill-chip=''
      aria-describedby={active ? SKILL_TIP_ID : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') onShow(e.currentTarget);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'touch') onHide();
      }}
      onFocus={(e) => {
        if (!tapping.current) onShow(e.currentTarget);
      }}
      onBlur={onHide}
      onPointerDown={(e) => {
        // A tap can focus the button before the browser delivers the click.
        tapping.current = e.pointerType === 'touch';
      }}
      onPointerCancel={() => {
        tapping.current = false;
      }}
      onClick={(e) => {
        if (!tapping.current) return;
        tapping.current = false;
        if (active) onHide();
        else onShow(e.currentTarget);
      }}
      className={cn(
        'inline-flex cursor-help items-center gap-[7px] rounded-full px-3 py-1.5 text-[14.5px] outline-offset-2 transition-[filter] active:brightness-95 pointer-coarse:min-h-11',
        TONE[skill.category],
        core ? 'font-bold' : 'font-medium',
      )}
    >
      <SkillIcon
        icon={skill.icon}
        name={skill.name}
        className='size-[15px] flex-none'
      />
      {skill.name}
    </button>
  );
}
