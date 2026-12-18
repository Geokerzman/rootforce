import Blog from '@/components/Blog';
import { blogMetadata } from '@/lib/blog';

export const metadata = blogMetadata('en');
export default function Page() {
  return <Blog locale="en" />;
}
