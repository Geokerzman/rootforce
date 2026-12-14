import '../globals.css';
import '../type.css';
import { siteIcons } from '@/lib/seo';

export const metadata = { icons: siteIcons };

export default function EnglishLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
