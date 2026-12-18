import Blog from '@/components/Blog';
import { blogMetadata, blogSlugs } from '@/lib/blog';

export const dynamicParams = false;
export function generateStaticParams() {
  return blogSlugs.map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const lang = 'en';
  const { slug } = await params;
  return blogMetadata(lang, slug);
}

export default async function Page({ params }) {
  const lang = 'en';
  const { slug } = await params;
  return <Blog locale={lang} slug={slug} />;
}
