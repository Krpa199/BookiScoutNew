/**
 * Guides kept online but taken out of Google's index (meta robots noindex,follow).
 *
 * Why: the December 2026 Google spam update (Dec 8–9) demoted the whole site for
 * "scaled content". Google's advice for scaled pages you keep is to exclude them
 * from Search. Pages that earned real search traffic stay indexed; the rest of the
 * destination × theme × language matrix is noindexed.
 *
 * Reversible: delete a slug from src/config/noindex-guides.json and redeploy.
 * The list is built by scripts/build-noindex-list.ts from Search Console data.
 */
import data from '@/config/noindex-guides.json';

type NoindexData = { pages: Record<string, string[]> };

const NOINDEX = new Set<string>(
  Object.entries((data as NoindexData).pages).flatMap(([locale, slugs]) =>
    slugs.map(slug => `${locale}/${slug}`),
  ),
);

export const isNoindexGuide = (locale: string, slug: string): boolean =>
  NOINDEX.has(`${locale}/${slug}`);

/** Locales of a guide that stay indexed (for hreflang and the sitemap). */
export const indexableGuideLocales = (slug: string, available: readonly string[]): string[] =>
  available.filter(locale => !isNoindexGuide(locale, slug));
