import Blog from '@/components/Blog';
import { blogMetadata } from '@/lib/blog';
import { locales } from '@/lib/i18n';

const languages = locales.filter(lang => lang !== 'en');

export const dynamicParams = false;
export function generateStaticParams() {
  return languages.map(lang => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return blogMetadata(lang);
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <Blog locale={lang} />;
}
