import '../globals.css';
import '../type.css';
import { siteIcons } from '@/lib/seo';

export const metadata = { icons: siteIcons };

export default async function LanguageLayout({ children, params }) {
  const { lang } = await params;
  return <html lang={lang}><body>{children}</body></html>;
}
