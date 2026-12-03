import { localePath, messages } from '@/lib/i18n';
import { localizedAlternates, socialMetadata } from '@/lib/seo';

export const albinaName = 'Albina Beauty Concept';
export const albinaPage = 'work/albina-beauty-concept';
export const albinaScreenshots = '/images/work/albina';

export function albinaPath(locale) {
  return `${localePath(locale)}${albinaPage}/`;
}

export function albinaMetadata(locale) {
  const copy = messages[locale].work;
  const title = `${albinaName} | ${copy.projectType} | rootforce`;
  return {
    title,
    description: copy.description,
    alternates: localizedAlternates(locale, albinaPath),
    ...socialMetadata(locale, albinaPath(locale), title, copy.description),
  };
}
