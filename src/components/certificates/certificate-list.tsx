/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { SKELETON_COUNTS } from '@/lib/derive/skeleton-counts';
import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import {
  CertificateCard,
  type CertificateSkill,
} from '@/components/certificates/certificate-card';
import { formatIssued } from '@/components/certificates/format-issued';
import { DataState } from '@/components/data-state';
import { Lightbox } from '@/components/lightbox/lightbox';
import { CardsSkeleton } from '@/components/cards-skeleton';
import { buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { certificatesCopy } from '@/content/copy/certificates';
import type { Doc } from '@/lib/content/schema';
import { useCopy } from '@/lib/i18n/copy';
import { useLang } from '@/lib/i18n/language';
import { issuedNewestFirst } from '@/lib/derive/recency';
import { useContentQuery } from '@/lib/query/use-content';
import { useSkillMap } from '@/lib/query/use-skill-map';

/** The certificates, with the loading, empty and error states of every data block. */
export function CertificateList() {
  const certificates = useContentQuery('certificates');
  // newest first, so the one shown large is the latest issued whatever the order the documents came in
  const items = issuedNewestFirst(certificates.data ?? []);
  return (
    <DataState
      query={certificates}
      count={items.length}
      empty='certificates'
      subject='certificates'
      skeleton={
        <>
          <Skeleton className='h-[441px] rounded-3xl min-[721px]:h-[390px]' />
          <CardsSkeleton
            count={SKELETON_COUNTS.certificates - 1}
            min={360}
            fit='fill'
            className='mt-6'
            itemClassName='h-[384px] min-[721px]:h-[342px]'
          />
        </>
      }
    >
      <CertificateGallery items={items} />
    </DataState>
  );
}

/** The latest certificate large, the rest in a grid, and the preview dialog that steps through all of them. */
function CertificateGallery({ items }: { items: Doc<'certificates'>[] }) {
  const copy = useCopy(certificatesCopy);
  const { lang } = useLang();
  const [index, setIndex] = useState<number | null>(null);

  const skillById = useSkillMap();
  const skillsOf = (ids: string[]): CertificateSkill[] =>
    ids.flatMap((id) => {
      const s = skillById.get(id);
      return s ? [{ id, name: s.name, tone: s.category }] : [];
    });

  const [latest, ...rest] = items;
  const current = index === null ? null : items[index];
  const step = (by: number) =>
    setIndex((i) => ((i ?? 0) + by + items.length) % items.length);

  return (
    <>
      <CertificateCard
        featured
        certificate={latest}
        skills={skillsOf(latest.skills)}
        onOpen={() => setIndex(0)}
      />
      {rest.length > 0 && (
        <div className='mt-6 grid grid-cols-1 gap-6 min-[721px]:grid-cols-[repeat(auto-fill,minmax(360px,1fr))]'>
          {rest.map((c, i) => (
            <CertificateCard
              key={c.id}
              certificate={c}
              skills={skillsOf(c.skills)}
              onOpen={() => setIndex(i + 1)}
            />
          ))}
        </div>
      )}

      {current && (
        <Lightbox
          open
          onOpenChange={(open) => !open && setIndex(null)}
          title={current.name}
          image={{ src: current.image, alt: copy.imageAlt(current.name) }}
          meta={
            <p>
              {copy.meta(current.issuer, formatIssued(current.issuedAt, lang))}
            </p>
          }
          closeLabel={copy.closePreview}
          actions={
            current.pdfUrl ? (
              <a
                href={current.pdfUrl}
                target='_blank'
                rel='noopener noreferrer'
                className={buttonVariants()}
              >
                <ExternalLink aria-hidden='true' />
                {copy.openPdfDialog}
              </a>
            ) : null
          }
          nav={
            items.length > 1
              ? {
                  onPrev: () => step(-1),
                  onNext: () => step(1),
                  prevLabel: copy.previousCertificate,
                  nextLabel: copy.nextCertificate,
                  counter: copy.counter((index ?? 0) + 1, items.length),
                }
              : undefined
          }
        />
      )}
    </>
  );
}
