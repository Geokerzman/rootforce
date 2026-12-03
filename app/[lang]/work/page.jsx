import { notFound } from 'next/navigation';
import WorkIndexPage from '@/components/WorkIndexPage';
import { locales } from '@/lib/i18n';
import { workMetadata } from '@/lib/work';

const languages = locales.filter(locale => locale !== 'en');

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map(lang => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!languages.includes(lang)) notFound();
  return workMetadata(lang);
}

export default async function Page({ params }) {
  const { lang } = await params;
  if (!languages.includes(lang)) notFound();
  return <WorkIndexPage locale={lang} />;
}
