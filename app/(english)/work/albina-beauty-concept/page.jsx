import WorkCasePage from '@/components/WorkCasePage';
import { albinaMetadata } from '@/lib/work';

export const metadata = albinaMetadata('en');

export default function Page() {
  return <WorkCasePage locale="en" />;
}
