import { notFound } from 'next/navigation';
import WorkCasePage from '@/components/WorkCasePage';
import { locales } from '@/lib/i18n';
import { albinaMetadata } from '@/lib/work';

const languages = locales.filter(locale => locale !== 'en');

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map(lang => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!languages.includes(lang)) notFound();
  return albinaMetadata(lang);
}

export default async function Page({ params }) {
  const { lang } = await params;
  if (!languages.includes(lang)) notFound();
  return <WorkCasePage locale={lang} />;
}
