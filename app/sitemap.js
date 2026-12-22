import { blogPath, blogDates, blogSlugs, blogUpdated } from '@/lib/blog';
import { locales, localePath } from '@/lib/i18n';
import { servicePath, serviceSlugs } from '@/lib/services';
import { legalPath } from '@/lib/legal';
import { absoluteUrl } from '@/lib/seo';
import { contentDates } from '@/lib/content-dates';
import { albinaPath, workPath } from '@/lib/work';

export const dynamic = 'force-static';

export default function sitemap() {
  return locales.flatMap(locale => [
    { url: absoluteUrl(localePath(locale)), lastModified: contentDates.home },
    { url: absoluteUrl(workPath(locale)) },
    ...[null, ...blogSlugs].map(slug => ({ url: absoluteUrl(blogPath(locale, slug)), lastModified: slug ? blogDates[slug] : blogUpdated })),
    { url: absoluteUrl(albinaPath(locale)) },
    ...serviceSlugs.map(slug => ({ url: absoluteUrl(servicePath(locale, slug)), lastModified: contentDates.services[slug] })),
    ...['impressum', 'datenschutz'].map(document => ({ url: absoluteUrl(legalPath(locale, document)), lastModified: contentDates.legal[document] })),
  ]);
}
