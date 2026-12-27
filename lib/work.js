import { localePath, messages } from '@/lib/i18n';
import { localizedAlternates, socialMetadata } from '@/lib/seo';

export const albinaName = 'Albina Beauty Concept';
export const workPage = 'work';
export const albinaPage = `${workPage}/albina-beauty-concept`;
export const albinaScreenshots = '/images/work/albina';
export const albinaHomeScreens = { before: 'before', after: 'home-current' };

export function workPath(locale) {
  return `${localePath(locale)}${workPage}/`;
}

export function albinaPath(locale) {
  return `${localePath(locale)}${albinaPage}/`;
}

export function albinaMetadata(locale) {
  const copy = messages[locale].work;
  const title = `${albinaName} | ${copy.projectType.split(' · ')[0]} | rootforce`;
  return {
    title,
    description: copy.description,
    alternates: localizedAlternates(locale, albinaPath),
    ...socialMetadata(locale, albinaPath(locale), title, copy.description),
  };
}

export function workMetadata(locale) {
  const copy = messages[locale].work;
  const title = `${copy.title} | rootforce`;
  return {
    title,
    description: copy.indexDescription,
    alternates: localizedAlternates(locale, workPath),
    ...socialMetadata(locale, workPath(locale), title, copy.indexDescription),
  };
}
