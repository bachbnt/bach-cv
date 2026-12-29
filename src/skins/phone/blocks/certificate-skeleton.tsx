/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

import { SKELETON_COUNTS } from '@/lib/derive/skeleton-counts';
import { cn } from '@/lib/utils';
import { CertificateSkeletonCard } from '@/skins/phone/blocks/certificate-skeleton-card';
import { CERTIFICATE_GRID } from '@/skins/phone/blocks/certificate-layout';
import { HINGE_PANES } from '@/skins/phone/blocks/hinge-panes';

/** The passes of the Wallet that are not there yet, in the grid of the loaded gallery: face, picture (4:3) and the block under it. */
export function CertificateSkeleton() {
  return (
    <div aria-hidden='true' className={cn(CERTIFICATE_GRID, HINGE_PANES)}>
      {Array.from({ length: SKELETON_COUNTS.certificates }, (_, index) => (
        <CertificateSkeletonCard
          key={index}
          lines={index === 2 ? 2 : 1}
          latest={index === 0}
          wide={index === 0 && SKELETON_COUNTS.certificates % 2 === 1}
        />
      ))}
    </div>
  );
}
