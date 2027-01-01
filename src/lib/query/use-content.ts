/**
 * Copyright (c) 2026 bachbnt. All rights reserved.
 */

'use client';

import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { useMemo } from 'react';
import {
  localize,
  type CollectionName,
  type Doc,
  type Lang,
  type Profile,
} from '@/lib/content/schema';
import { shell } from '@/lib/content/shell';
import { fillYears } from '@/lib/derive/fill-years';
import { useNow } from '@/hooks/use-now';
import { useLang } from '@/lib/i18n/language';
import { contentQueryOptions, profileQueryOptions } from './options';

type Translations = Partial<Record<Lang, Record<string, unknown>>>;

/** A collection in display order, with the visitor's language laid over each document (`l10n`). */
export function useContentQuery<N extends CollectionName>(
  name: N,
  options: { featuredFirst?: boolean } = {},
): UseQueryResult<Doc<N>[]> {
  const { featuredFirst } = options;
  const queryOptions = useMemo(
    () => contentQueryOptions(name, { featuredFirst }),
    [name, featuredFirst],
  );
  const query = useQuery(queryOptions);
  const { lang } = useLang();
  const data = useMemo(
    () =>
      query.data?.map((doc) =>
        // payments carry no translations
        'l10n' in doc
          ? (localize(doc as Doc<N> & { l10n: Translations }, lang) as Doc<N>)
          : doc,
      ),
    [query.data, lang],
  );
  return { ...query, data } as UseQueryResult<Doc<N>[]>;
}

/** `site/profile` in the visitor's language, with the years in software in its summary (`{years}`). */
export function useProfileQuery(): UseQueryResult<Profile> {
  const query = useQuery(profileQueryOptions());
  const { lang } = useLang();
  const now = useNow();
  const data = useMemo(() => {
    if (!query.data) return undefined;
    const profile = localize(query.data, lang);
    return {
      ...profile,
      summary: fillYears(profile.summary, shell.careerStartMonth, lang, now),
    };
  }, [query.data, lang, now]);
  return { ...query, data } as UseQueryResult<Profile>;
}
