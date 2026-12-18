import Blog from '@/components/Blog';
import { blogMetadata, blogSlugs } from '@/lib/blog';
import { locales } from '@/lib/i18n';

const languages = locales.filter(lang => lang !== 'en');

export const dynamicParams = false;
export function generateStaticParams() {
  return languages.flatMap(lang => blogSlugs.map(slug => ({ lang, slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  return blogMetadata(lang, slug);
}

export default async function Page({ params }) {
  const { lang, slug } = await params;
  return <Blog locale={lang} slug={slug} />;
}
