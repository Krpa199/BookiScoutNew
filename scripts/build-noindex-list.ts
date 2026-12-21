/**
 * Builds src/config/noindex-guides.json from a Search Console export.
 *
 * Input: CSV lines "locale,slug,clicks,impressions" for guide pages over the
 * 3 months BEFORE the Dec 8–9 2026 spam update (2026-09-08 .. 2026-12-07),
 * collected per locale from the GSC Performance → Pages report.
 *
 * Rule: a guide version stays indexed only if it showed real search value:
 *   clicks >= MIN_CLICKS  OR  impressions >= MIN_IMPRESSIONS
 * Everything else is noindexed (page stays online, links still followed).
 *
 * Usage:
 *   npx tsx scripts/build-noindex-list.ts <gsc.csv> [--write] [--min-clicks=1] [--min-impr=100]
 * Without --write it only prints counts per theme and language.
 */
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const csvPath = args.find(a => !a.startsWith('--'));
if (!csvPath) {
  console.error('usage: build-noindex-list.ts <gsc.csv> [--write] [--min-clicks=N] [--min-impr=N]');
  process.exit(1);
}
const opt = (name: string, def: number) => {
  const a = args.find(x => x.startsWith(`--${name}=`));
  return a ? Number(a.split('=')[1]) : def;
};
const MIN_CLICKS = opt('min-clicks', 1);
const MIN_IMPRESSIONS = opt('min-impr', 100);
const WRITE = args.includes('--write');

const ARTICLES = path.join(process.cwd(), 'src', 'content', 'articles');

// GSC numbers per locale/slug
const gsc = new Map<string, { clicks: number; impr: number }>();
for (const line of fs.readFileSync(csvPath, 'utf-8').replace(/^\uFEFF/, '').split(/\r?\n/)) {
  const [locale, rawSlug, clicks, impr] = line.split(',');
  if (!rawSlug) continue;
  const slug = rawSlug.split(/[#?]/)[0]; // "#section" sitelinks count for the page itself
  const key = `${locale}/${slug}`;
  const prev = gsc.get(key) ?? { clicks: 0, impr: 0 };
  gsc.set(key, { clicks: prev.clicks + Number(clicks), impr: prev.impr + Number(impr) });
}

type Stat = { total: number; keep: number; noindex: number; clicksKept: number; clicksLost: number };
const byTheme = new Map<string, Stat>();
const byLocale = new Map<string, Stat>();
const pages: Record<string, string[]> = {};
const bump = (m: Map<string, Stat>, k: string, keep: boolean, clicks: number) => {
  const s = m.get(k) ?? { total: 0, keep: 0, noindex: 0, clicksKept: 0, clicksLost: 0 };
  s.total++;
  if (keep) { s.keep++; s.clicksKept += clicks; } else { s.noindex++; s.clicksLost += clicks; }
  m.set(k, s);
};

for (const locale of fs.readdirSync(ARTICLES)) {
  const dir = path.join(ARTICLES, locale);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.json')) continue;
    const slug = file.slice(0, -5);
    const theme: string = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf-8')).theme ?? '?';
    const g = gsc.get(`${locale}/${slug}`) ?? { clicks: 0, impr: 0 };
    const keep = g.clicks >= MIN_CLICKS || g.impr >= MIN_IMPRESSIONS;
    bump(byTheme, theme, keep, g.clicks);
    bump(byLocale, locale, keep, g.clicks);
    if (!keep) (pages[locale] ??= []).push(slug);
  }
}

const print = (title: string, m: Map<string, Stat>) => {
  console.log(`\n${title}\n${'name'.padEnd(26)} total  keep noidx  clicksKept clicksLost`);
  for (const [k, s] of [...m].sort((a, b) => b[1].noindex - a[1].noindex)) {
    console.log(`${k.padEnd(26)} ${String(s.total).padStart(5)} ${String(s.keep).padStart(5)} ${String(s.noindex).padStart(5)} ${String(s.clicksKept).padStart(11)} ${String(s.clicksLost).padStart(10)}`);
  }
};
print('BY LOCALE', byLocale);
print('BY THEME', byTheme);
const all = [...byLocale.values()].reduce((a, s) => ({ total: a.total + s.total, keep: a.keep + s.keep, lost: a.lost + s.clicksLost, kept: a.kept + s.clicksKept }), { total: 0, keep: 0, lost: 0, kept: 0 });
console.log(`\nRULE clicks>=${MIN_CLICKS} or impressions>=${MIN_IMPRESSIONS}: keep ${all.keep}/${all.total} pages, noindex ${all.total - all.keep}; clicks kept ${all.kept}, clicks on noindexed pages ${all.lost}`);

if (WRITE) {
  for (const l of Object.keys(pages)) pages[l].sort();
  const out = {
    note: `Built by scripts/build-noindex-list.ts from GSC 2026-09-08..2026-12-07; keep if clicks>=${MIN_CLICKS} or impressions>=${MIN_IMPRESSIONS}`,
    pages,
  };
  fs.writeFileSync(path.join(process.cwd(), 'src', 'config', 'noindex-guides.json'), JSON.stringify(out, null, 1) + '\n');
  console.log('written src/config/noindex-guides.json');
}
