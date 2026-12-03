import WorkIndexPage from '@/components/WorkIndexPage';
import { workMetadata } from '@/lib/work';

export const metadata = workMetadata('en');

export default function Page() {
  return <WorkIndexPage locale="en" />;
}
